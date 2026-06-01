import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetComfirmComponent } from './get-comfirm.component';

describe('GetComfirmComponent', () => {
  let component: GetComfirmComponent;
  let fixture: ComponentFixture<GetComfirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetComfirmComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetComfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
