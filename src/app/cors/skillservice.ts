import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iskills } from './models/skills.model';

@Injectable({
  providedIn: 'root',
})
export class Skillservice {
  apiURL='http://localhost:3000/skills'
  constructor(private _http:HttpClient){}
  getSkills(){
    return this._http.get<Iskills[]>(this.apiURL);
  }
  addSkill(skill:FormData){
    return this._http.post(this.apiURL,skill);
  }
  editSkill(id:string,skillData:FormData){
    return this._http.put(`${this.apiURL}/${id}`,skillData);
  }
  deleteSkill(id:string){
    return this._http.delete(`${this.apiURL}/${id}`)
  }
}
