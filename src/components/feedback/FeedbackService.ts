/**
 * FeedbackService - Handles sending feedback via our own Edge Function
 * (supabase/functions/formulier → Strato-postvak; geen dienst buiten de EU)
 *
 * Features:
 * - Collects browser/device context automatically
 * - Validates input before sending
 * - Rate limiting to prevent spam
 * - Works with both error reports and general feedback
 */

import { logger } from '../../utils/logger';
import { getScreenName, redactCodes, type FeedbackAudience } from './feedbackPrivacy';

const SUPABASE_URL: string = import.meta.env.VITE_SUPABASE_URL || '';

/** Vaste regio in Frankfurt, anders kiest Supabase de regio het dichtst bij de bezoeker */
const FUNCTION_PATH = '/functions/v1/formulier?forceFunctionRegion=eu-central-1';
const TIMEOUT_MS = 30000;

// Rate limiting: 60 seconds between submissions
const RATE_LIMIT_MS = 60000;
let lastSubmitTime = 0;

export type FeedbackCategory = 'bug' | 'confusion' | 'other';

export interface ErrorData {
  message: string;
  stack?: string;
  componentStack?: string;
}

export interface FeedbackInput {
  mode: 'error' | 'feedback';
  /** Leerling: er gaat nooit een e-mailadres mee */
  audience: FeedbackAudience;
  category?: FeedbackCategory;
  message: string;
  userEmail?: string;
  errorData?: ErrorData;
  /** Onzichtbaar veld: een mens laat het leeg, een robot vult het in */
  website?: string;
}

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

export interface SendResult {
  success: boolean;
  error?: string;
}

/**
 * Collects browser and device context.
 * Bewust geen webadres: daar kan een deelcode in staan.
 */
function collectContext() {
  return {
    screen: getScreenName(window.location.pathname),
    userAgent: navigator.userAgent,
    screenSize: `${window.innerWidth}x${window.innerHeight}`,
  };
}

/**
 * Validates feedback input
 */
export function validateFeedback(input: FeedbackInput): ValidationResult {
  const errors: string[] = [];

  // Category required for feedback mode
  if (input.mode === 'feedback' && !input.category) {
    errors.push('categoryRequired');
  }

  // Message required and minimum length
  if (!input.message || input.message.trim().length === 0) {
    errors.push('messageRequired');
  } else if (input.message.trim().length < 10) {
    errors.push('messageTooShort');
  }

  // Email format validation (if provided)
  if (input.audience === 'teacher' && input.userEmail && input.userEmail.trim().length > 0) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(input.userEmail)) {
      errors.push('emailInvalid');
    }
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * Checks if rate limit allows submission
 * Returns seconds remaining if rate limited, 0 if allowed
 */
export function checkRateLimit(): number {
  const now = Date.now();
  const timeSinceLastSubmit = now - lastSubmitTime;

  if (timeSinceLastSubmit < RATE_LIMIT_MS) {
    return Math.ceil((RATE_LIMIT_MS - timeSinceLastSubmit) / 1000);
  }

  return 0;
}

/**
 * Formats error data for email
 */
function formatErrorInfo(errorData?: ErrorData): string {
  if (!errorData) return '';

  let info = `ERROR: ${redactCodes(errorData.message)}`;

  if (errorData.stack) {
    // Truncate stack trace to prevent email issues
    const truncatedStack = redactCodes(errorData.stack).slice(0, 1500);
    info += `\n\nSTACK TRACE:\n${truncatedStack}`;
    if (errorData.stack.length > 1500) {
      info += '\n... (truncated)';
    }
  }

  if (errorData.componentStack) {
    const truncatedComponentStack = redactCodes(errorData.componentStack).slice(0, 500);
    info += `\n\nCOMPONENT STACK:\n${truncatedComponentStack}`;
    if (errorData.componentStack.length > 500) {
      info += '\n... (truncated)';
    }
  }

  return info;
}

/**
 * Sends feedback via the Edge Function
 */
export async function sendFeedback(input: FeedbackInput): Promise<SendResult> {
  // Check rate limit
  const secondsRemaining = checkRateLimit();
  if (secondsRemaining > 0) {
    return {
      success: false,
      error: `rateLimited:${secondsRemaining}`,
    };
  }

  // Validate input
  const validation = validateFeedback(input);
  if (!validation.valid) {
    return {
      success: false,
      error: validation.errors[0],
    };
  }

  if (!SUPABASE_URL) {
    logger.error('Feedback: VITE_SUPABASE_URL ontbreekt');
    return {
      success: false,
      error: 'notConfigured',
    };
  }

  const context = collectContext();
  const isTeacher = input.audience === 'teacher';

  try {
    // Zonder sleutel en zonder Supabase-client: de function is openbaar en
    // begrenst zelf, en de client is hier te zwaar (ook op het foutscherm).
    const response = await fetch(`${SUPABASE_URL}${FUNCTION_PATH}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        mode: input.mode,
        audience: input.audience,
        category: input.category,
        message: input.message,
        userEmail: isTeacher ? input.userEmail : undefined,
        technical: input.mode === 'error' ? formatErrorInfo(input.errorData) : undefined,
        website: input.website || undefined,
        ...context,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });

    if (!response.ok) {
      logger.error('Failed to send feedback', { status: response.status });
      return {
        success: false,
        error: response.status === 429 ? 'busy' : 'sendFailed',
      };
    }

    lastSubmitTime = Date.now();
    logger.info('Feedback sent successfully', { mode: input.mode, category: input.category });
    return { success: true };
  } catch (error) {
    logger.error('Failed to send feedback', { error });
    return {
      success: false,
      error: navigator.onLine ? 'sendFailed' : 'networkError',
    };
  }
}
