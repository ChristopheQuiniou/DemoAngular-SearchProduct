import { Component, inject, signal, WritableSignal } from '@angular/core';
import { BicycleService } from '../../services/bicycle-service';

@Component({
  selector: 'app-search-bar',
  imports: [],
  templateUrl: './search-bar.html',
  styleUrl: './search-bar.css',
})
export class SearchBar {

  bicycleService = inject(BicycleService);
  
}
