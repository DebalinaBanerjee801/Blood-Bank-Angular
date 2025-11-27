import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SupproterComponent } from './supproter.component';

describe('SupproterComponent', () => {
  let component: SupproterComponent;
  let fixture: ComponentFixture<SupproterComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SupproterComponent]
    });
    fixture = TestBed.createComponent(SupproterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
