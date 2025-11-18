import { Component } from '@angular/core';
import { Icontacts } from '../../cors/models/contacts.model';
import { Contactservice } from '../../cors/contactservice';

@Component({
  selector: 'app-contacts',
  imports: [],
  templateUrl: './contacts.html',
  styleUrl: './contacts.css',
})
export class Contacts {
contacts!:Icontacts[];
constructor(private contactService:Contactservice){}
ngOnInit(){
  this.contactService.getContacts().subscribe((data)=>{
    this.contacts=data;
  })
}
}
