import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Iservices } from '../../cors/models/services.model';
import { Servservice } from '../../cors/servservice';

@Component({
  selector: 'app-servicesdash',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './servicesdash.html',
  styleUrl: './servicesdash.css',
})
export class Servicesdash implements OnInit{
  services!:Iservices[];
  isEditing=false;
  editedServiceId!:string;
  selectedFile!: File ;
  serviceForm=new FormGroup({
    name: new FormControl(''),
    desc: new FormControl(''),
    imgURL: new FormControl(null)
  })
  constructor(private _servservice:Servservice){
   
  }
  ngOnInit():void{
    this.loadServices();
  }
  loadServices(){
    this._servservice.getServices().subscribe((data)=>{
      this.services=data ;
    })
  }
    startEdit(serv: Iservices) {
      this.isEditing = true;
      this.editedServiceId = serv._id;
      this.serviceForm.patchValue({
        name: serv.name,
        desc: serv.desc
      });
    }
  onSubmit(){
    let servData=new FormData();
    servData.append('name',this.serviceForm.get('name')?.value || '');
    servData.append('desc',this.serviceForm.get('desc')?.value || '');
    servData.append('serviceimg',this.selectedFile );
    if(this.isEditing){
      this._servservice.editService(this.editedServiceId,servData).subscribe((res)=>{
        console.log('Service updated',res);
        this.loadServices();
        this.isEditing=false;
        this.serviceForm.reset();
      });
    }
    else{
      this._servservice.addService(servData).subscribe((res)=>{
        console.log('Service added',res);
        this.loadServices();
        this.serviceForm.reset();
      });
    }

  }
  onFileChange($event:any){
    const file=$event.target.files[0];
    this.selectedFile=file;
    this.serviceForm.patchValue({
      imgURL:file
    });
  }
// Cancel edit
  cancelEdit() {
    this.isEditing = false;
    this.serviceForm.reset();
    // this.selectedFile = null;
  }

  // Delete
  deleteService(id: string) {
    this._servservice.deleteService(id).subscribe(() => this.loadServices());
  }
}
