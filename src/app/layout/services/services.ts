import { Component } from '@angular/core';
import { Iservices } from '../../cors/models/services.model';
import { Servservice } from '../../cors/servservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrl: './services.css',
})
export class Services {
services!:Iservices[];
constructor(private _service:Servservice){}
ngOnInit(){
  this._service.getServices().subscribe((data:Iservices[])=>{
    this.services=data;
  });
}
}
