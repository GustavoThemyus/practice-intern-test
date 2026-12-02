import { TestBed } from '@angular/core/testing';
import { HttpTestingController } from '@angular/common/http/testing';
import { ProductList } from './product-list';

describe('ProductList', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductList],
    }).compileComponents();
  });

  it('deve criar o componente', () => {
    const fixture = TestBed.createComponent(ProductList);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('deve exibir um card para cada produto retornado pela API', () => {
    const fixture = TestBed.createComponent(ProductList);
    const httpMock = TestBed.inject(HttpTestingController);

    fixture.detectChanges();
    httpMock.expectOne('data/products.json').flush([
      { id: 1, nome: 'Fone Bluetooth', categoria: 'audio', preco: 100, desconto: 0, imagem: 'a.jpg' },
      { id: 2, nome: 'Relógio Smart', categoria: 'acessorios', preco: 200, desconto: 10, imagem: 'b.jpg' },
    ]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.card').length).toBe(2);
  });

  it('deve filtrar produtos pelo nome', () => {
    const component = TestBed.createComponent(ProductList).componentInstance;
    component.produtos = [
      { id: 1, nome: 'Fone Bluetooth', categoria: 'audio', preco: 100, desconto: 0 },
      { id: 2, nome: 'Relógio Smart', categoria: 'acessorios', preco: 200, desconto: 0 },
    ];
    component.busca = 'fone';
    expect(component.getProdutosFiltrados().length).toBe(1);
  });
});
