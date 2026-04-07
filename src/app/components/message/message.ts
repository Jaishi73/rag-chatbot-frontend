import { Component, Input } from '@angular/core';
import { NgIf, NgFor, NgClass } from '@angular/common';
import { marked } from 'marked';

@Component({
  selector: 'app-message',
  standalone: true,
  imports: [NgIf, NgFor, NgClass],
  templateUrl: './message.html',
  styleUrls: ['./message.css']
})
export class MessageComponent {
  @Input() message: any;

  get formattedContent() {
    return marked.parse(this.message.content || '');
  }
}