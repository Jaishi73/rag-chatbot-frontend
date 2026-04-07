import { Component } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ChatService } from '../../services/chat.services';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent    {

  uploadedFiles: string[] = [];
  chats: any[] = ['New Chat'];
  selectedChatId: string | null = null;

  constructor(private chatService: ChatService,private cdr: ChangeDetectorRef) {}

  onFileSelect(event: any) {
    const file = event.target.files[0];

   if (!file) return;

  this.chatService.uploadFile(file).subscribe({
    next: () => {
      this.loadFiles(); 
      alert('File uploaded & indexed');
    },
    error: () => {
      alert('Upload failed');
    }
  });
}

  deleteFile(index: number) {
  const file = this.uploadedFiles[index];

  this.chatService.deleteFile(file).subscribe({
    next: () => {
      this.loadFiles();
      alert('File deleted + cache cleared');
    },
    error: () => {
      alert('Delete failed');
    }
  });
  window.dispatchEvent(new Event('newChat'));
}

ngOnInit() {
  this.loadChats();
     this.loadFiles();
  // 🔥 Listen for updates
  window.addEventListener('refreshChats', () => {
    this.loadChats();
    this.loadFiles();  
  });

  }

loadFiles() {
  this.chatService.getFiles().subscribe((res: string[]) => {
    this.uploadedFiles = res;
  });
}

loadChats() {
  this.chatService.getChats().subscribe((res:any[]) => {
    this.chats = res;
  });
}
openChat(chat_id: string) {
  this.chatService.getChat(chat_id).subscribe(chat => {

    window.dispatchEvent(
      new CustomEvent('loadChat', { detail: chat })
    );

  });
}

  newChat() {


  window.dispatchEvent(new CustomEvent('newChat'));
}

  clearChat() {
    // emit event later if needed
  }

  deleteChat(chat_id: string) {
  this.chatService.deleteChat(chat_id).subscribe(() => {

    this.loadChats(); // refresh sidebar

    // if current chat deleted → reset UI
    window.dispatchEvent(new Event('newChat'));
  });
}

clearAllChats() {
  if (!confirm("Delete ALL chats?")) return;

  this.chatService.clearAllChats().subscribe({
    next: () => {
      console.log("Chats deleted from backend");

      this.loadChats();   // 🔥 IMPORTANT (not just [])
      window.dispatchEvent(new Event('newChat'));
    },
    error: (err) => {
      console.error("Delete failed", err);
    }
  });
}

renameChat(chat: any) {
  const newTitle = prompt("Enter new chat name:", chat.title);

  if (!newTitle) return;

  chat.title = newTitle;
  this.cdr.detectChanges();

  this.chatService.renameChat(chat.chat_id, newTitle)
    .subscribe(() => {
      this.loadChats();
    });
}}
