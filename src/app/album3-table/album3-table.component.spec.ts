import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Album3TableComponent } from './album3-table.component';

describe('Album3TableComponent', () => {
  let component: Album3TableComponent;
  let fixture: ComponentFixture<Album3TableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ Album3TableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Album3TableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
