import { calcularPrecoComDesconto, formatarPreco } from './price.utils';

describe('price.utils', () => {
  it('aplica 10% de desconto em 100', () => {
    expect(calcularPrecoComDesconto(100, 10)).toBe(90);
  });

  it('aplica 10% de desconto em 200', () => {
    expect(calcularPrecoComDesconto(200, 10)).toBe(180);
  });

  it('não altera o preço quando não há desconto', () => {
    expect(calcularPrecoComDesconto(150, 0)).toBe(150);
  });

  it('formata o preço em reais', () => {
    expect(formatarPreco(10)).toBe('R$ 10,00');
  });
});
