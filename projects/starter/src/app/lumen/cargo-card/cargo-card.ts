import { Component, computed, input } from '@angular/core';
import { CargoSnapshot } from '../models';
import { UsdPerBblPipe } from '../usd-per-bbl.pipe';

// T16-Ex1 Part B: a standalone, signal-based cargo card.
// - snapshot: required input signal (CargoSnapshot)
// - laytimeRemainingHours: computed(), see README for the rule
// - pnlPerBbl: computed(), see README for the rule
// - an effect() that logs when cargo.status changes
@Component({
  selector: 'app-cargo-card',
  imports: [UsdPerBblPipe],
  templateUrl: './cargo-card.html',
})
export class CargoCardComponent {
  readonly snapshot = input.required<CargoSnapshot>();
  readonly laytimeRemainingHours = computed<number>(() => Number.NaN);
  readonly pnlPerBbl = computed<number>(() => Number.NaN);
}
