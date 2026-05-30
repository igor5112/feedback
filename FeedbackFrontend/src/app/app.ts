import { Component } from '@angular/core';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  feedbackForm = new FormGroup({
    userName: new FormControl('', [Validators.required, Validators.minLength(2)]),
    email: new FormControl('', [Validators.required, Validators.email]),
    message: new FormControl('', [Validators.required, Validators.minLength(5)])
  });

  isSubmitting = false;
  successMessage = '';
  errorMessage = '';

  constructor(private http: HttpClient) {}

  onSubmit() {
    if (this.feedbackForm.valid) {
      this.isSubmitting = true;
      this.successMessage = '';
      this.errorMessage = '';

      const payload = this.feedbackForm.value;


      this.http.post('https://localhost:7177/api/Feedback', payload)
        .subscribe({
          next: (response: any) => {
            this.successMessage = response.message || 'Сообщение успешно отправлено!';
            this.feedbackForm.reset();
            this.isSubmitting = false;
          },
          error: (error) => {
            this.errorMessage = 'Ошибка отправки. Проверьте, запущен ли бэкенд.';
            this.isSubmitting = false;
            console.error('Ошибка:', error);
          }
        });
    }
  }
}