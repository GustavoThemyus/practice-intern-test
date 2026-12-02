# Vitrine: teste prático de front-end (Angular)

Olá! Obrigado por participar do nosso processo seletivo. 👋

A **Vitrine** é um catálogo de produtos simples, com duas telas:

| Tela | Rota | O que faz |
|---|---|---|
| Listagem | `/produtos` | Banner promocional, busca, filtro por categoria, ordenação e grade com 100 produtos |
| Detalhe | `/produtos/:id` | Imagem principal com miniaturas, preço, contador de oferta e produtos relacionados |

O app **funciona**, mas foi escrito com pressa. Os usuários reclamam que ele é **lento** e o time
reclama que o código é **difícil de manter**. Sua missão é melhorar o que encontrar.

---

## Como rodar

Pré-requisitos: **Node.js 20.19+, 22.12+ ou 24+** e npm.

```bash
npm install
npm start      # http://localhost:4200
npm test       # testes unitários (Vitest)
```

---

## O que esperamos de você

Você terá **de 1h a 2h**, ao vivo, com a gente acompanhando. **Não esperamos que você resolva tudo.**
Queremos ver como você **encontra problemas, decide o que atacar primeiro e explica suas escolhas.**

### Pistas

Não vamos listar os problemas, mas aqui vão algumas dicas de onde olhar:

1. **Imagens.** A página demora para aparecer e o conteúdo "pula" enquanto carrega.
   Abra o DevTools (abas *Network* e *Performance*/*Lighthouse*) e veja quanto está sendo baixado.
   O Angular tem uma ferramenta própria para isso.
2. **Performance do Angular.** Abra o console do navegador, use a tela por alguns segundos e observe.
   Depois, **saia da tela de detalhe** e continue observando o console.
3. **Navegação.** Repare no que acontece com a página quando você clica num produto ou num link do topo.
   Navegue entre produtos relacionados.
4. **Organização e tipagem.** Responsabilidades misturadas, código repetido e tipagem fraca.
   Pergunte-se: *se a URL da API mudasse, quantos arquivos eu teria que alterar?*
5. **Regras de negócio e dados.** Confira se os preços com desconto exibidos estão corretos.
   Teste também o filtro de categorias: ele se comporta como um usuário esperaria?
6. **Ordenação.** Troque a ordenação algumas vezes (inclusive voltando para "Relevância") e confira se a
   lista está realmente na ordem que a tela promete.
7. **Fundamentos.** Leia o código com olhar de revisor: lógica difícil de seguir, condições que nunca
   são verdadeiras, código que sobrou. Os selos de desconto dos cards estão certos?
8. **Testes.** Rode `npm test`. Alguns testes estão falhando. Descubra se o problema está no teste ou no código.

### Regras

- **Priorize.** Comece pelo que você acha que tem mais impacto e diga por quê.
- **Pense em voz alta.** Explicar o raciocínio vale tanto quanto o código.
- Pode consultar a documentação oficial (angular.dev), MDN e o Google à vontade.
- Pode instalar bibliotecas se justificar, mas o Angular já traz quase tudo que você precisa.
- Mantenha o app funcionando: confira no navegador o que você alterou.

### Entrega

Ao final, faremos uma conversa de ~10 minutos sobre:

- o que você mudou e por quê;
- o que você faria a seguir se tivesse mais tempo;
- como você mediria que o app ficou melhor.

Boa sorte! 🚀
