import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, it, expect } from 'vitest';

const htaccess = readFileSync(join(process.cwd(), 'public', '.htaccess'), 'utf8');
const types = htaccess.match(/^\s*AddOutputFilterByType DEFLATE (.+)$/m)?.[1].trim().split(/\s+/) ?? [];

describe('.htaccess: tekstbestanden gaan verkleind over de lijn', () => {
  // Nieuwere Apache's geven .js als text/javascript, oudere als application/javascript.
  it.each(['text/html', 'text/css', 'text/javascript', 'application/javascript', 'application/wasm', 'application/json'])(
    'verkleint %s',
    (type) => {
      expect(types).toContain(type);
    },
  );
});
