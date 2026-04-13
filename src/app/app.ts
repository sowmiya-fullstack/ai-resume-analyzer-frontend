import { Component, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  selectedFile: File | null = null;
  feedback: string = '';
  error: string = '';
  loading: boolean = false;
  jobDescription: string = '';

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
    this.feedback = '';
    this.error = '';
    this.cdr.detectChanges();
  }

  analyzeResume() {
    if (!this.selectedFile) return;
    this.loading = true;
    this.feedback = '';
    this.error = '';
    this.cdr.detectChanges();

    const formData = new FormData();
    formData.append('file', this.selectedFile);
    formData.append('job_description', this.jobDescription);

    this.http.post<any>('http://127.0.0.1:8000/analyze', formData)
      .subscribe({
        next: (res: any) => {
          this.feedback = res.feedback;
          this.loading = false;
          this.cdr.detectChanges();
        },
        error: (err: any) => {
          this.error = 'Something went wrong. Please try again.';
          this.loading = false;
          this.cdr.detectChanges();
        }
      });
  }
}