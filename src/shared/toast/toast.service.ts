import { Injectable } from '@angular/core';
import {BehaviorSubject} from 'rxjs';
import {Toast, ToastType} from './toast.type';

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly toasts$ = new BehaviorSubject<Toast[]>([]);

  get toasts() {
    return this.toasts$.asObservable();
  }

  show(
    message: string,
    type: ToastType = 'info',
    duration = 3000
  ) {
    const toast: Toast = {
      id: crypto.randomUUID(),
      message,
      type,
      duration
    };

    this.toasts$.next([...this.toasts$.value, toast]);

    setTimeout(() => this.remove(toast.id), duration);
  }

  success(msg: string) {
    this.show(msg, 'success');
  }

  error(msg: string) {
    this.show(msg, 'error', 5000);
  }

  remove(id: string) {
    this.toasts$.next(this.toasts$.value.filter(t => t.id !== id));
  }
}
