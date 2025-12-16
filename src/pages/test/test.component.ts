import {Component, inject, signal} from '@angular/core';
import {FormsModule} from '@angular/forms';
import {ToastService} from '../../shared/toast/toast.service';
import {ToastType} from '../../shared/toast/toast.type';
import {Field, form} from '@angular/forms/signals';

@Component({
  selector: 'app-test',
  imports: [
    Field
  ],
  templateUrl: './test.component.html',
  styleUrl: './test.component.css',
})
export class TestComponent {
  protected toastModel = signal<{message: string, type: ToastType}>({
    message: '',
    type: 'info'
  });
  protected toastForm = form(this.toastModel);

  private toastService = inject(ToastService);

  protected sendMessage() {
    console.log(this.toastModel().message, this.toastModel().type, 2000);
    this.toastService.show(this.toastModel().message, this.toastModel().type, 2000);
  }
}
