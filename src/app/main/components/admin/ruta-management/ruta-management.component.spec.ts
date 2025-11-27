import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RutaManagementComponent } from './ruta-management.component';

describe('RutaManagementComponent', () => {
  let component: RutaManagementComponent;
  let fixture: ComponentFixture<RutaManagementComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RutaManagementComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RutaManagementComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
