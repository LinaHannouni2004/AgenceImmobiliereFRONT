import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Appartement {
  id?: number;
  title: string;
  description: string;
  address: string;
  city: string;
  rooms: number;
  rent: number;
  status: string;
  urlPhoto: string;
}

@Injectable({
  providedIn: 'root'
})
export class AppartementService {

  private apiUrl = 'http://localhost:8080/api/appartements';

  constructor(private http: HttpClient) {}

  getAppartements(): Observable<Appartement[]> {
    return this.http.get<Appartement[]>(this.apiUrl);
  }

  getAppartementById(id: number): Observable<Appartement> {
  return this.http.get<Appartement>(`${this.apiUrl}/${id}`);
  }

  addAppartement(appartement: Appartement): Observable<Appartement> {
    return this.http.post<Appartement>(this.apiUrl, appartement);
  }

  deleteAppartement(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  updateAppartement(id: number, appartement: Appartement): Observable<Appartement> {
    return this.http.put<Appartement>(`${this.apiUrl}/${id}`, appartement);
  }
}
