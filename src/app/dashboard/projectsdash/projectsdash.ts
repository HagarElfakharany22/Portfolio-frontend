import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Iproject } from '../../cors/models/project.model';
import { Projectservice } from '../../cors/projectservice';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-projectsdash',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './projectsdash.html',
  styleUrl: './projectsdash.css',
})
export class Projectsdash implements OnInit {
  projects!: Iproject[];
  isEditing = false;
  editProjectId!: string;
  selectedFile!: File ;
  moreDetails: string = '';
  projectForm = new FormGroup({
    name: new FormControl(''),
    category: new FormControl(''),
    Link: new FormControl(''),
    imgURL: new FormControl(null) // أو File حسب ما بتستخدمي
  });
  constructor(private _projectService: Projectservice) { }
  ngOnInit(): void {
    this.loadProjects();
  }
  loadProjects() {
    this._projectService.getProjects().subscribe((data) => {
      this.projects = data;
    });
    
  }
  startEdit(proj: Iproject) {
    this.isEditing = true;
    this.editProjectId = proj._id;
    this.projectForm.patchValue({
      name: proj.name,
      category: proj.category,
      Link: proj.Link,
    });
  }
  onSubmit() {
    let projData = new FormData();
    projData.append('name', this.projectForm.get('name')?.value || '');
    projData.append('category', this.projectForm.get('category')?.value || '');
    projData.append('Link', this.projectForm.get('Link')?.value || '');
    projData.append('img', this.selectedFile );
    if (this.isEditing) {
      this._projectService.editProject(this.editProjectId, projData).subscribe((res) => {
        console.log('Project updated', res);
        this.loadProjects();
        this.isEditing = false;
        this.projectForm.reset();
      });

    }
    else {
      this._projectService.addProject(projData).subscribe((res) => {
        console.log('Project added', res);
        this.loadProjects();
        this.projectForm.reset();
      });
    }
  }
  onFileChange(event: any) {
    if (event.target.files.length > 0) {
      const file = event.target.files[0];
      this.selectedFile = file;
      this.projectForm.patchValue({
        imgURL: file,
      });
    }
  }
  // Cancel edit
  cancelEdit() {
    this.isEditing = false;
    this.projectForm.reset();
    // this.selectedFile = null;
  }

  // Delete
  deleteProject(id: string) {
    this._projectService.deleteProject(id).subscribe(() => this.loadProjects());
  }
}
