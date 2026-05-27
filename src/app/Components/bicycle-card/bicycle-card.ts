import { Component, inject, input, InputSignal } from '@angular/core';
import { Bicycle } from '../../models/bicycle';
import { Router } from '@angular/router';

@Component({
  selector: 'app-bicycle-card',
  imports: [],
  templateUrl: './bicycle-card.html',
  styleUrl: './bicycle-card.css',
})
export class BicycleCard {
  router = inject(Router);
  bicycle : InputSignal<Bicycle> = input.required<Bicycle>();
  link : InputSignal<string> = input.required<string>();

}
