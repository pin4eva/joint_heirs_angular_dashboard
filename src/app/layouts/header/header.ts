import {
  ChangeDetectionStrategy,
  Component,
  output,
  signal,
} from '@angular/core';
import type { MenuItem } from 'primeng/api';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import type { Menu } from 'primeng/menu';
import { MenuModule } from 'primeng/menu';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-dashboard-header',
  templateUrl: './header.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarModule, BadgeModule, RippleModule, MenuModule],
  host: {
    class:
      'sticky top-0 z-2 border-b border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:backdrop-blur-xl',
  },
})
export class HeaderComponent {
  readonly menuToggle = output<void>();

  readonly notificationsCount = signal(3);

  readonly profileMenuItems = signal<MenuItem[]>([
    {
      label: 'Profile',
      icon: 'pi pi-id-card',
      routerLink: 'profile',
    },
    {
      label: 'Organization settings',
      icon: 'pi pi-sliders-h',
      routerLink: 'settings',
    },
    {
      separator: true,
    },
    {
      label: 'Sign out',
      icon: 'pi pi-sign-out',
      routerLink: '/login',
    },
  ]);

  openProfileMenu(event: Event, menu: Menu): void {
    menu.toggle(event);
  }
}
