import { Component, inject } from '@angular/core';
import { BicycleCard } from "../bicycle-card/bicycle-card";
import { BicycleService } from '../../services/bicycle-service';
import { Spinner } from '../../shared/spinner/spinner';

@Component({
  selector: 'app-result-list',
  imports: [BicycleCard, Spinner],
  templateUrl: './result-list.html',
  styleUrl: './result-list.css',
})
export class ResultList {
  results = inject(BicycleService).results;
  isLoading = inject(BicycleService).isLoading;
  noSearchTerm = inject(BicycleService).noSearchTerm;
}
