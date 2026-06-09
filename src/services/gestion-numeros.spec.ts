import { TestBed } from '@angular/core/testing';

import { GestionNumeros } from './gestion-numeros';

describe('GestionNumeros', () => {
  let service: GestionNumeros;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(GestionNumeros);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
