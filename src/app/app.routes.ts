import { Routes } from '@angular/router';

import { Home } from './features/home/home';
import { Cottages } from './features/cottages/cottages';
import { Gallery } from './features/gallery/gallery';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';

export const routes: Routes = [
  {
    path: '',
    component: Home,
    title: 'ORTA Cottages',
  },
  {
    path: 'cottages',
    component: Cottages,
    title: 'Cottages | ORTA Cottages',
  },
  {
    path: 'gallery',
    component: Gallery,
    title: 'Gallery | ORTA Cottages',
  },
  {
    path: 'about',
    component: About,
    title: 'About | ORTA Cottages',
  },
  {
    path: 'contact',
    component: Contact,
    title: 'Contact | ORTA Cottages',
  },
];