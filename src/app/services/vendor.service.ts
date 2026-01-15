import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApiService } from './api.service';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VendorService {
  constructor(private http: HttpClient, private api: ApiService) {}

  getOrders(): Observable<any[]> {
    return this.http.get<any[]>(`${this.api.base}/api/vendor/orders`);
  }

  updateStatus(orderId: string, status: 'CONFIRMED' | 'PREPARING'): Observable<any> {
    return this.http.post(`${this.api.base}/api/vendor/update-status`, { orderId, status });
  }
}
