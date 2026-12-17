import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="shell">
      <strong>LUMEN · bug pack</strong>
      <nav>
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Blotter</a>
        <a routerLink="/cargo" routerLinkActive="active">Cargo detail</a>
      </nav>
    </header>
    <main><router-outlet /></main>
  `,
  styles: `
    .shell { display: flex; gap: 2rem; align-items: center; padding: 0.75rem 1.5rem; background: #5c1f0b; color: #fff; }
    .shell nav { display: flex; gap: 1rem; }
    .shell a { color: #f5d9cf; text-decoration: none; }
    .shell a.active { color: #fff; font-weight: 600; }
    main { padding: 1.5rem; }
  `,
})
export class App {}
