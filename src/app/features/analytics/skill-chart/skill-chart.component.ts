import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { map } from 'rxjs/operators';
import { SkillService } from '../../../core/services/skill.service';
import { Color, NgxChartsModule, ScaleType } from '@swimlane/ngx-charts';


@Component({
  selector: 'app-skill-chart',
  standalone: true,
  imports: [CommonModule, NgxChartsModule],
  templateUrl: './skill-chart.component.html',
  styleUrls: ['./skill-chart.component.scss']
})
export class SkillChartComponent {
  chartData: any[] = [];
  view: [number, number] = [400, 350];

  colorScheme: Color = {
    name: 'customScheme',
    selectable: true,
    group: ScaleType.Ordinal,
    domain: ['#3f51b5', '#e91e63', '#ffc107', '#4caf50', '#ff5722']
  };

  private svc = inject(SkillService);

  constructor(){
    this.svc.getSkills().pipe(
      map(skills => {
        const grouped: Record<string, number> = {};
        (skills || []).forEach(s => grouped[s.category] = (grouped[s.category] || 0) + Number(s.hours || 0));
        return Object.entries(grouped).map(([name, value]) => ({ name, value }));
      })
    ).subscribe(data => this.chartData = data);
  }
}
