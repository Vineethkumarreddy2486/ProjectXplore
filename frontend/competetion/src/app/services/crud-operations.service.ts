import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { crudInterface } from '../interfaces/auth';

@Injectable({
  providedIn: 'root'
})
export class CrudOperationsService {

  constructor(private http:HttpClient) { }
  private baseUrl="http://127.0.0.1:8000/myapp/competetions/";

  // we cannot pass body to http.get() like we do with patch and post,if we want we can pass params
  // to get all competetions
  getAll():Observable<crudInterface[]>{
    return this.http.get<crudInterface[]>(this.baseUrl)
  }

  // to get one competetion by id
  getById(id:number):Observable<crudInterface>{
    return this.http.get<crudInterface>(`${this.baseUrl}${id}/`)
  }

  // to create competetion
  create(payload:FormData):Observable<crudInterface>{
    return this.http.post<crudInterface>(this.baseUrl,payload)
  }

  // to update or patch
  update(id:number,data:FormData):Observable<crudInterface>{
    return this.http.patch<crudInterface>(`${this.baseUrl}${id}/`,data)
  }

  // to delete 
  delete(id:number):Observable<any>{
    return this.http.delete(`${this.baseUrl}${id}/`)
  }
}
