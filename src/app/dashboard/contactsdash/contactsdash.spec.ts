import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Contactsdash } from './contactsdash';

describe('Contactsdash', () => {
  let component: Contactsdash;
  let fixture: ComponentFixture<Contactsdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Contactsdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Contactsdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
