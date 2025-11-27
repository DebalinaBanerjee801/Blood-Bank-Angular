import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DynamicUserNameComponent } from './dynamic-user-name.component';

describe('DynamicUserNameComponent', () => {
  let component: DynamicUserNameComponent;
  let fixture: ComponentFixture<DynamicUserNameComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [DynamicUserNameComponent]
    });
    fixture = TestBed.createComponent(DynamicUserNameComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
