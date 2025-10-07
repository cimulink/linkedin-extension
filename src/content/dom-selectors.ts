// LinkedIn DOM selectors (subject to change with LinkedIn updates)

export const SELECTORS = {
  // Post selectors
  POST_CONTAINER: 'div.feed-shared-update-v2',
  POST_CONTENT: 'div.feed-shared-text__text-view span[dir="ltr"]',
  POST_AUTHOR: 'span.update-components-actor__name',
  POST_IMAGE: 'img.feed-shared-image__image',
  POST_LINK: 'a.app-aware-link[data-control-name="content_card_body"]',

  // Comment selectors
  COMMENT_BUTTON: 'button[aria-label*="Comment"]',
  COMMENT_CONTAINER: 'div.comments-comments-list',
  COMMENT_ITEM: 'article.comments-comment-item',
  COMMENT_TEXT: 'span.comments-comment-item__main-content',
  COMMENT_AUTHOR: 'span.comments-comment-item__commenter-name',
  REPLY_BUTTON: 'button.comments-comment-social-bar__reply-action',

  // Action bar
  SOCIAL_ACTIONS: 'div.feed-shared-social-action-bar',

  // Alternative selectors (fallbacks)
  ALT_POST_CONTAINER: '[data-id^="urn:li:activity"]',
  ALT_POST_CONTENT: '.feed-shared-update-v2__description',
};
