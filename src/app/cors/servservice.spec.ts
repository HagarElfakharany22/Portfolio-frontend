import { TestBed } from '@angular/core/testing';

import { Servservice } from './servservice';

describe('Servservice', () => {
  let service: Servservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Servservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
