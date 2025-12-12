import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DepartmentHospitalComponent } from './department-hospital.component';

describe('DepartmentHospitalComponent', () => {
  let component: DepartmentHospitalComponent;
  let fixture: ComponentFixture<DepartmentHospitalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DepartmentHospitalComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DepartmentHospitalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
