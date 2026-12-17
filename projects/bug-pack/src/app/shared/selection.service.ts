import { Injectable, signal } from '@angular/core';

@Injectable()
export class SelectionService {
  readonly selectedId = signal<string | null>(null);
}
