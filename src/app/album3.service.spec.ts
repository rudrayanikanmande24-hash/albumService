import { TestBed } from '@angular/core/testing';

import { Album3Service } from './album3.service';

describe('Album3Service', () => {
  let service: Album3Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Album3Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
