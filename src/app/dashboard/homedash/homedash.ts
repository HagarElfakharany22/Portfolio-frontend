import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Form, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Ihome } from '../../cors/models/home.model';
import { Homeservice } from '../../cors/homeservice';

@Component({
  selector: 'app-homedash',
  imports: [ReactiveFormsModule, FormsModule,CommonModule],
  templateUrl: './homedash.html',
  styleUrl: './homedash.css',
})
export class Homedash implements OnInit {
homeData: Ihome={jobTitle:'',qoute:''};

isEditing = false;
constructor(private _homeService:Homeservice){}
ngOnInit(): void {
  this.getHomeData();
}
getHomeData(){
  this._homeService.getHomeData().subscribe(res=>{
    if (res.length > 0) {
      this.homeData = res[0]; 
    } else {
      this.homeData = { jobTitle: '', qoute: '' };
    }
    console.log(this.homeData);
  });
}
myForm: FormGroup= new FormGroup({
  jobTitle:new FormControl(''),
  qoute:new FormControl(''),
});
editMyForm: FormGroup= new FormGroup({
 editJobTitle:new FormControl(''),
  editQuote:new FormControl(''),
});
onSubmit(){
   const newData: Ihome = {
    jobTitle: this.myForm.value.jobTitle!,
    qoute: this.myForm.value.qoute!
  };

  this._homeService.addHomeData(newData).subscribe((res)=>{
    console.log('Data added successfully',res);
    this.getHomeData();
  });
    console.log(this.homeData.jobTitle);
  console.log(this.homeData.qoute);

}
 startEdit() {
    this.isEditing = true;
     this.editMyForm.patchValue({
      editJobTitle: this.homeData.jobTitle,
      editQuote: this.homeData.qoute
    });
    // this.editJobTitle = this.homeData.jobTitle!;
    // this.editQuote = this.homeData.quote!;
  }

  updateHome() {
    const updated: Ihome = {
    jobTitle: this.editMyForm.value.editJobTitle!,
    qoute: this.editMyForm.value.editQuote!
  };
    this._homeService.updateHomeData(updated).subscribe((res)=>{
      console.log('Data updated successfully',res);
      this.getHomeData();
    });
    this.isEditing = false;
  }

  cancelEdit() {
    this.isEditing = false;
  }

  deleteHome() {
    this._homeService.deleteHomeData().subscribe((res)=>{
      console.log('Data deleted successfully',res);
      this.homeData = { jobTitle: '', qoute: ''};
    }
    );
  }
}
