import { LinkedInPost } from '../types';
import { SELECTORS } from './dom-selectors';
import { Logger } from '../utils/logger';

export class UIInjector {
  private static BUTTON_CLASS = 'lch-generate-btn';
  private static COMMENTED_CLASS = 'lch-already-commented';

  /**
   * Inject "Generate Comment" button into a post
   */
  injectGenerateButton(post: LinkedInPost, onClick: (post: LinkedInPost) => void): void {
    // Check if button already exists
    if (post.element.querySelector(`.${UIInjector.BUTTON_CLASS}`)) {
      return;
    }

    // Find the social actions bar
    const actionBar = post.element.querySelector(SELECTORS.SOCIAL_ACTIONS);
    if (!actionBar) {
      Logger.debug('Could not find action bar for post');
      return;
    }

    // Create button
    const button = document.createElement('button');
    button.className = UIInjector.BUTTON_CLASS;
    button.innerHTML = '✨ Generate Comment';
    button.style.cssText = `
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border: none;
      border-radius: 16px;
      padding: 6px 16px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      margin-left: 8px;
      transition: all 0.3s ease;
      box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
    `;

    // Hover effect
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'translateY(-2px)';
      button.style.boxShadow = '0 4px 12px rgba(102, 126, 234, 0.4)';
    });

    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translateY(0)';
      button.style.boxShadow = '0 2px 8px rgba(102, 126, 234, 0.3)';
    });

    // Click handler
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      onClick(post);
    });

    // Append to action bar
    actionBar.appendChild(button);
  }

  /**
   * Mark a post as already commented
   */
  markAsCommented(post: LinkedInPost): void {
    const button = post.element.querySelector<HTMLButtonElement>(`.${UIInjector.BUTTON_CLASS}`);
    if (button) {
      button.classList.add(UIInjector.COMMENTED_CLASS);
      button.innerHTML = '✓ Commented';
      button.style.background = '#cbd5e0';
      button.style.color = '#4a5568';
      button.style.cursor = 'default';
      button.disabled = true;
    }
  }

  /**
   * Show loading state on button
   */
  setButtonLoading(post: LinkedInPost, loading: boolean): void {
    const button = post.element.querySelector<HTMLButtonElement>(`.${UIInjector.BUTTON_CLASS}`);
    if (button) {
      if (loading) {
        button.innerHTML = '⏳ Generating...';
        button.disabled = true;
        button.style.opacity = '0.7';
      } else {
        button.innerHTML = '✨ Generate Comment';
        button.disabled = false;
        button.style.opacity = '1';
      }
    }
  }

  /**
   * Show error state on button
   */
  setButtonError(post: LinkedInPost, error: string): void {
    const button = post.element.querySelector<HTMLButtonElement>(`.${UIInjector.BUTTON_CLASS}`);
    if (button) {
      button.innerHTML = '❌ Error';
      button.style.background = '#fc8181';
      setTimeout(() => {
        button.innerHTML = '✨ Generate Comment';
        button.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
      }, 2000);
    }
  }

  /**
   * Create and show sidebar with generated comment
   */
  showSidebar(comment: string, onCopy: () => void, onRegenerate: (feedback: string) => void, onClose: () => void): void {
    // Remove existing sidebar if present
    this.hideSidebar();

    // Create overlay
    const overlay = document.createElement('div');
    overlay.id = 'lch-overlay';
    overlay.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.5);
      z-index: 999999;
    `;

    // Create sidebar
    const sidebar = document.createElement('div');
    sidebar.id = 'lch-sidebar';
    sidebar.style.cssText = `
      position: fixed;
      top: 0;
      right: 0;
      width: 450px;
      height: 100%;
      background: white;
      box-shadow: -4px 0 24px rgba(0, 0, 0, 0.15);
      z-index: 1000000;
      padding: 24px;
      overflow-y: auto;
      animation: slideIn 0.3s ease-out;
    `;

    // Add animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes slideIn {
        from { transform: translateX(100%); }
        to { transform: translateX(0); }
      }
    `;
    document.head.appendChild(style);

    // Sidebar content
    sidebar.innerHTML = `
      <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
        <h2 style="margin: 0; font-size: 20px; font-weight: 700; color: #1a202c;">Generated Comment</h2>
        <button id="lch-close" style="background: none; border: none; font-size: 24px; cursor: pointer; color: #718096;">×</button>
      </div>

      <textarea id="lch-comment-text" style="
        width: 100%;
        min-height: 150px;
        padding: 12px;
        border: 2px solid #e2e8f0;
        border-radius: 8px;
        font-size: 14px;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        resize: vertical;
        margin-bottom: 16px;
        color: #1a202c;
      ">${comment}</textarea>

      <div style="display: flex; gap: 8px; margin-bottom: 20px;">
        <button id="lch-copy" style="
          flex: 1;
          background: #48bb78;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        ">📋 Copy</button>

        <button id="lch-regenerate" style="
          flex: 1;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 10px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.2s;
        ">🔄 Regenerate</button>
      </div>

      <div id="lch-feedback-section" style="display: none; margin-top: 16px;">
        <label style="display: block; margin-bottom: 8px; font-weight: 600; color: #4a5568;">Feedback for regeneration:</label>
        <input id="lch-feedback" type="text" placeholder="e.g., make it more concise" style="
          width: 100%;
          padding: 10px;
          border: 2px solid #e2e8f0;
          border-radius: 8px;
          font-size: 14px;
          margin-bottom: 12px;
          color: #1a202c;
        ">
        <button id="lch-regenerate-submit" style="
          width: 100%;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 8px;
          padding: 10px;
          font-weight: 600;
          cursor: pointer;
        ">Generate with Feedback</button>
      </div>
    `;

    // Append to body
    document.body.appendChild(overlay);
    document.body.appendChild(sidebar);

    // Event listeners
    const closeBtn = document.getElementById('lch-close');
    const copyBtn = document.getElementById('lch-copy');
    const regenerateBtn = document.getElementById('lch-regenerate');
    const feedbackSection = document.getElementById('lch-feedback-section');
    const feedbackInput = document.getElementById('lch-feedback') as HTMLInputElement;
    const regenerateSubmitBtn = document.getElementById('lch-regenerate-submit');

    closeBtn?.addEventListener('click', () => {
      this.hideSidebar();
      onClose();
    });

    overlay.addEventListener('click', () => {
      this.hideSidebar();
      onClose();
    });

    copyBtn?.addEventListener('click', () => {
      const textarea = document.getElementById('lch-comment-text') as HTMLTextAreaElement;
      textarea.select();
      document.execCommand('copy');
      copyBtn.innerHTML = '✓ Copied!';
      setTimeout(() => {
        copyBtn.innerHTML = '📋 Copy';
      }, 2000);
      onCopy();
    });

    regenerateBtn?.addEventListener('click', () => {
      if (feedbackSection) {
        feedbackSection.style.display = 'block';
      }
    });

    regenerateSubmitBtn?.addEventListener('click', () => {
      const feedback = feedbackInput?.value || '';
      if (feedback.trim()) {
        onRegenerate(feedback);
      }
    });
  }

  /**
   * Hide and remove sidebar
   */
  hideSidebar(): void {
    document.getElementById('lch-sidebar')?.remove();
    document.getElementById('lch-overlay')?.remove();
  }

  /**
   * Update sidebar with new comment
   */
  updateSidebarComment(comment: string): void {
    const textarea = document.getElementById('lch-comment-text') as HTMLTextAreaElement;
    if (textarea) {
      textarea.value = comment;
    }

    // Hide feedback section after regeneration
    const feedbackSection = document.getElementById('lch-feedback-section');
    if (feedbackSection) {
      feedbackSection.style.display = 'none';
    }

    // Clear feedback input
    const feedbackInput = document.getElementById('lch-feedback') as HTMLInputElement;
    if (feedbackInput) {
      feedbackInput.value = '';
    }
  }
}
