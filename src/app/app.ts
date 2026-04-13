import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  selectedFile: File | null = null;
  feedback: string = '';
  feedbackHtml: string = '';
  error: string = '';
  loading: boolean = false;

  constructor(private http: HttpClient) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.feedback = '';
    this.feedbackHtml = '';
    this.error = '';
  }

  async analyzeResume() {
    if (!this.selectedFile) return;
    this.loading = true;
    this.feedback = '';
    this.feedbackHtml = '';
    this.error = '';
    const formData = new FormData();
    formData.append('file', this.selectedFile);
    this.http.post<any>('http://127.0.0.1:8000/analyze', formData)
      .subscribe({
      next: (res: any) => {
  this.feedback = res.feedback;
  this.loading = false;
},
        error: (err: any) => {
          this.error = 'Something went wrong. Please try again.';
          this.loading = false;
        }
      });
  }
}