import { Component } from '@angular/core';

interface Cottage {
  title: string;
  description: string;
  image: string;
}

@Component({
  selector: 'app-featured-cottages',
  imports: [],
  templateUrl: './featured-cottages.html',
  styleUrl: './featured-cottages.css',
})
export class FeaturedCottages {
  cottages: Cottage[] = [
    {
      title: 'Blue Cottage',
      description: 'Modern cottage with private terrace.',
      image: '/images/cottage1.jpg',
    },
    {
      title: 'Red Cottage',
      description: 'Relax with jacuzzi and mountain views.',
      image: '/images/cottage2.jpg',
    },
    {
      title: 'Forest Cottage',
      description: 'Peaceful stay surrounded by nature.',
      image: '/images/cottage3.jpg',
    },
  ];
}