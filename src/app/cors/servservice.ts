import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iservices } from './models/services.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Servservice {
  constructor(private _http:HttpClient){}
  apiURL='http://localhost:3000/services';
  getServices(){
    return this._http.get<Iservices[]>(this.apiURL);
  }
  addService(serv:FormData){
    return this._http.post<Iservices>(this.apiURL,serv);
  }
  editService(id:string,serv:FormData):Observable<Iservices>{
    return this._http.put<Iservices>(`${this.apiURL}/${id}`,serv);
  }
  deleteService(id:string){
    return this._http.delete<any>(`${this.apiURL}/${id}`);
  }
}
