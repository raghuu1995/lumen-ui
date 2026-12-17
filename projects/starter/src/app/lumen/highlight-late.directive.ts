import { Directive } from '@angular/core';

// T16-Ex1 Stretch: [appHighlightLate]="event.at" with [eta]="cargo.eta".
// Add the CSS class "late" (red border) when the event time is later than the ETA.
@Directive({ selector: '[appHighlightLate]' })
export class HighlightLateDirective {}
