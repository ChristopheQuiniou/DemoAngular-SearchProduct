import { Component, input, InputSignal } from '@angular/core';
import { Bicycle } from '../../models/bicycle';

@Component({
  selector: 'app-bicycle-card',
  imports: [],
  templateUrl: './bicycle-card.html',
  styleUrl: './bicycle-card.css',
})
export class BicycleCard {

  bicycle : InputSignal<Bicycle> = input.required<Bicycle>();

}
