import { CommentThread } from '../types';
import { CommentExtractor } from './comment-extractor';
import { SELECTORS } from './dom-selectors';
import { Logger } from '../utils/logger';
import { PromptBuilder } from '../llm/prompt-builder';

export class ReplyHandler {
  private commentExtractor = new CommentExtractor();
  private activeReplyElement: HTMLElement | null = null;

  /**
   * Set up reply button listeners
   */
  setupReplyListeners(onReplyClick: (thread: CommentThread, element: HTMLElement) => void): void {
    // Use event delegation for dynamically loaded reply buttons
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;

      // Check if clicked element is a reply button
      if (target.matches(SELECTORS.REPLY_BUTTON) || target.closest(SELECTORS.REPLY_BUTTON)) {
        const replyButton = target.matches(SELECTORS.REPLY_BUTTON)
          ? target
          : target.closest(SELECTORS.REPLY_BUTTON);

        if (replyButton) {
          setTimeout(() => {
            this.handleReplyButtonClick(replyButton as HTMLElement, onReplyClick);
          }, 500); // Wait for LinkedIn to show reply input
        }
      }
    });

    Logger.debug('Reply listeners set up');
  }

  /**
   * Handle reply button click
   */
  private handleReplyButtonClick(
    replyButton: HTMLElement,
    onReplyClick: (thread: CommentThread, element: HTMLElement) => void
  ): void {
    try {
      // Find the comment being replied to
      const commentItem = replyButton.closest(SELECTORS.COMMENT_ITEM) as HTMLElement;

      if (!commentItem) {
        Logger.error('Could not find comment item');
        return;
      }

      // Extract comment thread
      const thread = this.commentExtractor.extractCommentThread(commentItem);

      if (!thread) {
        Logger.error('Could not extract comment thread');
        return;
      }

      // Find the reply input that just appeared
      const replyInput = this.findReplyInput(commentItem);

      if (replyInput) {
        this.activeReplyElement = replyInput;
        this.injectReplyGenerateButton(replyInput, () => {
          onReplyClick(thread, replyInput);
        });
      }
    } catch (error) {
      Logger.error('Error handling reply button click:', error);
    }
  }

  /**
   * Find the reply input element
   */
  private findReplyInput(commentItem: HTMLElement): HTMLElement | null {
    // Look for comment editor within or after the comment item
    const editor = commentItem.querySelector('.comments-comment-box') as HTMLElement;

    if (editor) {
      return editor;
    }

    // Try to find nearby
    const parent = commentItem.parentElement;
    if (parent) {
      const editors = parent.querySelectorAll('.comments-comment-box');
      if (editors.length > 0) {
        return editors[editors.length - 1] as HTMLElement;
      }
    }

    return null;
  }

  /**
   * Inject "Generate Reply" button into reply input
   */
  private injectReplyGenerateButton(replyInput: HTMLElement, onClick: () => void): void {
    // Check if button already exists
    if (replyInput.querySelector('.lch-reply-btn')) {
      return;
    }

    const button = document.createElement('button');
    button.className = 'lch-reply-btn';
    button.innerHTML = '✨ Generate Reply';
    button.style.cssText = `
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 12px;
      padding: 6px 12px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      margin: 8px 0;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    `;

    button.addEventListener('mouseenter', () => {
      button.style.transform = 'translateY(-2px)';
      button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translateY(0)';
      button.style.boxShadow = '0 2px 8px rgba(102, 126, 234, 0.3)';
    });

    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick();
    });

    // Insert button at the top of the reply input
    replyInput.insertBefore(button, replyInput.firstChild);
  }

  /**
   * Set button loading state
   */
  setReplyButtonLoading(loading: boolean): void {
    if (this.activeReplyElement) {
      const button = this.activeReplyElement.querySelector('.lch-reply-btn') as HTMLButtonElement;
      if (button) {
        if (loading) {
          button.innerHTML = '⏳ Generating...';
          button.disabled = true;
          button.style.opacity = '0.7';
        } else {
          button.innerHTML = '✨ Generate Reply';
          button.disabled = false;
          button.style.opacity = '1';
        }
      }
    }
  }

  /**
   * Insert generated reply into LinkedIn's reply input
   */
  insertReplyIntoInput(reply: string): void {
    if (!this.activeReplyElement) {
      Logger.error('No active reply element');
      return;
    }

    // Find the contenteditable div or textarea
    const editor = this.activeReplyElement.querySelector('[contenteditable="true"]') as HTMLElement;
    const textarea = this.activeReplyElement.querySelector('textarea') as HTMLTextAreaElement;

    if (editor) {
      editor.textContent = reply;
      editor.focus();
    } else if (textarea) {
      textarea.value = reply;
      textarea.focus();
    } else {
      Logger.error('Could not find reply input field');
    }
  }
}
