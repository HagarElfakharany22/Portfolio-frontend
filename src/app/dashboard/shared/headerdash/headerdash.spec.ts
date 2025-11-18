import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Headerdash } from './headerdash';

describe('Headerdash', () => {
  let component: Headerdash;
  let fixture: ComponentFixture<Headerdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Headerdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Headerdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
