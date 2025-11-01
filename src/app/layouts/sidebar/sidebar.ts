import { NgOptimizedImage } from '@angular/common';
import { Component, computed, model, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { RippleModule } from 'primeng/ripple';

type NavItem = {
  readonly label: string;
  readonly description?: string;
  readonly icon?: string;
  readonly path: string;
  readonly tone?: 'primary' | 'warning';
  readonly badge?: string;
};

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.html',
  imports: [
    RouterLink,
    RouterLinkActive,
    RippleModule,
    AvatarModule,
    BadgeModule,
    NgOptimizedImage,
  ],
})
export class SidebarComponent {
  private readonly desktopMediaQuery = '(min-width: 768px)';
  readonly open = model(false);

  readonly primaryNav = signal<readonly NavItem[]>([
    {
      label: 'Overview',
      // description: 'Portfolio health and KPIs',
      icon: 'pi pi-chart-line',
      path: 'overview',
    },
    {
      label: 'Members & Guests',
      description: 'Manage users and roles',
      icon: 'pi pi-users',
      path: 'membership',
      // tone: 'warning',
      // badge: 'Soon',
    },
    {
      label: 'Departments',
      description: 'Departments, units and ministries',
      icon: 'pi pi-briefcase',
      path: 'departments',
      // tone: 'primary',
      // badge: 'Beta',
    },
  ]);

  readonly supportNav = computed<readonly NavItem[]>(() => [
    {
      label: 'Documents',
      description: 'View or create document templates',
      path: 'documents',
      icon: 'pi pi-file',
    },
    {
      label: 'Settings',
      description: 'Change passwords and preferences',
      path: 'settings',
      icon: 'pi pi-cog',
    },
  ]);

  handleNavigationClick(): void {
    if (typeof window === 'undefined') {
      return;
    }

    if (!window.matchMedia(this.desktopMediaQuery).matches) {
      this.open.set(false);
    }
  }
}
