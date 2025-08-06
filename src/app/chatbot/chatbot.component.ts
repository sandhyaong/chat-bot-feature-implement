import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';
interface ChatMessage {
  sender: 'user' | 'bot';
  text: string;
}
@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './chatbot.component.html',
  styleUrl: './chatbot.component.css'
})
export class ChatbotComponent {
  isChatOpen = false;
  userInput = '';
  messages: ChatMessage[] = [
    { sender: 'bot', text: 'Hi! How can I help you today?' }
  ];

  constructor(private http: HttpClient) {}

  toggleChat() {
    this.isChatOpen = !this.isChatOpen;
  }

  sendMessage() {
    if (this.userInput.trim()) {
      // Add user message
      this.messages.push({ sender: 'user', text: this.userInput });
      const userMessage = this.userInput;
      this.userInput = '';

      // Simulate a bot response
      // setTimeout(() => {
      //   this.messages.push({
      //     sender: 'bot',
      //     text: this.getBotResponse(userMessage)
      //   });
      // }, 1000);
      this.http.post<{ response: string }>('/api/chat', { message: userMessage }).subscribe(
        (data) => {
          // Add bot response to messages
          this.messages.push({ sender: 'bot', text: data.response });
        },
        (error) => {
          console.error('Error:', error);
          // Handle error gracefully
          this.messages.push({ sender: 'bot', text: 'Sorry, there was an error. Please try again.' });
        }
      );
    }
    }
  

  getBotResponse(userMessage: string): string {
    // Placeholder for bot response logic
    if (userMessage.toLowerCase().includes('hello')) {
      return 'Hello there! How can I assist you?';
    }
    return "I'm here to help! Tell me more.";
  }
}

