import { LLMOptions, LLMResponse } from '../types';

/**
 * Abstract base class for LLM providers
 */
export abstract class LLMProvider {
  protected apiKey: string;

  constructor(apiKey: string) {
    this.apiKey = apiKey;
  }

  /**
   * Generate a comment using the LLM
   */
  abstract generate(prompt: string, options?: LLMOptions): Promise<LLMResponse>;

  /**
   * Validate if the API key is valid
   */
  abstract validateApiKey(apiKey: string): Promise<boolean>;

  /**
   * Get provider name
   */
  abstract getProviderName(): string;
}
