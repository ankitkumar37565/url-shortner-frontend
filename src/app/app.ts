import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  longUrl = '';
  customCode = '';
  links: any[] = [];
  loading = false;
  error = '';
  success = '';
  baseUrl = 'http://127.0.0.1:3000'; // Change after deploy

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadLinks();
  }

  shorten() {
    this.loading = true;
    this.error = '';
    this.success = '';

    this.http
      .post(`${this.baseUrl}/api/shorten`, {
        url: this.longUrl,
        customCode: this.customCode || undefined,
      })
      .subscribe({
        next: (res: any) => {
          this.success = res.shortUrl;
          this.longUrl = '';
          this.customCode = '';
          this.loadLinks();
          this.loading = false;
        },
        error: (err) => {
          this.error = err.error.error || 'Something went wrong';
          this.loading = false;
        },
      });
  }

  loadLinks() {
    this.http.get(`${this.baseUrl}/api/links`).subscribe((data: any) => {
      this.links = data;
    });
  }

  deleteLink(id: number) {
    this.http.delete(`${this.baseUrl}/api/links/${id}`).subscribe(() => {
      this.loadLinks();
    });
  }

  copyToClipboard(text: string) {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  }
}
