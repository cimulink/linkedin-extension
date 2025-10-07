import { LinkedInPost } from '../types';
import { SELECTORS } from './dom-selectors';
import { Logger } from '../utils/logger';
import { CryptoUtils } from '../utils/crypto';

export class PostDetector {
  private processedPosts: Set<string> = new Set();
  private observer: MutationObserver | null = null;

  /**
   * Detect all LinkedIn posts currently on the page
   */
  detectPosts(): LinkedInPost[] {
    const posts: LinkedInPost[] = [];

    // Try multiple selectors
    let postElements = document.querySelectorAll<HTMLElement>(SELECTORS.POST_CONTAINER);
    Logger.debug(`Primary selector found ${postElements.length} posts`);

    if (postElements.length === 0) {
      postElements = document.querySelectorAll<HTMLElement>(SELECTORS.ALT_POST_CONTAINER);
      Logger.debug(`Alternative selector found ${postElements.length} posts`);
    }

    Logger.log(`Found ${postElements.length} posts on page`);

    postElements.forEach((element) => {
      try {
        const post = this.extractPostData(element);
        if (post) {
          posts.push(post);
        }
      } catch (error) {
        Logger.error('Error extracting post data:', error);
      }
    });

    return posts;
  }

  /**
   * Extract post data from a DOM element
   */
  extractPostData(element: HTMLElement): LinkedInPost | null {
    try {
      // Extract author name
      const authorElement = element.querySelector(SELECTORS.POST_AUTHOR);
      const authorName = authorElement?.textContent?.trim() || 'Unknown';

      // Extract post content - try multiple selectors
      let content = '';

      // Try primary selector
      let contentElements = element.querySelectorAll(SELECTORS.POST_CONTENT);
      contentElements.forEach(el => {
        content += el.textContent?.trim() + ' ';
      });

      // Try alternative selectors if no content found
      if (!content.trim()) {
        const altSelectors = [
          '.feed-shared-update-v2__description',
          '.update-components-text',
          '.feed-shared-text',
          '[data-test-id="main-feed-activity-card__commentary"]',
          '.break-words span[dir="ltr"]'
        ];

        for (const selector of altSelectors) {
          const els = element.querySelectorAll(selector);
          if (els.length > 0) {
            els.forEach(el => {
              content += el.textContent?.trim() + ' ';
            });
            if (content.trim()) {
              Logger.debug(`Found content using selector: ${selector}`);
              break;
            }
          }
        }
      }

      content = content.trim();

      if (!content) {
        Logger.debug('Post has no content, skipping');
        Logger.debug('Post HTML preview:', element.outerHTML.substring(0, 300));
        return null;
      }

      // Extract image URL if present
      const imageElement = element.querySelector<HTMLImageElement>(SELECTORS.POST_IMAGE);
      const imageUrl = imageElement?.src;

      // Extract post URL
      const linkElement = element.querySelector<HTMLAnchorElement>(SELECTORS.POST_LINK);
      const postUrl = linkElement?.href || window.location.href;

      // Generate unique ID
      const id = `${authorName}-${content.substring(0, 50)}`;

      return {
        id,
        authorName,
        content,
        imageUrl,
        timestamp: new Date(),
        element,
        postUrl,
      };
    } catch (error) {
      Logger.error('Error in extractPostData:', error);
      return null;
    }
  }

  /**
   * Set up MutationObserver to detect new posts (for infinite scroll)
   */
  observeNewPosts(callback: (post: LinkedInPost) => void): void {
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === Node.ELEMENT_NODE) {
            const element = node as HTMLElement;

            // Check if the added node is a post
            if (element.matches(SELECTORS.POST_CONTAINER)) {
              const post = this.extractPostData(element);
              if (post && !this.processedPosts.has(post.id)) {
                this.processedPosts.add(post.id);
                callback(post);
              }
            }

            // Check if the added node contains posts
            const posts = element.querySelectorAll<HTMLElement>(SELECTORS.POST_CONTAINER);
            posts.forEach((postElement) => {
              const post = this.extractPostData(postElement);
              if (post && !this.processedPosts.has(post.id)) {
                this.processedPosts.add(post.id);
                callback(post);
              }
            });
          }
        });
      });
    });

    this.observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    Logger.debug('MutationObserver started');
  }

  /**
   * Stop observing for new posts
   */
  stopObserving(): void {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
      Logger.debug('MutationObserver stopped');
    }
  }

  /**
   * Mark initial posts as processed
   */
  markPostsAsProcessed(posts: LinkedInPost[]): void {
    posts.forEach((post) => {
      this.processedPosts.add(post.id);
    });
  }
}
