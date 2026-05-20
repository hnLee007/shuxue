export class ExpressionEvaluator {
  evaluate(expression: string, context: Record<string, number> = {}): number {
    const sanitized = expression.replace(/\s+/g, '');
    return this.evaluateTokens(sanitized, context);
  }

  validate(expression: string): boolean {
    try {
      this.evaluateTokens(expression.replace(/\s+/g, ''), {});
      return true;
    } catch {
      return false;
    }
  }

  compare(
    userInput: string,
    expected: string | number,
    context: Record<string, number> = {},
  ): { correct: boolean; userValue: number; expectedValue: number } {
    const userValue = this.evaluate(userInput, context);
    const expectedValue = typeof expected === 'string'
      ? this.evaluate(expected, context)
      : expected;

    return {
      correct: userValue === expectedValue,
      userValue,
      expectedValue,
    };
  }

  private evaluateTokens(expr: string, context: Record<string, number>): number {
    const normalized = expr.replace(/[÷]/g, '/').replace(/[×]/g, '*');
    for (const [key, val] of Object.entries(context)) {
      expr = expr.replace(new RegExp(key, 'g'), String(val));
    }
    const result = Function(`"use strict"; return (${normalized})`)();
    if (typeof result !== 'number' || !isFinite(result)) {
      throw new Error('Invalid expression result');
    }
    return result;
  }
}