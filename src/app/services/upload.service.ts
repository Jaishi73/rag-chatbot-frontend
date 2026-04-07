import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class UploadService {

  private API = 'http://localhost:8000';

  constructor(private http: HttpClient) {}

  upload(files: File[]) {
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    return this.http.post(`${this.API}/upload`, formData);
  }
}