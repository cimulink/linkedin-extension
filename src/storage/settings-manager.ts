import { UserSettings } from '../types';
import { Logger } from '../utils/logger';
import { Validators } from '../utils/validators';

export class SettingsManager {
  private static SETTINGS_KEY = 'lch_settings';

  /**
   * Get user settings from storage
   */
  async getSettings(): Promise<UserSettings> {
    try {
      const result = await chrome.storage.local.get(SettingsManager.SETTINGS_KEY);
      const settings = result[SettingsManager.SETTINGS_KEY];

      // Return defaults if no settings exist
      if (!settings) {
        return this.getDefaultSettings();
      }

      return settings as UserSettings;
    } catch (error) {
      Logger.error('Error getting settings:', error);
      return this.getDefaultSettings();
    }
  }

  /**
   * Save user settings to storage
   */
  async saveSettings(settings: Partial<UserSettings>): Promise<void> {
    try {
      const currentSettings = await this.getSettings();
      const updatedSettings = { ...currentSettings, ...settings };

      // Validate before saving
      if (settings.apiKey && !Validators.isValidApiKey(settings.apiKey)) {
        throw new Error('Invalid API key format');
      }

      if (settings.llmProvider && !Validators.isValidProvider(settings.llmProvider)) {
        throw new Error('Invalid LLM provider');
      }

      await chrome.storage.local.set({
        [SettingsManager.SETTINGS_KEY]: updatedSettings,
      });

      Logger.log('Settings saved successfully');
    } catch (error) {
      Logger.error('Error saving settings:', error);
      throw error;
    }
  }

  /**
   * Update API key
   */
  async updateApiKey(apiKey: string): Promise<void> {
    if (!Validators.isValidApiKey(apiKey)) {
      throw new Error('Invalid API key format');
    }

    await this.saveSettings({ apiKey });
  }

  /**
   * Update LLM provider
   */
  async updateProvider(provider: 'openrouter' | 'gemini'): Promise<void> {
    await this.saveSettings({ llmProvider: provider });
  }

  /**
   * Toggle image analysis
   */
  async toggleImageAnalysis(enabled: boolean): Promise<void> {
    await this.saveSettings({ analyzeImages: enabled });
  }

  /**
   * Update model name (for OpenRouter)
   */
  async updateModelName(modelName: string): Promise<void> {
    await this.saveSettings({ modelName });
  }

  /**
   * Clear all settings
   */
  async clearSettings(): Promise<void> {
    try {
      await chrome.storage.local.remove(SettingsManager.SETTINGS_KEY);
      Logger.log('Settings cleared');
    } catch (error) {
      Logger.error('Error clearing settings:', error);
      throw error;
    }
  }

  /**
   * Get default settings
   */
  private getDefaultSettings(): UserSettings {
    return {
      llmProvider: 'openrouter',
      apiKey: '',
      modelName: 'openai/gpt-3.5-turbo',
      analyzeImages: false,
    };
  }

  /**
   * Check if settings are configured
   */
  async isConfigured(): Promise<boolean> {
    const settings = await this.getSettings();
    return !!settings.apiKey && !!settings.llmProvider;
  }
}
