import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorStaffComponentComponent } from './doctor-staff-component.component';

describe('DoctorStaffComponentComponent', () => {
  let component: DoctorStaffComponentComponent;
  let fixture: ComponentFixture<DoctorStaffComponentComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorStaffComponentComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DoctorStaffComponentComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
