import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeaturedCottagesComponent } from '../../shared/featured-cottages/featured-cottages';
import { LucideAngularModule } from 'lucide-angular';

import { amenities } from '../../shared/data/amenities';
import { galleryImages } from '../../shared/data/gallery';

@Component({
  selector: 'app-home',
  imports: [
    FeaturedCottagesComponent,
    LucideAngularModule,
    RouterLink,
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {

  readonly amenities = amenities;

  readonly galleryImages = galleryImages;

  readonly location = {
    address: 'Adjara, Georgia',
    mapUrl: 'https://maps.google.com',
  };

}