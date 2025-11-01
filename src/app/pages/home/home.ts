import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { DividerModule } from 'primeng/divider';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-home',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home.html',
  styleUrl: './home.css',
  imports: [DividerModule, BadgeModule, RippleModule],
  host: {
    class: 'flex flex-col gap-8',
  },
})
export class Home {
  private readonly metricSource = signal([
    {
      label: 'Total committed capital',
      value: '$48.6M',
      delta: '+4.2% vs last quarter',
      icon: 'pi pi-briefcase',
    },
    {
      label: 'Active donor-advised funds',
      value: '128',
      delta: '+3 new funds',
      icon: 'pi pi-users',
    },
    {
      label: 'Pending distributions',
      value: '$6.4M',
      delta: '12 grants awaiting release',
      icon: 'pi pi-send',
    },
    {
      label: 'Compliance items',
      value: '7',
      delta: '2 due this week',
      icon: 'pi pi-shield',
    },
  ]);

  private readonly tasksSource = signal([
    {
      id: 1,
      title: 'Approve Hope Literacy Initiative grant package',
      owner: 'Melissa Hawthorne',
      due: 'Due tomorrow',
      status: 'Awaiting review',
    },
    {
      id: 2,
      title: 'Upload advisor compliance certification',
      owner: 'Jordan Williams',
      due: 'Due Friday',
      status: 'In progress',
    },
    {
      id: 3,
      title: 'Confirm donor onboarding documents',
      owner: 'Elaine Thompson',
      due: 'Due next week',
      status: 'Ready for sign-off',
    },
  ]);

  readonly highlights = computed(() => this.metricSource());
  readonly taskList = computed(() => this.tasksSource());
}
