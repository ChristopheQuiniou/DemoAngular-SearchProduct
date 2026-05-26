import { Component } from '@angular/core';
import { BicycleCard } from "../bicycle-card/bicycle-card";

@Component({
  selector: 'app-result-list',
  imports: [BicycleCard],
  templateUrl: './result-list.html',
  styleUrl: './result-list.css',
})
export class ResultList {}
