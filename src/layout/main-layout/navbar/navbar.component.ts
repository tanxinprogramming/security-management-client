import {Component, inject} from '@angular/core';
import {AsyncPipe} from "@angular/common";
import {BreadcrumbService} from '../../../shared/breadcrumb/breadcrumb.service';
import {RouterLink} from '@angular/router';

@Component({
  selector: 'app-navbar',
  imports: [
    AsyncPipe,
    RouterLink
  ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent {
  private breadcrumbService = inject(BreadcrumbService);
  protected breadcrumbs$ = this.breadcrumbService.breadcrumbs;
}
