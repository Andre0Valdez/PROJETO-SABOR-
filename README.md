# Saborê — React + Vite

Migração de compatibilidade do protótipo acadêmico V1 para React 19.

## Executar
Instale Node.js 22 (ou versão compatível com Vite 6). Abra esta pasta no VS Code e execute:

```bash
1-cd sabore-react
2-dir
3-npm install
4-npm run dev
```
Abra o endereço apresentado no terminal (normalmente http://localhost:5173).
Para gerar a versão de produção: `npm run build`. Para visualizá-la: `npm run preview`.

## Estrutura
- `src/App.jsx`: componentes App, Tela e TabBar; navegação e ciclo de vida React.
- `src/main.jsx`: entrada do React.
- `src/legado/screens`: todas as 20 telas originais (16 arquivos), convertidas em elementos React pelo adaptador.
- `src/legado`: dados, armazenamento local, funções de interface e registro de rotas.
- `src/css`: estilos originais.
- `docs`: documentação acadêmica original.

## Escopo
Esta é uma migração incremental, não uma reescrita integral em JSX: os templates e manipuladores DOM das telas originais foram preservados para manter o comportamento. React controla a montagem e navegação; html-react-parser converte os templates em elementos React. As interações internas ainda usam JavaScript original. Login, localização e demais dados simulados não constituem serviços reais. O arquivo `_modelo.js` é apenas referência e não é carregado.

## Operador in e estrutura else
- `src/App.jsx`, função TabBar: usa `"semAbas" in tela` para verificar se a propriedade existe e se seu valor é `true`; nesse caso retorna null. O `else` renderiza a navegação em React. O operador `in` não substitui o `if`: ele verifica a existência de uma propriedade.
- `src/legado/screens/02-login.js`: se os campos são inválidos, exibe erros; senão, permite o login simulado.
