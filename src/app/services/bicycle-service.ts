import { computed, inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import type { Bicycle } from '../models/bicycle';
import { HttpClient } from '@angular/common/http';
import { catchError, debounceTime, distinctUntilChanged, filter, isEmpty, map, Observable, of, skip, switchMap, tap } from 'rxjs';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';

interface ProductDTO {
  id: number;
  title: string;
  brand: string;
  description: string;
  price: number;
  otherProperties: any;
}

interface ProductSearchDTO {
  products: ProductDTO[];
  total: number;
  skip: number;
  limit: number;
}


@Injectable({
  providedIn: 'root',
})
export class BicycleService {

  private httpClient = inject(HttpClient);
  private bicyclesAPIURL = 'https://dummyjson.com/products/search';

  readonly searchTerm: WritableSignal<string> = signal('');

  readonly results: Signal<Bicycle[]> = toSignal(toObservable(this.searchTerm)
    .pipe(
      filter(term => term.length > 0),
      debounceTime(800),
      distinctUntilChanged(),
      tap(() => this.isLoading.set(true)),
      switchMap(
        (searchTerm : string) => this.getBicylesFromAPI(searchTerm)
        .pipe(
          catchError((err) => of([] as Bicycle[]))
        )
      ),    
      tap(() => this.isLoading.set(false))
    )
  , { initialValue: [] });

  private getBicylesFromAPI(searchTerm: string) : Observable<Bicycle[]> {
    return this.httpClient.get<ProductSearchDTO>(
        this.bicyclesAPIURL,
        { params: { q: searchTerm } }
      ).pipe( map((res : ProductSearchDTO) => this.mapProductsDTOToBicycles(res.products)) )
  }

  getBicycleFromCache(id: string) : Bicycle | null {
    const bicycle = this.results().find(bicycle => bicycle.id === id);
    if (!bicycle) 
      return null;
    return bicycle;
  }

  readonly isLoading: WritableSignal<boolean> = signal(false);
  readonly noSearchTerm: Signal<boolean> = computed(() => this.searchTerm().length === 0);

  setSearchTerm(searchTerm: string) {
    this.searchTerm.set(searchTerm);
  }

  clearSearchTerm() {
    this.searchTerm.set('');
  }

  mapProductsDTOToBicycles(productsDTO: ProductDTO[]): Bicycle[] {
    return productsDTO.map<Bicycle>((productDTO) => ({ 
      id: productDTO.id.toString(),
      name: productDTO.title,
      brand_name: productDTO.brand,
      description: productDTO.description,
      price: productDTO.price
    } as Bicycle));
  }
  
}
