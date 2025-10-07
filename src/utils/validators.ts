// Input validation utilities

export class Validators {
  static isValidApiKey(apiKey: string): boolean {
    return apiKey.length > 10 && apiKey.trim() !== '';
  }

  static isValidProvider(provider: string): provider is 'openrouter' | 'gemini' {
    return provider === 'openrouter' || provider === 'gemini';
  }

  static sanitizeText(text: string): string {
    return text.trim().replace(/[<>]/g, '');
  }
}
