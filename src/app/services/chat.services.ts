import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface ChatResponse {
  chat_id: string;
  answer: string;
  sources: any[];
  cache_status: string;
  response_time: number;
}

@Injectable({
  providedIn: 'root'
})
export class ChatService {

  private API = 'http://127.0.0.1:8000';

  constructor(private http: HttpClient) {}

  askQuestion(question: string, chat_id?: string): Observable<ChatResponse> {
    return this.http.post<ChatResponse>(`${this.API}/ask`, {
      question,
      chat_id,
      top_k: 6
    });
  }

  uploadFile(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.API}/upload`, formData);
  }

  getChats() {
    return this.http.get<any[]>(`${this.API}/chats`);
  }

  getChat(chat_id: string) {
    return this.http.get<any>(`${this.API}/chat/${chat_id}`);
  }

  deleteFile(filename: string) {
  return this.http.delete(`${this.API}/delete-file/${filename}`);
}

deleteChat(chat_id: string) {
  return this.http.delete(`${this.API}/chat/${chat_id}`);
}

clearAllChats() {
  return this.http.delete(`${this.API}/chats`);
}

renameChat(chat_id: string, title: string) {
  return this.http.put(`${this.API}/chat/${chat_id}/rename`, { title });
}

getFiles() {
  return this.http.get<string[]>(`${this.API}/files`);
}
}