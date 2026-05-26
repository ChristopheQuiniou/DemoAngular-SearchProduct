import { inject, Injectable, Signal, signal, WritableSignal } from '@angular/core';
import type { Bicycle } from '../models/bicycle';
import { HttpClient } from '@angular/common/http';

interface ProductDTO {
  id: number;
  title: string;
  brand: string;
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

  results: WritableSignal<Bicycle[]> = signal<Bicycle[]>([]);
  isLoading: WritableSignal<boolean> = signal(false);

  doSearch(searchTerm: string) {

    this.isLoading.set(true);

    this.httpClient.get<ProductSearchDTO>(
      this.bicyclesAPIURL,
      {params: {q: searchTerm}}
    ).subscribe({
      next: (productSearchDTO) => {
        if (productSearchDTO && productSearchDTO.products) {
          this.results.set(this.mapProductsDTOToBicycles(productSearchDTO.products));
        } else {
          this.results.set([]);
        }
      },
      error: (err) => {
        console.error('Error fetching bicycles:', err);
        this.isLoading.set(false);
      },
      complete: () => {
        this.isLoading.set(false);
      }
    });
  }

  mapProductsDTOToBicycles(productsDTO: ProductDTO[]): Bicycle[] {
    return productsDTO.map<Bicycle>((productDTO) => ({ 
      id: productDTO.id.toString(),
      name: productDTO.title,
      brand_name: productDTO.brand
    } as Bicycle));
  }
  
}
