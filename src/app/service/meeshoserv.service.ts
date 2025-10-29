import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Meesho } from '../model/meesho';

@Injectable({
  providedIn: 'root'
})
export class MeeshoservService {

  private url="http://localhost:8080/api/v1/getall"
   private baseurl="http://localhost:8080/api/v1/add"
  constructor(private http:HttpClient) { }
  getdata():Observable<Meesho[]>{
    return this.http.get<Meesho[]>(`${this.url}`)

  }
  adddata(user:Meesho):Observable<Meesho>{
    return this.http.post<Meesho>(`${this.baseurl}`,user)
  }
}
