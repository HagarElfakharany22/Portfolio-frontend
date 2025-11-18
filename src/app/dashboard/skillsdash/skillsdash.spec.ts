import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Skillsdash } from './skillsdash';

describe('Skillsdash', () => {
  let component: Skillsdash;
  let fixture: ComponentFixture<Skillsdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Skillsdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Skillsdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
