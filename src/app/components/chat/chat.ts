import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ChatService } from '../../services/chat.services';
import { MessageComponent } from '../message/message';
import {ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [NgFor, FormsModule, MessageComponent],
  templateUrl: './chat.html',
  styleUrls: ['./chat.css']
})
export class ChatComponent implements AfterViewInit {
@ViewChild('scrollContainer', { static: false }) scrollContainer!: ElementRef;
  messages: any[] = [];
  inputText = '';
  chat_id: string | null = null;
   loading = false;

  constructor(
  private chatService: ChatService,
  private cdr: ChangeDetectorRef   // ✅ ADD THIS
) {}
 // ✅ REQUIRED because you used AfterViewInit
  ngAfterViewInit(): void {
    // optional debug
    // console.log(this.scrollContainer);
  }
 ngOnInit() {

  window.addEventListener('loadChat', (event: any) => {
    const chat = event.detail;
 this.cdr.detectChanges();
    this.chat_id = chat.chat_id;
    this.messages = chat.messages || [];
  });

  window.addEventListener('newChat', () => {
    this.chat_id = null;
     this.cdr.detectChanges();
    this.messages = [];
  });
}

  sendMessage() {
    if (!this.inputText.trim() || this.loading) return;

    const userText = this.inputText;

    // USER MESSAGE
    this.messages = [
  ...this.messages,
  {
    role: 'user',
    content: userText
  }
];
this.cdr.detectChanges(); 
 this.scrollToBottom();
    this.inputText = '';
   
    this.loading = true;

    this.chatService.askQuestion(userText, this.chat_id || undefined)
      .subscribe({
        next: (res) => {

  this.chat_id = res.chat_id;

// Step 1: add empty assistant message
this.messages = [
  ...this.messages,
  {
    role: 'assistant',
    content: '',
    sources: [],
    cache_status: '',
    response_time: 0
  }
];

// Step 2: animate word-by-word
this.typeMessageWordByWord(res.answer, () => {

  // Step 3: after typing complete → attach full data
  this.messages[this.messages.length - 1] = {
    role: 'assistant',
    content: res.answer,
    sources: res.sources,
    cache_status: res.cache_status,
    response_time: res.response_time
  };

});

  this.loading = false;
  this.cdr.detectChanges(); 
    this.scrollToBottom();

  // 🔥 REFRESH SIDEBAR CHAT LIST
  window.dispatchEvent(new Event('refreshChats'));
},
        error: (err) => {
          console.error(err);
          this.loading = false;
        }
      });
  }

scrollToBottom() {
  setTimeout(() => {
    if (this.scrollContainer?.nativeElement) {
      this.scrollContainer.nativeElement.scrollTop =
        this.scrollContainer.nativeElement.scrollHeight;
    }
  }, 50);
}

typeMessageWordByWord(fullText: string, callback: () => void) {
  const words = fullText.split(' ');
  let index = 0;
  let current = '';

  const interval = setInterval(() => {

    current += (index === 0 ? '' : ' ') + words[index];

    // update last message
    this.messages[this.messages.length - 1] = {
      ...this.messages[this.messages.length - 1],
      content: current
    };
 this.cdr.detectChanges();
    this.scrollToBottom();

    index++;

    if (index >= words.length) {
      clearInterval(interval);
      callback();
    }

  }, 40);
}

clearCurrentChat() {
  if (!this.chat_id) return;

  this.chatService.deleteChat(this.chat_id).subscribe(() => {
    this.chat_id = null;
    this.messages = [];

    window.dispatchEvent(new Event('refreshChats'));
  });
}
}