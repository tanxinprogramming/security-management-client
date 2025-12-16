import {Component, inject, OnInit, signal} from '@angular/core';
import {ActivatedRoute, RouterLink} from '@angular/router';

@Component({
  selector: 'app-error',
  imports: [
    RouterLink
  ],
  templateUrl: './error.component.html',
  styleUrl: './error.component.css',
})
export class ErrorComponent implements OnInit {

  private route = inject(ActivatedRoute);

  protected code = signal('404');

  ngOnInit(): void {
    this.getErrorCode();
  }

  private getErrorCode() {
    const code = this.route.snapshot.paramMap.get('errorCode');
    if (code) {
      this.code.set(code);
    }
  }
}
