import { Component, HostListener, inject, output, signal } from '@angular/core';
import { AccessibilitySettingsService } from '../../services/accessibility-settings.service';
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  readonly contactClick = output<void>();
  protected readonly settings = inject(AccessibilitySettingsService);
  protected readonly menuOpen = signal(false);
  protected readonly compact = signal(false);
  @HostListener('window:scroll') onScroll(): void {
    this.compact.set(window.scrollY > 24);
  }
  @HostListener('document:keydown.escape') onEscape(): void {
    this.closeMenu();
  }
  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
  protected closeSolutionsMenu(menu: HTMLDetailsElement): void {
    menu.open = false;
    this.closeMenu();
  }
  protected openDesktopSolutionsMenu(menu: HTMLDetailsElement): void {
    if (window.matchMedia('(min-width: 761px)').matches) {
      menu.open = true;
    }
  }
  protected keepDesktopSolutionsOpen(event: MouseEvent, menu: HTMLDetailsElement): void {
    if (window.matchMedia('(min-width: 761px)').matches) {
      event.preventDefault();
      menu.open = true;
    }
  }
  protected closeDesktopSolutionsMenu(event: MouseEvent): void {
    if (window.matchMedia('(min-width: 761px)').matches) {
      const header = event.currentTarget as HTMLElement;
      const menu = header.querySelector<HTMLDetailsElement>('.solutions-menu');
      if (!menu) return;
      menu.open = false;
      menu.querySelector('summary')?.blur();
    }
  }
}
