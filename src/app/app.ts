import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SearchBar } from "./Components/search-bar/search-bar";
import { ResultList } from "./Components/result-list/result-list";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SearchBar, ResultList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('bicycle-search');
}
