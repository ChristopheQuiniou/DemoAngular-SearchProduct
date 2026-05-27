import { Component, inject, Input, input, InputSignal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-image-card',
  imports: [],
  templateUrl: './image-card.html',
  styleUrl: './image-card.css',
})
export class ImageCard {
  readonly router = inject(Router);
  readonly imageUrl : InputSignal<string> = input<string>("");
  readonly imageAlt : InputSignal<string> = input<string>("Image description");
  readonly imageTitle : InputSignal<string> = input<string>("");
  readonly link : InputSignal<string> = input<string>("/");

  handleLinkClick() {
    const url = this.link();
    if (url.startsWith("http://") || url.startsWith("https://")) {
      window.open(url, "_blank");
    } else {
      this.router.navigate([url]);
    }
  }
}
