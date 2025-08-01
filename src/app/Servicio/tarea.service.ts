import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TareaService {

  constructor(private http: HttpClient) { }

  private API_TAREAS='https://app-web-iii-default-rtdb.europe-west1.firebasedatabase.app'

  postTarea(tareas:any):Observable<any>{ 
    return this.http.post(`${this.API_TAREAS}/tarea.json`, tareas); 
  }
}
