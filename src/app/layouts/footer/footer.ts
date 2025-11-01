import { ChangeDetectionStrategy, Component } from '@angular/core';
import { siteConfig } from '../../utils/site-config';

@Component({
  selector: 'app-dashboard-footer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class:
      'border-t border-slate-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:backdrop-blur px-6',
  },
  template: `
    <div
      class="mx-auto flex w-full max-w-6xl flex-col gap-4 text-sm text-slate-500 md:flex-row md:items-center md:justify-between"
    >
      <p class="font-medium text-slate-600">
        © {{ currentYear }} {{ siteConfig.appName }}. All rights reserved.
      </p>
      <div
        class="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-slate-400"
      >
        <a
          href="mailto:support@jointheirs.org"
          class="transition hover:text-slate-900"
          >Support</a
        >
        <span
          class="hidden h-1 w-1 rounded-full bg-slate-300 md:inline-block"
          aria-hidden="true"
        ></span>
        <a
          href="https://jointheirs.org/privacy"
          target="_blank"
          rel="noreferrer noopener"
          class="transition hover:text-slate-900"
          >Privacy</a
        >
        <span
          class="hidden h-1 w-1 rounded-full bg-slate-300 md:inline-block"
          aria-hidden="true"
        ></span>
        <a
          href="https://jointheirs.org/terms"
          target="_blank"
          rel="noreferrer noopener"
          class="transition hover:text-slate-900"
          >Terms</a
        >
      </div>
    </div>
    <style>
      :host {
        min-height: 3vh;
        display: flex;
      }
    </style>
  `,
})
export class FooterComponent {
  protected readonly currentYear = new Date().getFullYear();
  protected readonly siteConfig = siteConfig;
}
