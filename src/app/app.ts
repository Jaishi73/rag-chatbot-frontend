import { Component } from '@angular/core';
import { SidebarComponent  } from './components/sidebar/sidebar';
import { ChatComponent  } from './components/chat/chat';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, ChatComponent ],
  template: `
    <div class="layout">
      <app-sidebar></app-sidebar>
      <app-chat></app-chat>
    </div>
  `,
  styles: [`
    .layout {
      display: flex;
      height: 100vh;   /* 🔥 IMPORTANT */
      width: 100%;
      background: #f5f7fb;
    }
  `]
})
export class App {}