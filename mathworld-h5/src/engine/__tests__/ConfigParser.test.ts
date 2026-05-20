import { describe, it, expect } from 'vitest';
import { ConfigParser } from '../ConfigParser';

describe('ConfigParser', () => {
  it('should parse a valid level config', () => {
    const parser = new ConfigParser();
    const validConfig = {
      id: 'G1_U1_L1',
      title: '认识数字 1-5',
      grade: 1,
      semester: 1,
      unit: 1,
      subject: '5以内数的认识和加减法',
      scene: '数字小镇',
      objects: [],
      steps: [],
      interactions: [],
      animations: [],
      feedback: {
        correct: '太棒了！',
        wrong: '再试一次',
        hint: '数一数有几个？',
        celebration: '你真厉害！',
      },
    };

    expect(() => parser.parse(validConfig)).not.toThrow();
    const result = parser.parse(validConfig);
    expect(result.id).toBe('G1_U1_L1');
    expect(result.grade).toBe(1);
  });

  it('should validate schema after init', async () => {
    const parser = new ConfigParser();
    await parser.init();
    const result = parser.validate({});
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });
});