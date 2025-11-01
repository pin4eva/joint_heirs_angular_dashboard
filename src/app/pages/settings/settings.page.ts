import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { DividerModule } from 'primeng/divider';

@Component({
  selector: 'app-settings-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DividerModule],
  host: {
    class: 'flex flex-col gap-8',
  },
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header class="flex flex-col gap-2">
        <p
          class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
        >
          Workspace
        </p>
        <h1 class="text-2xl font-semibold text-slate-900">
          Organization settings
        </h1>
        <p class="text-sm text-slate-500">
          Administer governance preferences and advisor communication standards.
        </p>
      </header>

      <p-divider></p-divider>

      <div class="flex flex-col gap-6">
        @for (setting of settings(); track setting.id) {
        <div class="flex items-start justify-between gap-4">
          <div>
            <p class="text-sm font-semibold text-slate-900">
              {{ setting.title }}
            </p>
            <p class="text-xs text-slate-400">{{ setting.description }}</p>
          </div>
          <div
            class="flex items-center gap-2 text-xs font-semibold text-slate-500"
          >
            <span class="sr-only">{{
              setting.enabled ? 'Enabled' : 'Disabled'
            }}</span>
            <span
              class="relative inline-flex h-6 w-11 items-center rounded-full border border-slate-200 bg-slate-200 transition"
              [class.bg-emerald-600]="setting.enabled"
              [class.border-emerald-600]="setting.enabled"
            >
              <span
                class="absolute left-1 h-4 w-4 rounded-full bg-white shadow transition"
                [class.translate-x-5]="setting.enabled"
              ></span>
            </span>
            <span [class.text-emerald-600]="setting.enabled">{{
              setting.enabled ? 'On' : 'Off'
            }}</span>
          </div>
        </div>
        }
      </div>
    </section>
  `,
})
export class SettingsPage {
  private readonly configuration = signal([
    {
      id: 1,
      title: 'Require dual approval for outbound grants',
      description:
        'Adds a second reviewer before grant recommendations are released.',
      enabled: true,
    },
    {
      id: 2,
      title: 'Notify advisors of fund balance thresholds',
      description:
        'Alerts advisors when balances drop below 20% of their annual giving plan.',
      enabled: true,
    },
    {
      id: 3,
      title: 'External partner portal access',
      description:
        'Allow trusted counsel to view compliance documents and board packets.',
      enabled: false,
    },
  ]);

  readonly settings = computed(() => this.configuration());
}
