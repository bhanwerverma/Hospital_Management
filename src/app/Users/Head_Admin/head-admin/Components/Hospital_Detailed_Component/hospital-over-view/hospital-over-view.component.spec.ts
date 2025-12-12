import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalOverViewComponent } from './hospital-over-view.component';

describe('HospitalOverViewComponent', () => {
  let component: HospitalOverViewComponent;
  let fixture: ComponentFixture<HospitalOverViewComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalOverViewComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalOverViewComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
