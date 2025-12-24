import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Album2ListComponent } from './album2-list.component';

describe('Album2ListComponent', () => {
  let component: Album2ListComponent;
  let fixture: ComponentFixture<Album2ListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Album2ListComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Album2ListComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
