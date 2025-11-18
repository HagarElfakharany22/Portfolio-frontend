import { TestBed } from '@angular/core/testing';

import { Skillservice } from './skillservice';

describe('Skillservice', () => {
  let service: Skillservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Skillservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
