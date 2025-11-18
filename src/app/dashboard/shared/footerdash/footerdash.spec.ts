import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Footerdash } from './footerdash';

describe('Footerdash', () => {
  let component: Footerdash;
  let fixture: ComponentFixture<Footerdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Footerdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Footerdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
