import { LLMProvider } from './llm-interface';
import { LLMOptions, LLMResponse } from '../types';
import { Logger } from '../utils/logger';

export class OpenRouterProvider extends LLMProvider {
  private modelName: string;
  private apiUrl = 'https://openrouter.ai/api/v1/chat/completions';

  constructor(apiKey: string, modelName: string = 'openai/gpt-3.5-turbo') {
    super(apiKey);
    this.modelName = modelName;
  }

  async generate(prompt: string, options?: LLMOptions): Promise<LLMResponse> {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${this.apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://linkedin-comment-helper.extension',
          'X-Title': 'LinkedIn Comment Helper',
        },
        body: JSON.stringify({
          model: this.modelName,
          messages: [
            {
              role: 'user',
              content: prompt,
            },
          ],
          temperature: options?.temperature || 0.7,
          max_tokens: options?.maxTokens || 150,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'OpenRouter API error');
      }

      const data = await response.json();

      Logger.log('OpenRouter response:', JSON.stringify(data).substring(0, 500));

      // Handle both regular and reasoning models
      const message = data.choices?.[0]?.message;
      let comment = message?.content?.trim() || '';

      // If content is empty, check for reasoning field (for reasoning models like o1, o3)
      if (!comment && message?.reasoning) {
        comment = message.reasoning.trim();
        Logger.debug('Using reasoning field from reasoning model');
      }

      if (!comment) {
        Logger.error('OpenRouter response data:', data);
        throw new Error(`Empty response from OpenRouter. Model: ${this.modelName}`);
      }

      return {
        comment,
      };
    } catch (error) {
      Logger.error('OpenRouter generation error:', error);
      return {
        comment: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async validateApiKey(apiKey: string): Promise<boolean> {
    try {
      const response = await fetch(this.apiUrl, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://linkedin-comment-helper.extension',
          'X-Title': 'LinkedIn Comment Helper',
        },
        body: JSON.stringify({
          model: this.modelName,
          messages: [{ role: 'user', content: 'test' }],
          max_tokens: 5,
        }),
      });

      return response.ok || response.status === 402; // 402 means insufficient credits but key is valid
    } catch (error) {
      Logger.error('API key validation error:', error);
      return false;
    }
  }

  getProviderName(): string {
    return 'OpenRouter';
  }

  setModel(modelName: string): void {
    this.modelName = modelName;
  }
}
