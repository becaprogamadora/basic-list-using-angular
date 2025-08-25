import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListaComprar } from './lista-comprar';

describe('ListaComprar', () => {
  let component: ListaComprar;
  let fixture: ComponentFixture<ListaComprar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListaComprar]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListaComprar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
