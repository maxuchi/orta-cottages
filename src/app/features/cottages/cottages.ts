import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { cottages } from '../../shared/data/cottages';

@Component({
  selector: 'app-cottages',
  imports: [RouterLink],
  templateUrl: './cottages.html',
  styleUrl: './cottages.css',
})
export class Cottages {

  readonly cottages = cottages;

}