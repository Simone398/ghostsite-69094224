import { DOCUMENT } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  it('should inject structured data script', () => {
    TestBed.configureTestingModule({
      providers: [SeoService, provideRouter([])],
    });
    const service = TestBed.inject(SeoService);
    const documentRef = TestBed.inject(DOCUMENT);

    service.init();

    const script = documentRef.getElementById('structured-data');
    expect(script).toBeTruthy();
  });
});
