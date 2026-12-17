# Nós dois — versão minimalista

Álbum de fotos com React, TypeScript, Vite e Tailwind CSS.

## Rodar localmente

Com Node.js 22.12 ou superior, abra o PowerShell na pasta `nossa-historia`. Rode `npm.cmd ci` na primeira instalação ou quando as dependências mudarem. Faça a instalação com o servidor parado.

```powershell
npm.cmd run dev
```

Abra [http://localhost:4173](http://localhost:4173).

## Personalizar o álbum

| O que mudar | Onde editar |
| --- | --- |
| Frases, nomes, título do álbum, ordem das fotos e tempo de cada etapa | [src/content/album.ts](src/content/album.ts) |
| Arquivos de foto | [public/fotos/](public/fotos/) |
| Trilha sonora | [public/audio/](public/audio/) |
| Cores, fontes e layout geral | [src/styles/global.css](src/styles/global.css) |
| Tamanho e posição das fotos e dos controles | [src/album/Album.css](src/album/Album.css) |

Em cada etapa, `label` é a frase exibida e `alt` descreve a imagem para leitores de tela. Para adicionar uma foto, coloque o arquivo em `public/fotos/` e adicione uma entrada à lista `memories` na posição desejada. Preencha `photo` com o nome do arquivo.

Para trocar a faixa, coloque o arquivo em `public/audio/` e atualize `soundtrack.file`. O campo `soundtrack.volume` aceita valores de 0 a 1.

## Organização do código

- A inicialização do React fica em [src/main.tsx](src/main.tsx).
- O cabeçalho, o álbum e o controle de som são montados em [src/App.tsx](src/App.tsx).
- A navegação, o avanço automático e a sobreposição das fotos ficam em [src/album/](src/album/).
- A reprodução da música e a pausa ao ocultar a aba ficam em [src/hooks/useSoundtrack.ts](src/hooks/useSoundtrack.ts).
- As fontes locais e suas licenças ficam em [public/fonts/](public/fonts/) e [licenses/](licenses/).
- As rotinas auxiliares de trilha, fontes e prévia ficam em [scripts/](scripts/).

A pasta `dist/` contém os arquivos gerados por `npm.cmd run build`. Para alterar o álbum, edite os arquivos de origem indicados acima.

## Validar as alterações

| Comando | O que faz |
| --- | --- |
| `npm.cmd run check` | Verifica o TypeScript. |
| `npm.cmd test` | Abre um servidor de teste próprio e verifica fotos, navegação, áudio e acessibilidade no Google Chrome em desktop e emulação móvel. |
| `npm.cmd run build` | Gera a versão de produção em `dist/`. |
| `npm.cmd run preview` | Serve o último build. Use depois do build, com o servidor local parado. |
