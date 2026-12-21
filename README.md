# Be Project · Diretório de funcionários

[Abrir a demonstração na Vercel](https://be-project-main.vercel.app/)

Uma tela para encontrar pessoas por nome, cargo ou telefone, feita com React e TypeScript. Em telas pequenas, expanda a linha de uma pessoa para consultar cargo, admissão e contato. A demonstração funciona sem servidor de API separado.

## Origem e créditos

Evolução independente da solução de **Ramona Bandeira Ribeiro da Silva** para o [desafio técnico de frontend da Bemobile](https://github.com/BeMobile/desafio-front-end). Não é um produto oficial nem representa vínculo empregatício ou prestação de serviço à empresa. O logotipo, o ícone de busca e a referência visual foram preservados da [solução original](https://github.com/RamonaS2/be-project/tree/5c3767fef7719ecfb6f7332198bde793667851bb). Os direitos de marca pertencem aos respectivos titulares.

## Capturas da aplicação

![Diretório com oito funcionários fictícios e quatro colunas](docs/screenshots/desktop.png)

<details>
<summary>Celular, pesquisa por cargo e lista sem resultados</summary>

![Detalhes de Lívia Lua expandidos no celular](docs/screenshots/mobile.png)

![Busca por desenvolvimento com duas pessoas encontradas](docs/screenshots/pesquisa.png)

![Consulta sem correspondências e opção de limpar a pesquisa](docs/screenshots/vazio.png)

</details>

## Experimente

- Digite `livia` para encontrar **Lívia Lua**, `gestao` para buscar por cargo ou `(00) 90000-0004` para localizar um contato. A busca é parcial, sem distinção de caixa ou acentos.
- Pesquise `inexistente` e use **Limpar** para voltar à lista. O foco retorna ao campo.
- Em telas de até 56rem, navegue com Tab e abra os detalhes com Enter ou Espaço. O botão indica o estado aberto ou fechado.
- Os oito registros são fictícios, com DDD 00. As iniciais substituem imagens remotas. Não use esses dados para contato.

## Execução em ambiente de desenvolvimento isolado

Node.js 22.13+ da linha 22 e npm 10. Ambiente verificado: Node 22.24.0 e npm 10.9.9. Na raiz da cópia recuperada:

```sh
npm ci --ignore-scripts --no-audit --no-fund
npm run dev
```

Abra o endereço informado pelo Vite. Não é necessário `json-server`, outro repositório, chave ou `.env`. Só a obtenção inicial das dependências precisa de acesso ao registro npm. Em ambiente com cache completo use `npm ci --offline --ignore-scripts`. Mantenha o servidor de desenvolvimento restrito ao ambiente local.

## Qualidade e build

```sh
npm test
npm run typecheck
npm run lint
npm run build
npm run preview
```

Vitest, jsdom e Testing Library exercitam a pesquisa, a expansão, a limpeza, o foco, a recuperação após erro e os estados vazios. Testes adicionais validam o arquivo de exemplo, IDs únicos e formatação. `typecheck` cobre aplicação, testes e configuração do Vite. O build repete a checagem e gera `dist/`; `preview` serve esse resultado via HTTP. Abrir o HTML com `file://` não é suportado.

## Arquitetura e decisões

- `src/main.tsx` inicia o React 18 em Strict Mode. `App.tsx` coordena carregamento, falha, nova tentativa, consulta e resultados. O `AbortController` cancela solicitações obsoletas.
- `public/employees.json` é servido na mesma origem. `src/utils/users.ts` recebe dados desconhecidos, verifica campos e IDs e centraliza a filtragem. Não há requisição a cada tecla nem estado duplicado para a lista filtrada.
- `Header`, `SearchInput` e `UserTable` preservam a divisão original. Uma única tabela com CSS Modules substitui a troca de árvores por largura de janela. Cada linha controla a própria expansão, com uma única ação por clique.
- Datas de admissão são datas civis ISO (`AAAA-MM-DD`), sem deslocamento de fuso. Telefones usam `55` + DDD + nove dígitos. Formatadores puros dispensam uma biblioteca de datas.
- Vite 7, TypeScript 5.9 e ESLint com configuração plana. npm é o único gerenciador; o lockfile registra a resolução. `.npmrc` desabilita scripts de instalação e exige a resolução estrita de dependências pares. O lockfile foi validado com `npm ci --strict-peer-deps` e `npm ls --all`. Para consultar alertas do registro, execute separadamente `npm audit --omit=dev` e `npm audit` com acesso à rede.

## CI e publicação

O GitHub Actions executa lint, testes e build em pull requests ou por disparo manual. A publicação da demonstração é feita separadamente pela Vercel. O arquivo `vercel.json` define o preset Vite, a instalação sem scripts e a saída estática `dist`. A aplicação usa a raiz do domínio e carrega `/employees.json` sem exigir credenciais.

## Limitações

Demonstração de leitura, sem persistência, autenticação ou paginação. O filtro linear atende à amostra; uma base grande exigiria avaliar paginação e busca no servidor. Todos os dados em `public` são públicos: nunca coloque informações pessoais reais ali. A versão candidata foi exercitada em Chromium isolado nas larguras de 320, 375, 768, 1024, 1280 e 1440 px, com teclado, ampliação simulada e axe-core. Essa avaliação não certifica conformidade WCAG nem substitui testes com leitores de tela e dispositivos físicos. Conferir o carregamento do JSON e os cabeçalhos na hospedagem após publicação autorizada.
