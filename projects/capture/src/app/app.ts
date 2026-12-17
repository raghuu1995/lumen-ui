import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <header class="shell"><strong>LUMEN · capture</strong>
      <nav><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">Capture</a>
        <a routerLink="/blotter" routerLinkActive="active">Blotter</a></nav></header>
    <main><router-outlet /></main>`,
  styles: `.shell{display:flex;gap:2rem;align-items:center;padding:.75rem 1.5rem;background:#0b3d5c;color:#fff}.shell nav{display:flex;gap:1rem}.shell a{color:#cfe6f5;text-decoration:none}.shell a.active{color:#fff;font-weight:600}main{padding:1.5rem}`,
})
export class App {}
