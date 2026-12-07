import { TestBed } from '@angular/core/testing';
import { HrApi } from './hr-api';

describe('HrApi', () => {
  let service: HrApi;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HrApi);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
