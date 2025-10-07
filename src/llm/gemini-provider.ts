import { LLMProvider } from './llm-interface';
import { LLMOptions, LLMResponse } from '../types';
import { Logger } from '../utils/logger';

export class GeminiProvider extends LLMProvider {
  private apiUrl = 'https://generativelanguage.googleapis.com/v1beta/models';
  private model = 'gemini-1.5-flash';

  constructor(apiKey: string) {
    super(apiKey);
  }

  async generate(prompt: string, options?: LLMOptions): Promise<LLMResponse> {
    try {
      // Determine if we need multimodal (text + image) or text-only
      const useVision = !!options?.imageUrl;
      const endpoint = useVision
        ? `${this.apiUrl}/${this.model}:generateContent?key=${this.apiKey}`
        : `${this.apiUrl}/${this.model}:generateContent?key=${this.apiKey}`;

      const parts: Array<{ text?: string; inline_data?: { mime_type: string; data: string } }> = [
        { text: prompt },
      ];

      // Add image if provided
      if (options?.imageUrl) {
        try {
          const imageData = await this.fetchImageAsBase64(options.imageUrl);
          parts.push({
            inline_data: {
              mime_type: 'image/jpeg',
              data: imageData,
            },
          });
        } catch (error) {
          Logger.error('Error fetching image for Gemini:', error);
        }
      }

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts,
            },
          ],
          generationConfig: {
            temperature: options?.temperature || 0.7,
            maxOutputTokens: options?.maxTokens || 150,
          },
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error?.message || 'Gemini API error');
      }

      const data = await response.json();
      const comment = data.candidates[0]?.content?.parts[0]?.text?.trim() || '';

      if (!comment) {
        throw new Error('Empty response from Gemini');
      }

      return {
        comment,
      };
    } catch (error) {
      Logger.error('Gemini generation error:', error);
      return {
        comment: '',
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }

  async validateApiKey(apiKey: string): Promise<boolean> {
    try {
      const endpoint = `${this.apiUrl}/${this.model}:generateContent?key=${apiKey}`;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: 'test' }],
            },
          ],
          generationConfig: {
            maxOutputTokens: 5,
          },
        }),
      });

      return response.ok;
    } catch (error) {
      Logger.error('API key validation error:', error);
      return false;
    }
  }

  getProviderName(): string {
    return 'Gemini';
  }

  /**
   * Fetch image and convert to base64
   */
  private async fetchImageAsBase64(imageUrl: string): Promise<string> {
    const response = await fetch(imageUrl);
    const blob = await response.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64 = reader.result as string;
        // Remove data URL prefix
        const base64Data = base64.split(',')[1];
        resolve(base64Data);
      };
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }
}
