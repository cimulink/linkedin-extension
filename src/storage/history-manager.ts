import { CommentHistory, HistoryEntry } from '../types';
import { Logger } from '../utils/logger';
import { CryptoUtils } from '../utils/crypto';

export class HistoryManager {
  private static HISTORY_KEY = 'lch_history';
  private static SIX_MONTHS_MS = 6 * 30 * 24 * 60 * 60 * 1000; // Approximately 6 months

  /**
   * Add a post to comment history
   */
  async addToHistory(postId: string, comment: string, postUrl: string): Promise<void> {
    try {
      const history = await this.getHistory();
      const now = Date.now();

      history[postId] = {
        timestamp: now,
        expiryDate: now + HistoryManager.SIX_MONTHS_MS,
        postUrl,
        generatedComment: comment,
      };

      await chrome.storage.local.set({
        [HistoryManager.HISTORY_KEY]: history,
      });

      Logger.debug(`Added post ${postId} to history`);
    } catch (error) {
      Logger.error('Error adding to history:', error);
      throw error;
    }
  }

  /**
   * Check if a post has been commented on
   */
  async isPostCommented(postId: string): Promise<boolean> {
    try {
      const history = await this.getHistory();
      const entry = history[postId];

      if (!entry) {
        return false;
      }

      // Check if entry has expired
      if (Date.now() > entry.expiryDate) {
        // Remove expired entry
        await this.removeFromHistory(postId);
        return false;
      }

      return true;
    } catch (error) {
      Logger.error('Error checking post history:', error);
      return false;
    }
  }

  /**
   * Get full comment history
   */
  async getHistory(): Promise<CommentHistory> {
    try {
      const result = await chrome.storage.local.get(HistoryManager.HISTORY_KEY);
      return (result[HistoryManager.HISTORY_KEY] as CommentHistory) || {};
    } catch (error) {
      Logger.error('Error getting history:', error);
      return {};
    }
  }

  /**
   * Remove a specific post from history
   */
  async removeFromHistory(postId: string): Promise<void> {
    try {
      const history = await this.getHistory();
      delete history[postId];

      await chrome.storage.local.set({
        [HistoryManager.HISTORY_KEY]: history,
      });

      Logger.debug(`Removed post ${postId} from history`);
    } catch (error) {
      Logger.error('Error removing from history:', error);
      throw error;
    }
  }

  /**
   * Clear all expired entries from history
   */
  async clearExpiredEntries(): Promise<void> {
    try {
      const history = await this.getHistory();
      const now = Date.now();
      let removedCount = 0;

      const updatedHistory: CommentHistory = {};

      for (const [postId, entry] of Object.entries(history)) {
        if (now <= entry.expiryDate) {
          updatedHistory[postId] = entry;
        } else {
          removedCount++;
        }
      }

      await chrome.storage.local.set({
        [HistoryManager.HISTORY_KEY]: updatedHistory,
      });

      Logger.log(`Cleared ${removedCount} expired entries from history`);
    } catch (error) {
      Logger.error('Error clearing expired entries:', error);
      throw error;
    }
  }

  /**
   * Clear all history
   */
  async clearAllHistory(): Promise<void> {
    try {
      await chrome.storage.local.remove(HistoryManager.HISTORY_KEY);
      Logger.log('All history cleared');
    } catch (error) {
      Logger.error('Error clearing all history:', error);
      throw error;
    }
  }

  /**
   * Get history statistics
   */
  async getStats(): Promise<{ totalComments: number; thisWeek: number; thisMonth: number }> {
    try {
      const history = await this.getHistory();
      const now = Date.now();
      const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000;
      const oneMonthAgo = now - 30 * 24 * 60 * 60 * 1000;

      let thisWeek = 0;
      let thisMonth = 0;

      for (const entry of Object.values(history)) {
        if (entry.timestamp >= oneWeekAgo) {
          thisWeek++;
        }
        if (entry.timestamp >= oneMonthAgo) {
          thisMonth++;
        }
      }

      return {
        totalComments: Object.keys(history).length,
        thisWeek,
        thisMonth,
      };
    } catch (error) {
      Logger.error('Error getting stats:', error);
      return { totalComments: 0, thisWeek: 0, thisMonth: 0 };
    }
  }

  /**
   * Generate hash for a post (used as unique ID)
   */
  async generatePostHash(authorName: string, content: string): Promise<string> {
    return CryptoUtils.hashPostId(content, authorName);
  }
}
