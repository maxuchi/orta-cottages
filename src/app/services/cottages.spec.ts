import { TestBed } from '@angular/core/testing';

import { Cottages } from './cottages';

describe('Cottages', () => {
  let service: Cottages;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Cottages);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
