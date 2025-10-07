import { LinkedInPost, CommentThread } from '../types';
import { PostDetector } from './post-detector';
import { UIInjector } from './ui-injector';
import { ReplyHandler } from './reply-handler';
import { HistoryManager } from '../storage/history-manager';
import { SettingsManager } from '../storage/settings-manager';
import { Logger } from '../utils/logger';

class LinkedInCommentHelper {
  private postDetector = new PostDetector();
  private uiInjector = new UIInjector();
  private replyHandler = new ReplyHandler();
  private historyManager = new HistoryManager();
  private settingsManager = new SettingsManager();
  private currentPost: LinkedInPost | null = null;
  private currentComment: string = '';

  async initialize(): Promise<void> {
    Logger.log('LinkedIn Comment Helper initialized');

    // Check if settings are configured
    const isConfigured = await this.settingsManager.isConfigured();
    if (!isConfigured) {
      Logger.warn('Extension not configured. Please set up API key in settings.');
      return;
    }

    // Detect existing posts
    const posts = this.postDetector.detectPosts();
    Logger.debug(`Detected ${posts.length} posts`);

    // Inject buttons and check history
    for (const post of posts) {
      await this.processPost(post);
    }

    // Mark initial posts as processed
    this.postDetector.markPostsAsProcessed(posts);

    // Observe for new posts (infinite scroll)
    this.postDetector.observeNewPosts(async (post) => {
      await this.processPost(post);
    });

    // Set up reply handlers
    this.replyHandler.setupReplyListeners(
      async (thread, element) => await this.handleGenerateReply(thread, element)
    );
  }

  private async processPost(post: LinkedInPost): Promise<void> {
    // Generate post hash
    const postHash = await this.historyManager.generatePostHash(
      post.authorName,
      post.content
    );

    // Check if already commented
    const isCommented = await this.historyManager.isPostCommented(postHash);

    // Inject button
    this.uiInjector.injectGenerateButton(post, async (clickedPost) => {
      await this.handleGenerateComment(clickedPost);
    });

    // Mark as commented if in history
    if (isCommented) {
      this.uiInjector.markAsCommented(post);
    }
  }

  private async handleGenerateComment(post: LinkedInPost): Promise<void> {
    this.currentPost = post;

    try {
      // Show loading state
      this.uiInjector.setButtonLoading(post, true);

      // Get settings
      const settings = await this.settingsManager.getSettings();

      // Prepare message
      const includeImage = settings.analyzeImages && !!post.imageUrl;

      // Send message to background script
      const response = await chrome.runtime.sendMessage({
        type: 'GENERATE_COMMENT',
        payload: { post, includeImage },
      });

      // Hide loading state
      this.uiInjector.setButtonLoading(post, false);

      if (response.success) {
        this.currentComment = response.data.comment;
        this.showCommentSidebar(response.data.comment);
      } else {
        this.uiInjector.setButtonError(post, response.error);
        Logger.error('Error generating comment:', response.error);
      }
    } catch (error) {
      this.uiInjector.setButtonLoading(post, false);
      this.uiInjector.setButtonError(post, 'Error');
      Logger.error('Error in handleGenerateComment:', error);
    }
  }

  private showCommentSidebar(comment: string): void {
    this.uiInjector.showSidebar(
      comment,
      () => this.handleCopyComment(),
      (feedback) => this.handleRegenerateComment(feedback),
      () => this.handleCloseSidebar()
    );
  }

  private async handleCopyComment(): Promise<void> {
    if (!this.currentPost || !this.currentComment) return;

    try {
      // Generate post hash
      const postHash = await this.historyManager.generatePostHash(
        this.currentPost.authorName,
        this.currentPost.content
      );

      // Save to history
      await chrome.runtime.sendMessage({
        type: 'SAVE_TO_HISTORY',
        payload: {
          postId: postHash,
          comment: this.currentComment,
          url: this.currentPost.postUrl,
        },
      });

      // Mark post as commented
      this.uiInjector.markAsCommented(this.currentPost);

      Logger.log('Comment copied and saved to history');
    } catch (error) {
      Logger.error('Error saving comment to history:', error);
    }
  }

  private async handleRegenerateComment(feedback: string): Promise<void> {
    if (!this.currentPost) return;

    try {
      const response = await chrome.runtime.sendMessage({
        type: 'REGENERATE_COMMENT',
        payload: {
          post: this.currentPost,
          feedback,
          originalComment: this.currentComment,
        },
      });

      if (response.success) {
        this.currentComment = response.data.comment;
        this.uiInjector.updateSidebarComment(response.data.comment);
      } else {
        Logger.error('Error regenerating comment:', response.error);
      }
    } catch (error) {
      Logger.error('Error in handleRegenerateComment:', error);
    }
  }

  private handleCloseSidebar(): void {
    this.currentPost = null;
    this.currentComment = '';
  }

  private async handleGenerateReply(thread: CommentThread, element: HTMLElement): Promise<void> {
    try {
      // Show loading state
      this.replyHandler.setReplyButtonLoading(true);

      // Send message to background script
      const response = await chrome.runtime.sendMessage({
        type: 'GENERATE_REPLY',
        payload: { thread },
      });

      // Hide loading state
      this.replyHandler.setReplyButtonLoading(false);

      if (response.success) {
        // Insert reply into LinkedIn's input
        this.replyHandler.insertReplyIntoInput(response.data.comment);
      } else {
        Logger.error('Error generating reply:', response.error);
      }
    } catch (error) {
      this.replyHandler.setReplyButtonLoading(false);
      Logger.error('Error in handleGenerateReply:', error);
    }
  }
}

// Initialize on page load
function init(): void {
  // Wait for LinkedIn to load
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      setTimeout(() => {
        const helper = new LinkedInCommentHelper();
        helper.initialize();
      }, 2000); // Wait 2 seconds for LinkedIn to render
    });
  } else {
    setTimeout(() => {
      const helper = new LinkedInCommentHelper();
      helper.initialize();
    }, 2000);
  }
}

init();
