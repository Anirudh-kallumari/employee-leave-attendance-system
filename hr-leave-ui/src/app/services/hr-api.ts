import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class HrApi {
  private base = 'http://localhost:8080/api';
  constructor(private http: HttpClient) {}

  getAll(res: string): Observable<any[]> { return this.http.get<any[]>(`${this.base}/${res}`); }
  getById(res: string, id: number): Observable<any> { return this.http.get<any>(`${this.base}/${res}/${id}`); }
  create(res: string, data: any): Observable<any> { return this.http.post<any>(`${this.base}/${res}`, data); }
  update(res: string, id: number, data: any): Observable<any> { return this.http.put<any>(`${this.base}/${res}/${id}`, data); }
  delete(res: string, id: number): Observable<any> { return this.http.delete<any>(`${this.base}/${res}/${id}`); }
}