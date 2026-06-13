import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { IPregunta } from '../interfaces/ipregunta';

@Injectable({
  providedIn: 'root'
})
export class PreguntasService {
  private http = inject(HttpClient);
  private url = 'https://localhost:44304/api/preguntasapi';

  todos(): Observable<IPregunta[]> {
    return this.http.get<IPregunta[]>(this.url);
  }

  uno(id: number): Observable<IPregunta> {
    return this.http.get<IPregunta>(`${this.url}/${id}`);
  }

  insertar(pregunta: IPregunta): Observable<IPregunta> {
    return this.http.post<IPregunta>(this.url, pregunta);
  }

  actualizar(id: number, pregunta: IPregunta): Observable<IPregunta> {
    return this.http.put<IPregunta>(`${this.url}/${id}`, pregunta);
  }

  eliminar(id: number): Observable<any> {
    return this.http.delete<any>(`${this.url}/${id}`);
  }
}
