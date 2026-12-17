import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormArray, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { TradeApi } from '../api/trade.api';
import { BlotterTrade, TradeDraft } from '../models';
import { counterpartySearch } from './counterparty-search';
import { laycanValidator, minLegs } from './laycan.validator';

/**
 * T17-Ex1 · Trade capture form. Keep the control names: the tests use them.
 *   STEP 1  counterparty is required; volumeMmbtu is required and > 0 (Validators.min is >=, so think)
 *   STEP 2  laycanValidator on the group (see laycan.validator.ts)
 *   STEP 3  pricingLegs needs at least 1 leg (minLegs on the FormArray)
 *   STEP 4  submit() must not call the API when the form is invalid
 */
@Component({
  selector: 'app-trade-capture',
  imports: [ReactiveFormsModule],
  templateUrl: './trade-capture.html',
})
export class TradeCaptureComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(TradeApi);

  readonly form = this.fb.nonNullable.group({
    counterparty: [''], // TODO STEP 1
    volumeMmbtu: [0], // TODO STEP 1
    laycanStart: [''],
    laycanEnd: [''],
    pricingLegs: this.fb.array([this.newLeg()]), // TODO STEP 3
  }); // TODO STEP 2: add the group validator

  readonly terms = new Subject<string>();
  readonly suggestions = toSignal(counterpartySearch(this.terms, (t) => this.api.searchCounterparties(t)), {
    initialValue: [],
  });
  readonly lastCaptured = signal<BlotterTrade | null>(null);

  get pricingLegs(): FormArray {
    return this.form.controls.pricingLegs;
  }

  newLeg() {
    return this.fb.nonNullable.group({ indexName: ['HH'], premiumUsdPerMmbtu: [0] });
  }

  addLeg(): void {
    this.pricingLegs.push(this.newLeg());
  }

  removeLeg(i: number): void {
    this.pricingLegs.removeAt(i);
  }

  submit(): void {
    // TODO STEP 4
    this.api.capture(this.form.getRawValue() as TradeDraft).subscribe((t) => this.lastCaptured.set(t));
  }
}
