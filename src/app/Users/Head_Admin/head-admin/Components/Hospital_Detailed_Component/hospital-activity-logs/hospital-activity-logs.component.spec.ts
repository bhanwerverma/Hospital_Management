import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HospitalActivityLogsComponent } from './hospital-activity-logs.component';

describe('HospitalActivityLogsComponent', () => {
  let component: HospitalActivityLogsComponent;
  let fixture: ComponentFixture<HospitalActivityLogsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HospitalActivityLogsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HospitalActivityLogsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
