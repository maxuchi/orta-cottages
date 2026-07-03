import { Component } from '@angular/core';
import { Cottage } from '../../models/cottage.model';
import { CottagesService } from '../../services/cottages';

import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-featured-cottages',
  imports: [RouterLink],
  templateUrl: './featured-cottages.html',
  styleUrl: './featured-cottages.css',
})
export class FeaturedCottagesComponent {
  cottages: Cottage[] = [];

  constructor(private cottagesService: CottagesService) {
    this.cottages = this.cottagesService.getCottages();
  }
}