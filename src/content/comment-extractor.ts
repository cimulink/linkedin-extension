import { CommentThread, CommentItem, LinkedInPost } from '../types';
import { SELECTORS } from './dom-selectors';
import { Logger } from '../utils/logger';

export class CommentExtractor {
  /**
   * Extract post content from a post element
   */
  extractPostContent(element: HTMLElement): string {
    const contentElements = element.querySelectorAll(SELECTORS.POST_CONTENT);
    let content = '';
    contentElements.forEach(el => {
      content += el.textContent?.trim() + ' ';
    });
    return content.trim();
  }

  /**
   * Extract full comment thread for reply context
   */
  extractCommentThread(commentElement: HTMLElement): CommentThread | null {
    try {
      // Find the parent post
      const postElement = commentElement.closest(SELECTORS.POST_CONTAINER);
      if (!postElement) {
        Logger.error('Could not find parent post for comment');
        return null;
      }

      const postContent = this.extractPostContent(postElement as HTMLElement);

      // Extract the comment being replied to
      const targetCommentText = commentElement.querySelector(SELECTORS.COMMENT_TEXT)?.textContent?.trim() || '';
      const targetCommentAuthor = commentElement.querySelector(SELECTORS.COMMENT_AUTHOR)?.textContent?.trim() || 'Unknown';

      // Find all comments in the thread
      const commentContainer = postElement.querySelector(SELECTORS.COMMENT_CONTAINER);
      const allComments: CommentItem[] = [];

      if (commentContainer) {
        const commentElements = commentContainer.querySelectorAll(SELECTORS.COMMENT_ITEM);

        commentElements.forEach((comment, index) => {
          const author = comment.querySelector(SELECTORS.COMMENT_AUTHOR)?.textContent?.trim() || 'Unknown';
          const content = comment.querySelector(SELECTORS.COMMENT_TEXT)?.textContent?.trim() || '';

          if (content) {
            allComments.push({
              author,
              content,
              timestamp: new Date(),
              depth: this.calculateCommentDepth(comment as HTMLElement),
            });
          }
        });
      }

      return {
        postContent,
        comments: allComments,
        targetComment: targetCommentText,
      };
    } catch (error) {
      Logger.error('Error extracting comment thread:', error);
      return null;
    }
  }

  /**
   * Extract image URL from a post
   */
  extractImageUrl(element: HTMLElement): string | null {
    const imageElement = element.querySelector<HTMLImageElement>(SELECTORS.POST_IMAGE);
    return imageElement?.src || null;
  }

  /**
   * Calculate the depth/nesting level of a comment
   */
  private calculateCommentDepth(commentElement: HTMLElement): number {
    let depth = 0;
    let parent = commentElement.parentElement;

    while (parent && !parent.matches(SELECTORS.COMMENT_CONTAINER)) {
      if (parent.matches(SELECTORS.COMMENT_ITEM)) {
        depth++;
      }
      parent = parent.parentElement;
    }

    return depth;
  }

  /**
   * Check if a comment box is for a reply (vs. top-level comment)
   */
  isReplyContext(element: HTMLElement): boolean {
    return !!element.closest(SELECTORS.COMMENT_ITEM);
  }
}
