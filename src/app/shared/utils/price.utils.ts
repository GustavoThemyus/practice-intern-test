export function calcularPrecoComDesconto(preco: number, desconto: number): number {
  return preco - (preco * (desconto / 100));
}

export function formatarPreco(valor: any): any {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}
