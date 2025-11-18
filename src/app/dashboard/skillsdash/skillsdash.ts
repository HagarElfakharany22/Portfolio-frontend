import { Component, OnInit } from '@angular/core';
import { Skillservice } from '../../cors/skillservice';
import { Iskills } from '../../cors/models/skills.model';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-skillsdash',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './skillsdash.html',
  styleUrl: './skillsdash.css',
})
export class Skillsdash implements OnInit {
  skills!: Iskills[];
  isEditing = false;
  editedSkillId!: string;
  selectedFile!: File;
  constructor(private _skillService: Skillservice) { }
  ngOnInit(): void {
    this.loadSkills();
  }
  skillForm = new FormGroup({
    name: new FormControl(''),
    imgURL: new FormControl(null)
  });
  loadSkills() {
    this._skillService.getSkills().subscribe(data => {
      this.skills = data
    });
  }
  startEdit(skill: Iskills) {
    this.isEditing = true;
    this.editedSkillId = skill._id;
    this.skillForm.patchValue({
      name: skill.name,
      // desc: serv.desc
    });
  }
  onSubmit() {
    let skillData = new FormData();
    skillData.append('name', this.skillForm.get('name')?.value || '');
    skillData.append('skillimg', this.selectedFile);
    if (this.isEditing) {
      this._skillService.editSkill(this.editedSkillId, skillData).subscribe(res => {
        console.log('Service updated', res);
        this.loadSkills();
        this.isEditing = false;
        this.skillForm.reset();
      })
    }
    else {
      this._skillService.addSkill(skillData).subscribe((res) => {
        console.log('Service added', res);
        this.loadSkills();
        this.skillForm.reset();
      });
    }
  }
    onFileChange($event:any){
    const file=$event.target.files[0];
    this.selectedFile=file;
    this.skillForm.patchValue({
      imgURL:file
    });
  }
  // Cancel edit
  cancelEdit() {
    this.isEditing = false;
    this.skillForm.reset();
    // this.selectedFile = null;
  }

  // Delete
  deleteSkill(id: string) {
    this._skillService.deleteSkill(id).subscribe(() => this.loadSkills());
  }
}
