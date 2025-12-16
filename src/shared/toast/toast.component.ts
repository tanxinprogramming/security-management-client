import {Component, inject} from '@angular/core';
import {ToastService} from './toast.service';
import {AsyncPipe, NgClass} from '@angular/common';

@Component({
  selector: 'app-toast',
  imports: [
    AsyncPipe,
    NgClass
  ],
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css',
})
export class ToastComponent {
  private toastService = inject(ToastService)
  protected toasts$ = this.toastService.toasts;
}
