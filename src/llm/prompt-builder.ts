import { LinkedInPost, CommentThread } from '../types';

export class PromptBuilder {
  /**
   * Build prompt for generating a comment on a post
   */
  static buildPostCommentPrompt(post: LinkedInPost, includeImage: boolean = false): string {
    let prompt = `You are a professional LinkedIn user. Generate a thoughtful, engaging, and contextually relevant comment (2-3 sentences maximum) for the following LinkedIn post.

Author: ${post.authorName}
Post: "${post.content}"
${includeImage && post.imageUrl ? `\nNote: The post includes an image. Consider this visual context in your comment.` : ''}

Guidelines:
- Be professional and respectful
- Add value to the conversation
- You can ask a thoughtful question or share a relevant insight
- Keep it concise (2-3 sentences maximum)
- Do not use hashtags
- Do not be overly promotional
- Sound natural and authentic, like a real person

Generate only the comment text, no explanations or meta-commentary.

Comment:`;

    return prompt;
  }

  /**
   * Build prompt for replying to a comment in a thread
   */
  static buildReplyPrompt(thread: CommentThread): string {
    const threadContext = thread.comments
      .map((c) => `${c.author}: "${c.content}"`)
      .join('\n');

    const prompt = `You are replying to a comment thread on a LinkedIn post.

Original Post: "${thread.postContent}"

Comment Thread:
${threadContext}

You are replying to the last comment: "${thread.targetComment}"

Generate a thoughtful, professional reply (1-2 sentences) that:
- Acknowledges the previous comment
- Adds value to the discussion
- Maintains a professional and friendly tone
- Sounds natural and authentic

Generate only the reply text, no explanations.

Reply:`;

    return prompt;
  }

  /**
   * Build prompt for regenerating a comment with user feedback
   */
  static buildRegeneratePrompt(
    originalComment: string,
    feedback: string,
    post: LinkedInPost
  ): string {
    const prompt = `You previously generated this comment for a LinkedIn post:
"${originalComment}"

Original Post by ${post.authorName}:
"${post.content}"

User feedback: "${feedback}"

Generate an improved version of the comment based on the feedback. Keep it professional, concise (2-3 sentences), and relevant to the post.

Generate only the improved comment text, no explanations.

Improved Comment:`;

    return prompt;
  }

  /**
   * Build prompt for regenerating a reply with feedback
   */
  static buildRegenerateReplyPrompt(
    originalReply: string,
    feedback: string,
    thread: CommentThread
  ): string {
    const prompt = `You previously generated this reply:
"${originalReply}"

For this comment: "${thread.targetComment}"

User feedback: "${feedback}"

Generate an improved version of the reply based on the feedback. Keep it professional and concise (1-2 sentences).

Generate only the improved reply text, no explanations.

Improved Reply:`;

    return prompt;
  }
}
