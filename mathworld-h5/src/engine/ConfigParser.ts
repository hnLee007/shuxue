import type { LevelConfig } from './types';

export class ConfigParser {
  private schemaValidator: ((json: unknown) => boolean) | null = null;

  async init(): Promise<void> {
    const Ajv = (await import('ajv')).default;
    const ajv = new Ajv();
    const schema = await fetch('/content/schema/level_schema.json').then(r => r.json());
    this.schemaValidator = ajv.compile(schema);
  }

  validate(json: unknown): { valid: boolean; errors: string[] } {
    if (!this.schemaValidator) {
      return { valid: false, errors: ['Schema validator not initialized'] };
    }
    const valid = this.schemaValidator(json);
    const errors = valid
      ? []
      : (this.schemaValidator.errors || []).map(e => `${e.instancePath} ${e.message}`);
    return { valid, errors };
  }

  parse(json: unknown): LevelConfig {
    const { valid, errors } = this.validate(json);
    if (!valid) {
      throw new Error(`Level config validation failed: ${errors.join('; ')}`);
    }
    return json as LevelConfig;
  }
}