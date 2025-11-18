import { Component } from '@angular/core';
import { Iskills } from '../../cors/models/skills.model';
import { Skillservice } from '../../cors/skillservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
skills!:Iskills[];
constructor(private _skillservice:Skillservice){}
ngOnInit(){
  this._skillservice.getSkills().subscribe((data:Iskills[])=>{
    this.skills=data;
  });
}
}
