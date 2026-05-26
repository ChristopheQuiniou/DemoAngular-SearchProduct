import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class BicyleService {

  doSearch(searchTerm: string) {
    console.log('searching for ' + searchTerm);
  }


}
