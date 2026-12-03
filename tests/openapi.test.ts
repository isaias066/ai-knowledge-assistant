import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const spec = JSON.parse(
  readFileSync(join(process.cwd(), 'docs', 'openapi.json'), 'utf8')
) as { openapi: string; paths: Record<string, unknown> };

describe('Contrato OpenAPI', () => {
  it('es una especificación OpenAPI 3.x', () => {
    expect(spec.openapi).toMatch(/^3\./);
  });

  it('documenta los endpoints de la API', () => {
    expect(Object.keys(spec.paths)).toEqual(
      expect.arrayContaining(['/health', '/api/v1/ask', '/api/v1/extract'])
    );
  });
});
