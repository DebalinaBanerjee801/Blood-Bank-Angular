import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MasterLayComponent } from './master-lay.component';

describe('MasterLayComponent', () => {
  let component: MasterLayComponent;
  let fixture: ComponentFixture<MasterLayComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [MasterLayComponent]
    });
    fixture = TestBed.createComponent(MasterLayComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
