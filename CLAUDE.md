# Gym Evolution: guia para mexer no app

App de academia em HTML, CSS e JavaScript puro, sem etapa de build e sem dependências. Precisa só de Git e Node 18 ou mais novo.

## Passos de cada mudança

1. `git pull`
2. Editar os arquivos.
3. `node ferramentas/versao.mjs` (obrigatório: sem versão nova, os celulares continuam no app antigo)
4. `node ferramentas/servir.mjs` e testar em http://localhost:4322
5. Commit e push na `main`. A Vercel coloca no ar sozinha: https://gym-evolution-blush.vercel.app

Se mudar algo durante o teste, rode o passo 3 de novo e recarregue a página duas vezes.

## Arquivos

- `app.js`: telas e ações. `data-do="acao:arg"` chama o objeto `A`; `data-in="chave:arg"` chama `N`; as telas ficam em `V`.
- `store.js`: dados salvos no aparelho.
- `conta.js`: chaves do Firebase (vazio = login desligado). `nuvem.js`: login e sincronização. `firestore.rules`: regras do banco, coladas no painel do Firebase.
- `data.js`: exercícios e divisões. `foods.js`: alimentos, com valores por 100 g. `media.js`: lista de vídeos reais. `rig.js`: exercícios animados.
- `style.css`: visual e cores. `instalar.js`: aviso de instalação. `sw.js`: uso sem internet.
- `videos/`: um `.mp4` e um `.jpg` por exercício.

## Cuidados

- **Não perder os dados de quem já usa.** Não mude o nome do banco (`anilha`), a chave `gymevolution` do localStorage nem o formato dos registros (`profile`, `plan`, `w-`, `s-`, `m-`, `d-`, `p-`, `x-`, `f-`) sem converter os antigos.
- O login é opcional. Sessão vencida ou falta de internet nunca pode apagar os dados do aparelho.
- Os dados ficam presos ao endereço do site. Trocar o domínio faz todo mundo começar do zero.
- Há três cópias dos dados: IndexedDB, localStorage e o cache `copia-1`. O `sw.js` não pode apagar esse cache.
- Falha ao abrir o banco nunca pode levar às boas-vindas como se fosse o primeiro uso.
- Conferir toda tela nova no modo claro, no escuro e em 360 px de largura.
- Textos em português simples. Os vídeos tocam dentro do app, sem mandar para o YouTube.
- O repositório é público: não colocar senhas nem dados pessoais. Manter os créditos do README.
