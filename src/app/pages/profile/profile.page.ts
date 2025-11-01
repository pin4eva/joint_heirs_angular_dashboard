import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { AvatarModule } from 'primeng/avatar';
import { DividerModule } from 'primeng/divider';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-profile-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [AvatarModule, DividerModule, RippleModule],
  host: {
    class: 'flex flex-col gap-8',
  },
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div
        class="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"
      >
        <div class="flex items-center gap-4">
          <p-avatar
            label="JW"
            shape="circle"
            size="xlarge"
            styleClass="!bg-emerald-600 !text-white text-xl"
          ></p-avatar>
          <div>
            <h1 class="text-2xl font-semibold text-slate-900">
              Jordan Williams
            </h1>
            <p class="text-sm text-slate-500">
              Executive Director · The Signatry
            </p>
          </div>
        </div>
        <button
          type="button"
          pRipple
          class="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100"
        >
          <i class="pi pi-pencil text-sm"></i>
          Update profile
        </button>
      </div>

      <p-divider></p-divider>

      <div class="grid gap-6 md:grid-cols-2">
        @for (card of portfolioCards(); track card.title) {
        <article class="rounded-xl border border-slate-100 bg-slate-50/80 p-4">
          <h2 class="text-sm font-semibold text-slate-900">{{ card.title }}</h2>
          <p class="mt-2 text-3xl font-semibold text-slate-900">
            {{ card.value }}
          </p>
          <p class="mt-1 text-xs uppercase tracking-[0.2em] text-emerald-600">
            {{ card.caption }}
          </p>
        </article>
        }
      </div>

      <div class="mt-6">
        <h2
          class="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400"
        >
          Recent activity
        </h2>
        <ul class="mt-4 divide-y divide-slate-100">
          @for (activity of activityLog(); track activity.id) {
          <li
            class="flex flex-col gap-1 py-3 text-sm text-slate-500 md:flex-row md:items-center md:justify-between"
          >
            <div>
              <span class="font-medium text-slate-900">{{
                activity.headline
              }}</span>
              <span class="text-slate-400"> · {{ activity.detail }}</span>
            </div>
            <span class="text-xs text-slate-400">{{ activity.timestamp }}</span>
          </li>
          }
        </ul>
      </div>
    </section>
  `,
})
export class ProfilePage {
  private readonly summary = signal([
    { title: 'Advised funds', value: '$12.4M', caption: 'active balance' },
    { title: 'Committed grants', value: '$3.1M', caption: 'pipeline' },
    { title: 'Advisors', value: '18', caption: 'active relationships' },
    { title: 'Open tasks', value: '5', caption: 'compliance queue' },
  ]);

  private readonly activity = signal([
    {
      id: 1,
      headline: 'Approved grant recommendation',
      detail: 'Hope Literacy Initiative · $150K',
      timestamp: '2 hours ago',
    },
    {
      id: 2,
      headline: 'Uploaded compliance packet',
      detail: 'Riverbend Trust',
      timestamp: 'Yesterday 4:36 PM',
    },
    {
      id: 3,
      headline: 'Invited advisor',
      detail: 'United Legacy Advisors',
      timestamp: 'Oct 25, 2025',
    },
  ]);

  readonly portfolioCards = computed(() => this.summary());
  readonly activityLog = computed(() => this.activity());
}
