import { Component, computed, inject, input, InputSignal, Signal} from '@angular/core';
import { BicycleService } from '../../services/bicycle-service';
import { Bicycle } from '../../models/bicycle';
import { CurrencyPipe } from '@angular/common';
import { TruncatePipe } from '../../Pipes/truncate-pipe';

@Component({
  selector: 'app-bicycle-details-page',
  imports: [CurrencyPipe,TruncatePipe],
  templateUrl: './bicycle-details-page.html',
  styleUrl: './bicycle-details-page.css',
})
export class BicycleDetailsPage {

  id : InputSignal<string> = input.required<string>();
  bicycleService : BicycleService = inject(BicycleService);
  readonly bicycle : Signal<Bicycle | null> = computed<Bicycle | null>(() => this.bicycleService.getBicycleFromCache(this.id()));

}
