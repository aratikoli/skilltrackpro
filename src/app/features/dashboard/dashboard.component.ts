import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { NgxChartsModule, Color, ScaleType } from '@swimlane/ngx-charts';
import { Skill } from '../../models/skill.model';
import { SkillService } from '../../core/services/skill.service';
import { Timestamp } from 'firebase/firestore';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    NgxChartsModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  skill: Skill = { name: '', category: '', hours: 0, date: '', status: 'Pending' };
  skills: Skill[] = [];
  chartData: { name: string; value: number }[] = [];
  showSection: 'add' | 'list' | 'chart' = 'add';


  // 👇 New: control which section is displayed
  currentView: 'add' | 'list' | 'chart' = 'add';

  colorScheme: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#5AA454', '#A10A28', '#C7B42C', '#AAAAAA']
  };

  constructor(private skillService: SkillService) {}

  ngOnInit() {
    this.skillService.getSkills().subscribe(data => {
      this.skills = data;
      this.updateChartData();
    });
  }

  addSkill() {
    const skillToAdd = {
      ...this.skill,
      date: this.skill.date || new Date().toISOString().split('T')[0],
      status: this.skill.status || 'Pending'
    };

    if (skillToAdd.name && skillToAdd.category && skillToAdd.hours && skillToAdd.date) {
      this.skillService.addSkill(skillToAdd).then(() => {
        this.skill = { name: '', category: '', hours: 0, date: '', status: 'Pending' };
      });
    }
  }

  deleteSkill(id?: string) {
    if (id) {
      this.skillService.deleteSkill(id);
    }
  }

  // 👇 Helper to update chart after any CRUD operation
  private updateChartData() {
    this.chartData = this.skills.reduce((acc: { name: string; value: number }[], skill) => {
      const existing = acc.find(item => item.name === skill.category);
      if (existing) {
        existing.value += skill.hours;
      } else {
        acc.push({ name: skill.category, value: skill.hours });
      }
      return acc;
    }, []);
  }

  // 👇 Method to switch view
  setView(view: 'add' | 'list' | 'chart') {
    this.currentView = view;
  }
  getFormattedDate(timestamp: Timestamp | any): string {
  if (!timestamp) return '';
  const date = timestamp.toDate();  // Convert Firestore Timestamp -> JS Date
  return date.toLocaleDateString('en-GB'); // format: DD/MM/YYYY
}

}
