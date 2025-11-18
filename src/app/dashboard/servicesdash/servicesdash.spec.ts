import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Servicesdash } from './servicesdash';

describe('Servicesdash', () => {
  let component: Servicesdash;
  let fixture: ComponentFixture<Servicesdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Servicesdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Servicesdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
