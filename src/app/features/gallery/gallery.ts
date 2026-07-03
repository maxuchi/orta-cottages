import { Component } from '@angular/core';

@Component({
  selector: 'app-gallery',
  imports: [],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  readonly images = [
    '/images/cottage1.jpg',
    '/images/cottage2.jpg',
    '/images/cottage3.jpg',
    '/images/cottage4.jpg',
    '/images/cottage5.jpg',
  ];
}