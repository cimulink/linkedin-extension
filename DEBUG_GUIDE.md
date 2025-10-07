# Debug Guide - No Buttons Appearing

## Step 1: Check if Posts are Being Detected

Open browser console (F12) and run:

```javascript
// Check if posts exist with our selector
document.querySelectorAll('div.feed-shared-update-v2').length
```

**If returns 0**: LinkedIn changed their DOM structure. Continue to Step 2.
**If returns > 0**: Posts are found. Check Step 3.

## Step 2: Find the Correct Post Selector

Run this in console to find posts:

```javascript
// Try alternative selectors
console.log('feed-shared-update-v2:', document.querySelectorAll('div.feed-shared-update-v2').length);
console.log('URN selector:', document.querySelectorAll('[data-id^="urn:li:activity"]').length);
console.log('feed-shared-update:', document.querySelectorAll('.feed-shared-update').length);
console.log('Any div with data-urn:', document.querySelectorAll('div[data-urn]').length);

// Find what class LinkedIn posts actually use
const feed = document.querySelector('main .scaffold-finite-scroll__content');
if (feed && feed.children[0]) {
  console.log('First post classes:', feed.children[0].className);
  console.log('First post HTML:', feed.children[0].outerHTML.substring(0, 500));
}
```

Copy the output and we'll update the selectors.

## Step 3: Check Settings

```javascript
// Check if extension is configured
chrome.storage.local.get(['lch_settings'], (result) => {
  console.log('Settings:', result.lch_settings);
});
```

**If apiKey is empty**: Configure the extension in settings first.

## Step 4: Enable Debug Logging

1. Open `src/utils/logger.ts`
2. Change line 5 to: `private static isDevelopment = true;`
3. Rebuild: `npm run build`
4. Reload extension
5. Refresh LinkedIn
6. Check console for debug logs

## Step 5: Manual Button Injection Test

Run this in console to test button injection:

```javascript
// Find first post manually
const post = document.querySelector('div.feed-shared-update-v2, [data-id^="urn:li:activity"], .feed-shared-update');

if (post) {
  console.log('Post found:', post);

  // Try to find action bar
  const actionBar = post.querySelector('.feed-shared-social-action-bar, .social-details-social-actions');
  console.log('Action bar:', actionBar);

  // Create test button
  if (actionBar) {
    const btn = document.createElement('button');
    btn.textContent = 'TEST BUTTON';
    btn.style.cssText = 'background: red; color: white; padding: 8px;';
    actionBar.appendChild(btn);
    console.log('Button injected!');
  }
} else {
  console.log('No post found - LinkedIn DOM has changed');
}
```

## Common Issues & Fixes

### Issue 1: LinkedIn Changed DOM Structure
**Solution**: Update selectors in `src/content/dom-selectors.ts`

### Issue 2: Settings Not Configured
**Solution**:
1. Click extension icon
2. Open Settings
3. Add API key
4. Save

### Issue 3: Content Script Not Loading
**Solution**:
1. Check `chrome://extensions/` - look for errors
2. Ensure manifest.json has correct matches
3. Reload extension

### Issue 4: Timing Issue (LinkedIn loads slowly)
**Solution**: Increase wait time in `src/content/content.ts`:
```typescript
// Change from 2000 to 5000
setTimeout(() => {
  const helper = new LinkedInCommentHelper();
  helper.initialize();
}, 5000); // Try 5 seconds
```

## Quick Fix: Update Selectors

If LinkedIn changed their structure, update `src/content/dom-selectors.ts`:

```typescript
export const SELECTORS = {
  // Try these alternatives:
  POST_CONTAINER: '.feed-shared-update-v2, [data-id^="urn:li:activity"], .feed-shared-update',
  POST_CONTENT: '.feed-shared-text span[dir="ltr"], .update-components-text',
  POST_AUTHOR: '.update-components-actor__name, .feed-shared-actor__name',
  SOCIAL_ACTIONS: '.feed-shared-social-action-bar, .social-details-social-actions',
  // ... etc
};
```

---

## Report Back

After running Step 2, share:
1. What selector returned > 0?
2. The className of first post
3. Any console errors

Then I can provide exact fixes!
