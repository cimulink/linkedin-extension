// Core types for the extension

export interface LinkedInPost {
  id: string;
  authorName: string;
  content: string;
  imageUrl?: string;
  timestamp: Date;
  element: HTMLElement;
  postUrl: string;
}

export interface CommentThread {
  postContent: string;
  comments: CommentItem[];
  targetComment: string;
}

export interface CommentItem {
  author: string;
  content: string;
  timestamp: Date;
  depth: number;
}

export interface LLMOptions {
  imageUrl?: string;
  temperature?: number;
  maxTokens?: number;
}

export interface LLMResponse {
  comment: string;
  error?: string;
}

export interface StorageSchema {
  settings: UserSettings;
  history: CommentHistory;
}

export interface UserSettings {
  llmProvider: 'openrouter' | 'gemini';
  apiKey: string;
  modelName?: string;
  analyzeImages: boolean;
}

export interface CommentHistory {
  [postHash: string]: HistoryEntry;
}

export interface HistoryEntry {
  timestamp: number;
  expiryDate: number;
  postUrl: string;
  generatedComment: string;
}

export type MessageType =
  | { type: 'GENERATE_COMMENT'; payload: { post: LinkedInPost; includeImage: boolean } }
  | { type: 'REGENERATE_COMMENT'; payload: { post: LinkedInPost; feedback: string; originalComment: string } }
  | { type: 'GENERATE_REPLY'; payload: { thread: CommentThread } }
  | { type: 'VALIDATE_API_KEY'; payload: { provider: string; apiKey: string } }
  | { type: 'SAVE_TO_HISTORY'; payload: { postId: string; comment: string; url: string } };

export type MessageResponse =
  | { success: true; data: { comment: string } }
  | { success: false; error: string };
