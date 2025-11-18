import { Component, OnInit } from '@angular/core';
import { Icontacts } from '../../cors/models/contacts.model';
import { Contactservice } from '../../cors/contactservice';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contactsdash',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './contactsdash.html',
  styleUrl: './contactsdash.css',
})
export class Contactsdash implements OnInit {
  contactsData:Icontacts={phone:'',email:''};
  isEditing = false;
  constructor(private _contactService:Contactservice){}
  ngOnInit(): void {
    this.loadContacts();
  }
  myForm: FormGroup= new FormGroup({
  phone:new FormControl(''),
  email:new FormControl(''),
});
editMyForm: FormGroup= new FormGroup({
 editphone:new FormControl(''),
  editemail:new FormControl(''),
});
  loadContacts(){
    this._contactService.getContacts().subscribe((data)=>{
      this.contactsData=data[0];
    });
  }
 onSubmit(){
    const newData: Icontacts = {
     phone: this.myForm.value.phone!,
     email: this.myForm.value.email!
   };
 
   this._contactService.addContacts(newData).subscribe((res)=>{
     console.log('Data added successfully',res);
     this.loadContacts();
   });
     console.log(this.contactsData.phone);
   console.log(this.contactsData.email);
 
 }
  startEdit() {
     this.isEditing = true;
      this.editMyForm.patchValue({
      editphone: this.contactsData.phone,
      editemail: this.contactsData.email
     });
     // this.editJobTitle = this.homeData.jobTitle!;
     // this.editQuote = this.homeData.quote!;
   }
 
   updateContacts() {
     const updated: Icontacts = {
     phone: this.editMyForm.value.editphone!,
     email: this.editMyForm.value. editemail!
   };
     this._contactService.updateContacts(updated).subscribe((res)=>{
       console.log('Data updated successfully',res);
       this.loadContacts();
     });
     this.isEditing = false;
   }
 
   cancelEdit() {
     this.isEditing = false;
     console.log(this.isEditing);
     
   }
 
   deleteContacts() {
     this._contactService.deleteContacts().subscribe((res)=>{
       console.log('Data deleted successfully',res);
       this.contactsData = { phone: '', email: ''};
     }
     );
   }
 }
 

