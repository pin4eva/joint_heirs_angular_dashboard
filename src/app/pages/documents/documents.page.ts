import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from '@angular/core';
import { BadgeModule } from 'primeng/badge';
import { RippleModule } from 'primeng/ripple';

@Component({
  selector: 'app-documents-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [BadgeModule, RippleModule],
  host: {
    class: 'flex flex-col gap-8',
  },
  template: `
    <section class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <header
        class="flex flex-col gap-2 lg:flex-row lg:items-center lg:justify-between"
      >
        <div>
          <p
            class="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400"
          >
            Repository
          </p>
          <h1 class="text-2xl font-semibold text-slate-900">Documents</h1>
          <p class="text-sm text-slate-500">
            Centralize board resolutions, compliance files, and donor
            communications.
          </p>
        </div>
        <button
          type="button"
          pRipple
          class="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 lg:mt-0"
        >
          <i class="pi pi-upload text-sm"></i>
          Upload document
        </button>
      </header>

      <div class="mt-6 grid gap-4 md:grid-cols-2">
        @for (document of documents(); track document.id) {
        <article
          class="flex flex-col justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/80 p-4 transition hover:border-slate-200 hover:bg-white"
        >
          <div class="flex items-start gap-3">
            <span
              class="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900/10 text-lg text-slate-600"
            >
              <i class="pi pi-file"></i>
            </span>
            <div class="flex-1">
              <p class="text-sm font-semibold text-slate-900">
                {{ document.name }}
              </p>
              <p class="text-xs text-slate-400">
                Updated {{ document.updated }}
              </p>
            </div>
            <span
              pBadge
              [value]="document.category"
              severity="secondary"
            ></span>
          </div>
          <div class="flex items-center justify-between text-xs text-slate-500">
            <p>Owner: {{ document.owner }}</p>
            <button
              type="button"
              pRipple
              class="inline-flex items-center gap-1 rounded-lg px-2 py-1 font-semibold text-emerald-600 transition hover:bg-emerald-50"
            >
              <i class="pi pi-arrow-down text-xs"></i>
              Download
            </button>
          </div>
        </article>
        }
      </div>
    </section>
  `,
})
export class DocumentsPage {
  private readonly repository = signal([
    {
      id: 1,
      name: 'Board Resolution - Mission Statement',
      owner: 'Elaine Thompson',
      updated: 'Oct 10, 2025',
      category: 'Governance',
    },
    {
      id: 2,
      name: 'Quarterly Impact Summary',
      owner: 'Jordan Williams',
      updated: 'Sep 27, 2025',
      category: 'Impact',
    },
    {
      id: 3,
      name: 'Grant Compliance Checklist',
      owner: 'Daniel Cho',
      updated: 'Sep 11, 2025',
      category: 'Compliance',
    },
    {
      id: 4,
      name: 'Advisor Onboarding Packet',
      owner: 'Amara Lewis',
      updated: 'Aug 30, 2025',
      category: 'Advisors',
    },
  ]);

  readonly documents = computed(() => this.repository());
}
