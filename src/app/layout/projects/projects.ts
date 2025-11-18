import { Component } from '@angular/core';
import { Iproject } from '../../cors/models/project.model';
import { Projectservice } from '../../cors/projectservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
projectsData!:Iproject[];
constructor(private _projectService:Projectservice){}
ngOnInit(){
  this._projectService.getProjects().subscribe((data:Iproject[])=>{
    this.projectsData=data;
  });
}
}
