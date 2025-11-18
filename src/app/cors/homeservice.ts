import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Ihome } from './models/home.model';

@Injectable({
  providedIn: 'root',
})
export class Homeservice {
  constructor(private _http:HttpClient){}
  apiURL='http://localhost:3000/home';
  getHomeData(){
    return this._http.get<Ihome[]>(this.apiURL);
  }
  addHomeData(data:Ihome){
    return this._http.post<Ihome>(this.apiURL,data);
  }
  updateHomeData(data:Ihome){
    return this._http.put<Ihome>(this.apiURL,data);
  }
  deleteHomeData(){
    return this._http.delete(this.apiURL);
  }
}
