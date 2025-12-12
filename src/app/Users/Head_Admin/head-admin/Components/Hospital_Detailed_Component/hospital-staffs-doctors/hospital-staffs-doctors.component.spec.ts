import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalStaffsDoctorsComponent } from './hospital-staffs-doctors.component';

describe('HospitalStaffsDoctorsComponent', () => {
  let component: HospitalStaffsDoctorsComponent;
  let fixture: ComponentFixture<HospitalStaffsDoctorsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalStaffsDoctorsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalStaffsDoctorsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
