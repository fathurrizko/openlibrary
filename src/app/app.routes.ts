import { Routes } from '@angular/router';
import { DetailBookComponent, SearchBookComponent } from './components';

export const routes: Routes = [
    { path: '', component: SearchBookComponent },
    { path: 'detail/:key', component: DetailBookComponent },
    { path: '**', redirectTo: ''}
];
