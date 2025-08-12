import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { SkillService } from '../../../core/services/skill.service';
import { SkillFormComponent } from '../skill-form/skill-form.component';

@Component({
  selector: 'app-skill-list',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule,SkillFormComponent ],
  templateUrl: './skill-list.component.html',
  styleUrls: ['./skill-list.component.scss']
})
export class SkillListComponent {
  private svc = inject(SkillService);
  skills = signal<any[]>([]);

  constructor() {
    this.svc.getSkills().subscribe(data => this.skills.set(data || []));
  }

  delete(id?: string) {
    if (!id) return;
    this.svc.deleteSkill(id);
  }
}
