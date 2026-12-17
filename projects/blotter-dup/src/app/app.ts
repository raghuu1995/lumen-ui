import { Component } from '@angular/core';
import { BlotterDupComponent } from './blotter-dup';

@Component({
  selector: 'app-root',
  imports: [BlotterDupComponent],
  template: `<header class="shell"><strong>LUMEN · blotter (duplicate trades)</strong></header><main><app-blotter-dup /></main>`,
  styles: `.shell{padding:.75rem 1.5rem;background:#5c1f0b;color:#fff}main{padding:1.5rem}`,
})
export class App {}
