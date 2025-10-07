import { LLMProviderFactory } from '../llm/provider-factory';
import { PromptBuilder } from '../llm/prompt-builder';
import { SettingsManager } from '../storage/settings-manager';
import { HistoryManager } from '../storage/history-manager';
import { Logger } from '../utils/logger';
import { MessageType, MessageResponse } from '../types';

class BackgroundService {
  private settingsManager = new SettingsManager();
  private historyManager = new HistoryManager();

  init(): void {
    Logger.log('Background service initialized');

    // Set up message listeners
    chrome.runtime.onMessage.addListener((message: MessageType, sender, sendResponse) => {
      this.handleMessage(message, sender, sendResponse);
      return true; // Indicates async response
    });

    // Set up periodic cleanup alarm (every 24 hours)
    chrome.alarms.create('cleanup-storage', { periodInMinutes: 1440 });

    chrome.alarms.onAlarm.addListener((alarm) => {
      if (alarm.name === 'cleanup-storage') {
        this.cleanupExpiredHistory();
      }
    });
  }

  private async handleMessage(
    message: MessageType,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response: MessageResponse) => void
  ): Promise<void> {
    try {
      switch (message.type) {
        case 'GENERATE_COMMENT':
          await this.handleGenerateComment(message.payload, sendResponse);
          break;

        case 'REGENERATE_COMMENT':
          await this.handleRegenerateComment(message.payload, sendResponse);
          break;

        case 'GENERATE_REPLY':
          await this.handleGenerateReply(message.payload, sendResponse);
          break;

        case 'VALIDATE_API_KEY':
          await this.handleValidateApiKey(message.payload, sendResponse);
          break;

        case 'SAVE_TO_HISTORY':
          await this.handleSaveToHistory(message.payload, sendResponse);
          break;

        default:
          sendResponse({ success: false, error: 'Unknown message type' });
      }
    } catch (error) {
      Logger.error('Error handling message:', error);
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private async handleGenerateComment(
    payload: { post: any; includeImage: boolean },
    sendResponse: (response: MessageResponse) => void
  ): Promise<void> {
    try {
      const settings = await this.settingsManager.getSettings();

      if (!settings.apiKey) {
        sendResponse({ success: false, error: 'API key not configured' });
        return;
      }

      // Create LLM provider
      const provider = LLMProviderFactory.create(
        settings.llmProvider,
        settings.apiKey,
        settings.modelName
      );

      // Build prompt
      const prompt = PromptBuilder.buildPostCommentPrompt(
        payload.post,
        payload.includeImage && settings.analyzeImages
      );

      // Generate comment
      const options = payload.includeImage && settings.analyzeImages && payload.post.imageUrl
        ? { imageUrl: payload.post.imageUrl }
        : undefined;

      const response = await provider.generate(prompt, options);

      if (response.error) {
        sendResponse({ success: false, error: response.error });
      } else {
        sendResponse({ success: true, data: { comment: response.comment } });
      }
    } catch (error) {
      Logger.error('Error generating comment:', error);
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private async handleRegenerateComment(
    payload: { post: any; feedback: string; originalComment: string },
    sendResponse: (response: MessageResponse) => void
  ): Promise<void> {
    try {
      const settings = await this.settingsManager.getSettings();

      if (!settings.apiKey) {
        sendResponse({ success: false, error: 'API key not configured' });
        return;
      }

      const provider = LLMProviderFactory.create(
        settings.llmProvider,
        settings.apiKey,
        settings.modelName
      );

      const prompt = PromptBuilder.buildRegeneratePrompt(
        payload.originalComment,
        payload.feedback,
        payload.post
      );

      const response = await provider.generate(prompt);

      if (response.error) {
        sendResponse({ success: false, error: response.error });
      } else {
        sendResponse({ success: true, data: { comment: response.comment } });
      }
    } catch (error) {
      Logger.error('Error regenerating comment:', error);
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private async handleValidateApiKey(
    payload: { provider: string; apiKey: string },
    sendResponse: (response: MessageResponse) => void
  ): Promise<void> {
    try {
      const provider = LLMProviderFactory.create(payload.provider, payload.apiKey);
      const isValid = await provider.validateApiKey(payload.apiKey);

      if (isValid) {
        sendResponse({ success: true, data: { comment: 'Valid' } });
      } else {
        sendResponse({ success: false, error: 'Invalid API key' });
      }
    } catch (error) {
      Logger.error('Error validating API key:', error);
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private async handleSaveToHistory(
    payload: { postId: string; comment: string; url: string },
    sendResponse: (response: MessageResponse) => void
  ): Promise<void> {
    try {
      await this.historyManager.addToHistory(payload.postId, payload.comment, payload.url);
      sendResponse({ success: true, data: { comment: 'Saved' } });
    } catch (error) {
      Logger.error('Error saving to history:', error);
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private async handleGenerateReply(
    payload: { thread: any },
    sendResponse: (response: MessageResponse) => void
  ): Promise<void> {
    try {
      const settings = await this.settingsManager.getSettings();

      if (!settings.apiKey) {
        sendResponse({ success: false, error: 'API key not configured' });
        return;
      }

      const provider = LLMProviderFactory.create(
        settings.llmProvider,
        settings.apiKey,
        settings.modelName
      );

      const prompt = PromptBuilder.buildReplyPrompt(payload.thread);

      const response = await provider.generate(prompt);

      if (response.error) {
        sendResponse({ success: false, error: response.error });
      } else {
        sendResponse({ success: true, data: { comment: response.comment } });
      }
    } catch (error) {
      Logger.error('Error generating reply:', error);
      sendResponse({
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  private async cleanupExpiredHistory(): Promise<void> {
    try {
      await this.historyManager.clearExpiredEntries();
      Logger.log('Expired history entries cleaned up');
    } catch (error) {
      Logger.error('Error cleaning up history:', error);
    }
  }
}

// Initialize background service
const service = new BackgroundService();
service.init();
