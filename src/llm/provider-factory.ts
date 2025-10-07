import { LLMProvider } from './llm-interface';
import { OpenRouterProvider } from './openrouter-provider';
import { GeminiProvider } from './gemini-provider';
import { Logger } from '../utils/logger';

export class LLMProviderFactory {
  /**
   * Create an LLM provider based on provider name
   */
  static create(
    providerName: string,
    apiKey: string,
    modelName?: string
  ): LLMProvider {
    switch (providerName.toLowerCase()) {
      case 'openrouter':
        return new OpenRouterProvider(apiKey, modelName);
      case 'gemini':
        return new GeminiProvider(apiKey);
      default:
        Logger.error(`Unsupported provider: ${providerName}`);
        throw new Error(`Unsupported LLM provider: ${providerName}`);
    }
  }

  /**
   * Get list of supported providers
   */
  static getSupportedProviders(): string[] {
    return ['openrouter', 'gemini'];
  }
}
