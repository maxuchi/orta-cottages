import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import {
  LucideAngularModule,
  Menu,
  X,
} from 'lucide-angular';

@Component({
  selector: 'app-header',
  imports: [
    RouterLink,
    RouterLinkActive,
    LucideAngularModule,
  ],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

  readonly menuOpen = signal(false);

  readonly menuIcon = Menu;
  readonly closeIcon = X;

  toggleMenu(): void {
    this.menuOpen.update(value => !value);
  }

  closeMenu(): void {
    this.menuOpen.set(false);
  }

}