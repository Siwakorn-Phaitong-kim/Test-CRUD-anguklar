import { Routes } from '@angular/router';
import { Page } from './page/page';
import { Form } from './form/form';

export const routes: Routes = [
    {path: '', component: Page},
    {path: 'back', component: Page},
    {path: 'add', component: Form},
    { path: 'edit/:id', component: Form }
    
];
