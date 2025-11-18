import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Projectsdash } from './projectsdash';

describe('Projectsdash', () => {
  let component: Projectsdash;
  let fixture: ComponentFixture<Projectsdash>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Projectsdash]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Projectsdash);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
