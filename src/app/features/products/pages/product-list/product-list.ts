import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { calcularPrecoComDesconto, formatarPreco } from '../../../../shared/utils/price.utils';

@Component({
  selector: 'app-product-list',
  imports: [FormsModule],
  templateUrl: './product-list.html',
  styleUrl: './product-list.scss',
})
export class ProductList implements OnInit {
  private http = inject(HttpClient);
  private router = inject(Router);

  produtos: any = [];
  busca: any = '';
  categoria: any = 'todas';
  ordem: any = 'relevancia';
  flag: any = false;

  ngOnInit() {
    this.http.get('data/products.json').subscribe((data: any) => {
      console.log('produtos carregados', data);
      this.produtos = data;
    });
  }

  getProdutosFiltrados() {
    console.log('filtrando produtos...');
    var lista = this.produtos;
    if (this.busca != '') {
      lista = lista.filter((p: any) => p.nome.toLowerCase().includes(this.busca.toLowerCase()));
    }
    if (this.categoria != 'todas') {
      lista = lista.filter((p: any) => p.categoria == this.categoria);
    }
    if (this.ordem == 'menor') {
      lista.sort((a: any, b: any) => (a.preco > b.preco ? 1 : -1));
    }
    if (this.ordem == 'maior') {
      lista.sort((a: any, b: any) => b.preco - a.preco);
    }
    if (this.ordem == 'nome') {
      lista.sort((a: any, b: any) => (a.nome > b.nome ? 1 : -1));
    }
    return lista;
  }

  getCategorias() {
    var categorias = [];
    for (var i = 0; i < this.produtos.length; i++) {
      if (categorias.indexOf(this.produtos[i].categoria) == -1) {
        categorias.push(this.produtos[i].categoria);
      }
    }
    return categorias;
  }

  temDesconto(p: any) {
    if (p.desconto > 0) {
      return true;
    } else {
      return false;
    }
  }

  getSeloDesconto(p: any) {
    return p.desconto > 0
      ? 'Desconto'
      : p.desconto >= 15
        ? 'Oferta'
        : p.desconto >= 30
          ? 'Super oferta'
          : '';
  }

  calcularParcelas(p: any) {
    let valor = this.precoFinal(p);
    let parcelas;
    if (valor > 100) {
      if (valor > 500) {
        parcelas = 10;
      } else {
        parcelas = 5;
      }
    } else {
      parcelas = 1;
    }
    return parcelas;
  }

  precoFinal(p: any) {
    return calcularPrecoComDesconto(p.preco, p.desconto);
  }

  formatarPreco(valor: any) {
    return formatarPreco(valor);
  }

  abrirProduto(p: any) {
    this.router.navigate(['/produtos/', p.id]);
  }

  // abrirProdutoAntigo(p: any) {
  //   this.router.navigate(['/produto', p.id]);
  // }
}
