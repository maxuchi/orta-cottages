import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FeaturedCottages } from '../../shared/featured-cottages/featured-cottages';
@Component({
  selector: 'app-home',
  imports:  [RouterLink, FeaturedCottages],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {}