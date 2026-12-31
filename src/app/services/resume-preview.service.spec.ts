import { TestBed } from '@angular/core/testing';

import { ResumePreviewService } from './resume-preview.service';

describe('ResumePreviewService', () => {
  let service: ResumePreviewService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ResumePreviewService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
