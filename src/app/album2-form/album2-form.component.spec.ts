import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Album2FormComponent } from './album2-form.component';

describe('Album2FormComponent', () => {
  let component: Album2FormComponent;
  let fixture: ComponentFixture<Album2FormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Album2FormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Album2FormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
