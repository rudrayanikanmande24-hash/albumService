import { TestBed } from '@angular/core/testing';

import { Album2Service } from './album2.service';

describe('Album2Service', () => {
  let service: Album2Service;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Album2Service);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
