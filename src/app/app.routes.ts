import { Routes } from '@angular/router';
import { App } from './app';
import { NotFoundPage } from './pages/not-found-page/not-found-page';
import { HomePage } from './pages/homepage/home-page';

export const routes: Routes = [
    {path: '', component: HomePage},
    {path: 'search', loadComponent: () => import('./pages/search-page/search-page').then(m => m.SearchPage)},
    {path: '**', component: NotFoundPage}
];
