import { Component } from '@angular/core';
import { SearchBar } from "../../Components/search-bar/search-bar";
import { ResultList } from "../../Components/result-list/result-list";

@Component({
  selector: 'app-search-page',
  imports: [SearchBar, ResultList],
  templateUrl: './search-page.html',
  styleUrl: './search-page.css',
})
export class SearchPage {}
