import { Component, OnInit, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { interval } from 'rxjs';
import { calcularPrecoComDesconto, formatarPreco } from '../../../../shared/utils/price.utils';
@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  private http = inject(HttpClient);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  produto: any;
  relacionados: any = [];
  imagemSelecionada: any;
  tempoRestante: any = 3600;

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      const id = params.get('id');
      this.carregarProduto(id);
    });

    carregarProduto(id: any | null) {
      this.http.get('data/products.json').subscribe((data: any) => {
      this.produto = data.filter((p: any) => p.id == id)[0];
      this.imagemSelecionada = this.produto.imagem;
      this.relacionados = data.filter((p: any) => p.id != this.produto.id).slice(0, 4);

      interval(1000).subscribe(() => {
        this.tempoRestante = this.tempoRestante - 1;
        console.log('oferta expira em', this.tempoRestante);
      });
    });

    }

  }

  precoComDesconto(p: any) {
    return calcularPrecoComDesconto(p.preco, p.desconto);
  }

  formatarPreco(valor: any) {
    return formatarPreco(valor);
  }

  formatarTempo() {
    var min = Math.floor(this.tempoRestante / 60);
    var seg = this.tempoRestante % 60;
    var resultado = '';
    if (seg < 10) {
      resultado = min + ':' + '0' + seg;
    } else {
      resultado = min + ':' + seg;
    }
    return resultado;
  }

  selecionarImagem(img: any) {
    this.imagemSelecionada = img;
  }

  comprar() {
    alert('Produto adicionado ao carrinho!');
  }

  verRelacionado(p: any) {
    this.router.navigate(['/produtos/', p.id]);
  }
}
