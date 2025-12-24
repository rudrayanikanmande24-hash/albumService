import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Album3FormComponent } from './album3-form.component';

describe('Album3FormComponent', () => {
  let component: Album3FormComponent;
  let fixture: ComponentFixture<Album3FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Album3FormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Album3FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
