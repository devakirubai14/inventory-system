import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Supplier } from '../models/supplier';
import { AuthService } from './auth.service';

@Injectable({
  providedIn: 'root'
})
export class SupplierService {
  private apiUrl = 'http://localhost:8080/api/v1/suppliers';

  constructor(private http: HttpClient, private authService: AuthService) { }

  private getHeaders(): HttpHeaders {
    const authHeader = this.authService.getAuthHeader();
    if (!authHeader) {
      return new HttpHeaders();
    }
    return new HttpHeaders({ Authorization: authHeader });
  }

  // --- ADD THIS METHOD ---
  getSuppliers(): Observable<Supplier[]> {
    return this.http.get<Supplier[]>(this.apiUrl, { headers: this.getHeaders() });
  }
}
