import { Injectable } from '@angular/core';
import { Cottage } from '../models/cottage.model';

@Injectable({
  providedIn: 'root',
})
export class CottagesService {

  private cottages: Cottage[] = [
    {
      id: 1,
      title: 'Small Cottage',
      description: 'Modern cottage with private terrace.',
      image: '/images/cottage1.jpg',
      guests: '2+1',
      hasJacuzzi: true,
    },
    {
      id: 2,
      title: 'Small Cottage',
      description: 'Modern cottage with private terrace.',
      image: '/images/cottage2.jpg',
      guests: '2+1',
      hasJacuzzi: true,
    },
    {
      id: 3,
      title: 'Small Cottage',
      description: 'Modern cottage with private terrace.',
      image: '/images/cottage3.jpg',
      guests: '2+1',
      hasJacuzzi: true,
    },
    {
      id: 4,
      title: 'Small Cottage',
      description: 'Modern cottage with private terrace.',
      image: '/images/cottage4.jpg',
      guests: '2+1',
      hasJacuzzi: true,
    },
    {
      id: 5,
      title: 'Family Cottage',
      description: 'Spacious cottage for families or groups.',
      image: '/images/cottage5.jpg',
      guests: '4+1',
      hasJacuzzi: true,
    },
  ];

  getCottages(): Cottage[] {
    return [...this.cottages];
  }
}