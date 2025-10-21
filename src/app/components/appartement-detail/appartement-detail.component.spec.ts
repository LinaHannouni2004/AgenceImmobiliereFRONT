import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppartementDetailComponent } from './appartement-detail.component';

describe('AppartementDetailComponent', () => {
  let component: AppartementDetailComponent;
  let fixture: ComponentFixture<AppartementDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppartementDetailComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AppartementDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
