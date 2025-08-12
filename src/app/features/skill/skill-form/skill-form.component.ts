import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { SkillService } from '../../../core/services/skill.service';
import { Skill } from '../../../models/skill.model';

@Component({
  selector: 'app-skill-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
  <form [formGroup]="f" (ngSubmit)="save()">
    <mat-form-field appearance="fill">
      <input matInput placeholder="Skill name" formControlName="name"/>
    </mat-form-field>
    <mat-form-field appearance="fill">
      <input matInput placeholder="Category" formControlName="category"/>
    </mat-form-field>
    <mat-form-field appearance="fill">
      <input matInput type="number" placeholder="Hours" formControlName="hours"/>
    </mat-form-field>
    <button mat-raised-button color="primary" type="submit" [disabled]="f.invalid">Add</button>
  </form>
  `,
})
export class SkillFormComponent {
  private svc = inject(SkillService);
  f = new FormGroup({
    name: new FormControl('', Validators.required),
    category: new FormControl('', Validators.required),
    hours: new FormControl(1, [Validators.required, Validators.min(0)])
  });

save() {
  if (this.f.invalid) return;
  this.svc.addSkill({
    name: this.f.value.name || '',
    category: this.f.value.category || '',
    hours: this.f.value.hours ?? 0,
    date: new Date().toISOString()
  } as Skill);
  this.f.reset({ hours: 1 });
}

}
