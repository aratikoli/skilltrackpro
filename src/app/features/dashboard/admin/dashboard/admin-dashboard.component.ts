import { Component, signal } from '@angular/core';
import { NgFor, DatePipe, DecimalPipe, PercentPipe } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LineChartModule } from '@swimlane/ngx-charts';

type Activity = { date: Date; type: string; detail: string; hours?: number };
type TopSkill = { name: string; progress: number };

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [
    NgFor, DatePipe, DecimalPipe, PercentPipe,
    MatCardModule, MatIconModule, MatChipsModule,
    MatFormFieldModule, MatInputModule, MatTableModule,
    MatPaginatorModule, MatSortModule, MatProgressBarModule,
    LineChartModule
  ],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent {
  stats = signal([
    { label: 'Skills', value: 12, delta: 10, icon: 'school' },
    { label: 'Study Hours', value: 38, delta: 5, icon: 'schedule' },
    { label: 'Interviews', value: 3, delta: -20, icon: 'event' },
    { label: 'Applications', value: 15, delta: 15, icon: 'work' }
  ]);

  studySeries = [
    {
      name: 'Study Hours',
      series: [
        { name: 'Week 1', value: 8 },
        { name: 'Week 2', value: 12 },
        { name: 'Week 3', value: 10 },
        { name: 'Week 4', value: 8 }
      ]
    }
  ];

  activities: Activity[] = [
    { date: new Date(), type: 'Skill Added', detail: 'Angular Signals' },
    { date: new Date(), type: 'Study', detail: 'RxJS practice', hours: 3 },
    { date: new Date(), type: 'Interview', detail: 'Infosys Round 1' }
  ];

  cols: string[] = ['date', 'type', 'detail', 'hours'];
  dataSource = new MatTableDataSource<Activity>(this.activities);

  topSkills: TopSkill[] = [
    { name: 'Angular', progress: 80 },
    { name: 'TypeScript', progress: 70 },
    { name: 'RxJS', progress: 65 }
  ];

  applyFilter(event: Event) {
    const value = (event.target as HTMLInputElement).value.trim().toLowerCase();
    this.dataSource.filter = value;
  }
}
