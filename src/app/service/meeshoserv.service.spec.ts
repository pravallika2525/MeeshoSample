import { TestBed } from '@angular/core/testing';

import { MeeshoservService } from './meeshoserv.service';

describe('MeeshoservService', () => {
  let service: MeeshoservService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MeeshoservService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
