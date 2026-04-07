export interface Message {
  role: 'user' | 'assistant';
  content: string;
  sources?: any[];
  response_time?: number;
  cache_status?: string;
}

export interface ChatResponse {
  chat_id: string;
  answer: string;
  sources: any[];
  cache_status: string;
  response_time: number;
}