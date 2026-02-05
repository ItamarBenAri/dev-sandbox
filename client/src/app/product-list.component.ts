import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { ProductService } from './product.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgFor, NgIf],
  template: `
    <div class="min-h-screen bg-background text-slate-100 flex flex-col items-center px-6 py-10">
      <header class="w-full max-w-5xl flex items-center justify-between mb-10">
        <div>
          <h1 class="text-3xl font-semibold tracking-tight">Product Inventory</h1>
          <p class="text-sm text-slate-400 mt-1">
            A minimalist overview of your catalog with live mock data.
          </p>
        </div>
        <div class="flex items-center gap-3 text-sm text-slate-400">
          <span
            class="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/40 px-3 py-1"
          >
            <span class="h-2 w-2 rounded-full bg-emerald-400"></span>
            Mock backend · NestJS
          </span>
        </div>
      </header>

      <main class="w-full max-w-5xl">
        <section
          class="rounded-2xl border border-slate-800 bg-surface/60 shadow-xl shadow-sky-500/5 backdrop-blur-sm p-6"
        >
          <div class="flex items-center justify-between mb-4">
            <h2 class="text-sm font-medium uppercase tracking-[0.18em] text-slate-500">
              Overview
            </h2>
            <div class="flex items-center gap-3 text-xs text-slate-400">
              <span>Total products: {{ totalProducts() }}</span>
              <span class="h-1 w-1 rounded-full bg-slate-600"></span>
              <span>In stock: {{ totalInStock() }}</span>
            </div>
          </div>

          <div *ngIf="error()" class="py-10 text-center">
            <p class="text-red-400 mb-2">{{ error() }}</p>
            <p class="text-xs text-slate-500">Check the browser console for more details</p>
          </div>

          <div *ngIf="!error() && !products().length" class="py-10 text-center text-slate-500">
            Loading products from backend...
          </div>

          <div
            *ngIf="products().length"
            class="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
          >
            <article
              *ngFor="let product of products()"
              class="group rounded-xl border border-slate-800 bg-surfaceSoft/80 px-4 py-4 shadow-sm transition-colors hover:border-accent/70"
            >
              <header class="flex items-start justify-between mb-3">
                <div>
                  <h3 class="font-medium text-slate-100 group-hover:text-accentSoft">
                    {{ product.name }}
                  </h3>
                  <p class="text-xs uppercase tracking-[0.2em] text-slate-500 mt-1">
                    {{ product.category }}
                  </p>
                </div>
                <div class="flex flex-col items-end gap-1.5">
                  <span
                    class="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 border border-emerald-500/30"
                  >
                    {{ product.stock }} in stock
                  </span>
                  <span
                    *ngIf="product.discount > 0"
                    class="rounded-full bg-red-500/10 px-3 py-1 text-xs font-medium text-red-300 border border-red-500/30"
                  >
                    -{{ product.discount }}%
                  </span>
                </div>
              </header>

              <div class="flex items-end justify-between mt-4">
                <div>
                  <p class="text-xs text-slate-500 mb-1">Unit price</p>
                  <p class="text-lg font-semibold text-slate-50">
                    {{ product.price.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 }) }}
                  </p>
                </div>
                <div class="text-right">
                  <p class="text-xs text-slate-500 mb-1">Inventory value</p>
                  <p class="text-base font-medium text-slate-100">
                    {{
                      (product.price * product.stock).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })
                    }}
                  </p>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
    </div>
  `,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  private readonly productService = inject(ProductService);

  readonly products = this.productService.products;
  readonly error = this.productService.error;

  readonly totalProducts = computed(() => this.products().length);

  readonly totalInStock = computed(() =>
    this.products().reduce((sum, p) => sum + p.stock, 0)
  );
}

