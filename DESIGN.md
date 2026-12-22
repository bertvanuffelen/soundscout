---
name: SoundScout
description: A warm, tactile workshop where children compose soundscapes from curated sounds.
colors:
  workbench-amber: "#FBBF24"
  workbench-amber-pressed: "#F59E0B"
  amber-ink: "#78350F"
  amber-wash: "#FFFBEB"
  workshop-night: "#0F172A"
  night-slate: "#1E293B"
  slate-mist: "#94A3B8"
  app-fog: "#F4F6F8"
  paper-white: "#FFFFFF"
  hairline: "#E2E8F0"
  ink: "#1E293B"
  ink-muted: "#64748B"
  success-green: "#16A34A"
  warning-amber: "#D97706"
  error-red: "#EF4444"
  error-red-deep: "#DC2626"
typography:
  display:
    fontFamily: "Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.33
  title:
    fontFamily: "Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 700
    lineHeight: 1.55
  body:
    fontFamily: "Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Nunito, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 600
    lineHeight: 1.33
rounded:
  sm: "6px"
  md: "8px"
  lg: "12px"
  xl: "16px"
  2xl: "24px"
  full: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  touch: "44px"
components:
  button-primary:
    backgroundColor: "{colors.workbench-amber}"
    textColor: "{colors.amber-ink}"
    typography: "{typography.title}"
    rounded: "{rounded.xl}"
    padding: "8px 16px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.workbench-amber-pressed}"
    textColor: "{colors.amber-ink}"
  button-secondary:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.xl}"
    padding: "8px 16px"
    height: "44px"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.xl}"
    padding: "8px 16px"
    height: "44px"
  button-danger:
    backgroundColor: "{colors.error-red}"
    textColor: "{colors.paper-white}"
    rounded: "{rounded.xl}"
    padding: "8px 16px"
    height: "44px"
  button-icon:
    rounded: "{rounded.full}"
    size: "44px"
  card:
    backgroundColor: "{colors.paper-white}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  modal:
    backgroundColor: "{colors.paper-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.2xl}"
    padding: "24px"
  chip-sound:
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
    padding: "4px 12px"
    height: "44px"
---

# Design System: SoundScout

## Overview

**Creative North Star: "The Sound Workshop"**

SoundScout looks like a tidy workbench for young composers. Everything a child needs is within reach and feels physical: buttons press down like real keys, sounds are chunky coloured blocks you can pick up, and the timeline is a tray you lay them in. The mood is warm, tactile and calm. The fun comes from the sounds, the illustrated robot world and the children's own work, not from decoration on the interface.

The workshop has two rooms. The bright room (fog-grey and white, with ink text) is for working: the studio, dialogs and the teacher dashboard. The dark room (Workshop Night navy) is for listening and showing: immersive scenes, the stage and the classroom-board presentation, where colour and light belong to the work. A single warm amber marks what to do next in both rooms.

It must never look like a toy-like baby app: no cartoon buttons, no rainbow interface, no sugary gloss. Children aged 8–12 are treated as real composers in a friendly place.

**Key Characteristics:**
- Two rooms: a bright work surface and a Workshop Night stage.
- One warm accent, Workbench Amber, for the next action.
- Tactile controls with a solid bottom edge that sinks on press.
- Rounded, soft-cornered forms throughout; pills for small controls.
- Colour belongs to the sounds and the illustrations, not to the interface chrome.
- Generous touch targets (44px) for small hands and classroom boards.

## Colors

A calm slate-and-white workshop lit by one warm amber, with colour saved for the sounds themselves.

### Primary
- **Workbench Amber** (#FBBF24): the main action on a screen (Start, Naar Studio, Lever in), focus rings, and the highlight on what is selected. Pressed and hover state use **Workbench Amber, pressed** (#F59E0B), which is also the first sequence colour. Text on amber is **Amber Ink** (#78350F), never white.
- **Amber Wash** (#FFFBEB): soft background for tips, highlighted bands and the privacy band.

### Secondary
- **Workshop Night** (#0F172A): the dark room. Backdrops of immersive scenes, the stage, the presentation surface, headers and the classroom-board view. Text on it is Paper White.
- **Night Slate** (#1E293B) and **Slate Mist** (#94A3B8): the steps inside the dark room, for panels, dividers and quiet text on navy.

### Neutral
- **App Fog** (#F4F6F8): the outer background of working screens.
- **Paper White** (#FFFFFF): cards, modals, the timeline surface.
- **Hairline** (#E2E8F0): borders and dividers.
- **Ink** (#1E293B): main text. **Ink Muted** (#64748B): secondary text and captions.

### Feedback
- **Success Green** (#16A34A), **Warning Amber** (#D97706), **Error Red** (#EF4444, deep #DC2626): only for messages about state: saved, attention, destructive or failed. Never as decoration.

### Named Rules
**The One Lamp Rule.** Workbench Amber is the only accent colour in the interface. It marks the next action. When two things on a screen are amber, one of them is wrong.

**The Sounds Own the Colour Rule.** Bright hues belong to sound chips, clips, sequence blocks, scene illustrations and stage lights. Interface chrome stays slate, white and amber.

**The Token Rule.** Use the design tokens (`accent-*`, `brand-*`, `neutral-*`, `success-*`, `warning-*`, `error-*`, `text-*`, `bg-*`, `border-*`). Raw palette colours (`red-*`, `gray-*`, `amber-*` …) are not allowed in components.

## Typography

**Display Font:** Nunito (self-hosted variable font, weights 200–1000, with system-ui fallback)
**Body Font:** Nunito
**Label/Mono Font:** Nunito

**Character:** one rounded sans for everything. Its round terminals give the warmth; weight does the hierarchy work, not a second typeface.

### Hierarchy
- **Display** (800, 2.25rem, 1.1, tight tracking): screen titles and the landing hero. Steps down to 1.875rem on small screens.
- **Headline** (700, 1.5rem, 1.33): modal titles and section heads; 1.25rem on phones.
- **Title** (700, 1.125rem, 1.55): card titles, button text on large buttons, lesson names.
- **Body** (400, 0.875rem, 1.43): the working size for interface text and teacher copy; 1rem for reading-heavy teacher pages, at most about 70 characters per line.
- **Label** (600, 0.75rem, 1.33): chip names, timeline labels, metadata. Uppercase only for small section labels, with slight extra letter-spacing.

### Named Rules
**The One Typeface Rule.** Nunito only. Never load a font from Google or any third party; it is self-hosted for privacy.

**The Few Words Rule.** Children's screens use as little text as possible. If an icon with a short label says it, there is no explanatory line.

## Layout

- **Breakpoint:** one main step at 640px (`sm`); controls grow from compact to full size there. The studio is built for landscape tablets, Chromebooks and laptops; on a phone held upright it shows a rotate hint. Teacher screens, landing and shared playback reflow to a single column on phones.
- **Spacing:** a 4px base (4, 8, 16, 24, 32). Cards use 16, 24 or 32px inner padding; modals 16px on phones and 24px from 640px.
- **Pictures with markers:** on the map, locations and praatplaat, hotspots and spots are placed in percentages of the picture, so they stay on the right spot at any size.
- **Studio:** the timeline takes at most half the screen height in free composing (40% when a picture or storyboard sits above it), so the sound library always has room; tracks scroll inside it.
- **Modals** sit on the top layer (z-index 50).

### Named Rules
**The Small Hands Rule.** Every target is at least 44px, on phones and on the classroom board.

## Elevation & Depth

Depth is quiet and mostly functional. Surfaces sit on soft ambient shadows (small to extra-large, low opacity black). The one bold use of depth is the tactile control: a solid, slightly coloured edge directly under a button (4px under primary and danger, 3px under secondary) that collapses to 1px while the button moves down 2–3px on press. In the dark room, depth comes from light, not shadow: soft amber glows and coloured stage lights.

### Shadow Vocabulary
- **Surface** (`0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)`): default cards.
- **Raised** (`0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)`): modals and elevated cards.
- **Key edge, amber** (`0 4px 0 0 rgba(180,83,9,0.5)`): under primary buttons.
- **Key edge, slate** (`0 3px 0 0 rgba(148,163,184,0.5)`): under secondary buttons.
- **Stage glow** (`0 0 20px 4px rgba(251,191,36,0.15)`): amber glow on the stage.

### Named Rules
**The Key Press Rule.** A primary control has a solid edge and sinks on press. Flat, edgeless amber buttons are not SoundScout.

## Shapes

Soft and rounded everywhere, with no sharp corners in the interface. Large surfaces (cards, modals, panels) use 24px corners; buttons 12–16px (24px for the largest); chips and sound blocks 8–12px; round icon buttons, hotspots and badges are full circles or pills. Borders are 1px hairlines; sequence chips and their clips use a dotted border and a small block pattern so they read as "made of steps" without relying on colour.

## Components

### Buttons
Tactile and confident, like the keys on a sturdy instrument.
- **Shape:** rounded (8px small, 12px medium, 16px large on phones, up to 24px on large CTAs).
- **Primary:** Workbench Amber with Amber Ink bold text, amber key edge; pressed state darkens to the pressed amber and sinks.
- **Secondary:** Paper White with Ink text, hairline border and slate key edge.
- **Ghost:** transparent with white text, for the dark room; a faint white wash on hover.
- **Danger:** Error Red with white bold text and a deep-red key edge. Destructive confirmations always sit in a modal next to a secondary Cancel.
- **Icon:** round, 40px on phones and 44px from 640px.
- **Focus:** a 3px Workbench Amber outline with 2px offset, keyboard focus only.
- **Sizes:** small 36–40px, medium 40–44px, large 48–56px high.

### Chips (sound chips)
- **Style:** a block in the sound's own colour with an icon and the sound's name; the same object on the hotspot, in the bag, in the library and on the timeline.
- **State:** selected chips get an amber ring; sequence chips are dotted with a grid icon.

### Cards / Containers
- **Corner Style:** 24px.
- **Background:** Paper White on App Fog; a frosted white variant (80% white) is allowed over pictures.
- **Shadow Strategy:** Surface shadow by default, Raised for prominent cards.
- **Internal Padding:** 16, 24 or 32px.

### Modals
- Centred, fading and zooming in from 95%; a 40% black scrim; 24px corners; the strongest shadow in the app; headline-size bold title; a 44px round close button top right. Content scrolls inside while the head and foot stay put. Escape closes, except while fullscreen.

### Signature: Location scene
The illustrated location picture with glowing, gently pulsing round hotspots placed by percentage. Collecting a sound swells and fades the hotspot. This is where the robot world lives, so the interface around it stays quiet.

### Signature: Timeline and stage
The timeline is a white tray of tracks on which sound blocks sit in their colours, with a red playhead. The stage and presentation surface put a light content card on Workshop Night, with a "Nu te horen" pill and coloured stage lights.

## Do's and Don'ts

### Do:
- **Do** use Workbench Amber (#FBBF24) for exactly one next action per screen, with Amber Ink (#78350F) text.
- **Do** give primary controls the key edge and the press-down movement.
- **Do** keep every touch target at least 44px.
- **Do** put listening, presenting and immersive scenes on Workshop Night (#0F172A), and working screens on App Fog and Paper White.
- **Do** let sounds, clips and illustrations carry the bright colour.
- **Do** respect reduced motion: animations collapse to their end state.

### Don't:
- **Don't** drift towards a toy-like baby app: no cartoon buttons, rainbow interfaces, gloss or bouncing decoration.
- **Don't** use raw palette colours instead of the tokens, or white text on amber.
- **Don't** load fonts or images from third-party servers.
- **Don't** put text inside illustrations, or draw characters that are not robots.
- **Don't** add explanatory text to children's screens where an icon and a short label work.
- **Don't** use `window.confirm()`; destructive actions use the modal pattern with a red confirm button.
