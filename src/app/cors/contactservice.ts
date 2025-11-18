import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Icontacts } from './models/contacts.model';

@Injectable({
  providedIn: 'root',
})
export class Contactservice {
   apiURL='http://localhost:3000/contacts';
  constructor(private _http:HttpClient){}
  getContacts(){
    return this._http.get<Icontacts[]>(this.apiURL);
  }
  addContacts(data:Icontacts){
    return this._http.post<Icontacts>(this.apiURL,data);
  }
  updateContacts(data:Icontacts){ 
    return this._http.put<Icontacts>(this.apiURL,data);
  }
  deleteContacts(){
    return this._http.delete(this.apiURL);
  }
}
