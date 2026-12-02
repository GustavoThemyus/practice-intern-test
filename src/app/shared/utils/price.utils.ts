export function calcularPrecoComDesconto(preco: any, desconto: any): any {
  return preco - desconto;
}

export function formatarPreco(valor: any): any {
  return 'R$ ' + valor.toFixed(2).replace('.', ',');
}
