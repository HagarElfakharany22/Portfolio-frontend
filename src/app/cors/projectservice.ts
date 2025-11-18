import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iproject } from './models/project.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Projectservice {
  constructor(private _http:HttpClient){}
  apiURL='http://localhost:3000/projects';
  getProjects(){
    return this._http.get<Iproject[]>(this.apiURL);
  }
  addProject(proj:FormData):Observable<Iproject>{
    return this._http.post<Iproject>(this.apiURL,proj);
  }
  
  editProject(id:string,proj:FormData) :Observable<Iproject>{
    return this._http.put<Iproject>(`${this.apiURL}/${id}`,proj);
  }
 
  deleteProject(id:string):Observable<any>{
    return this._http.delete<any>(`${this.apiURL}/${id}`);
  }
}
