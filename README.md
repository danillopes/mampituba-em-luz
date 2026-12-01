# Mampituba em Luz

Apresentação do projeto de revitalização luminotécnica da Ponte Pênsil. A Energy On apresenta os estudos conceituais, as cenas RGB e as alternativas de investimento à Prefeitura de Passo de Torres.

## Executar no computador

Use Node.js 20.9 ou superior.

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000). No Windows, também é possível iniciar com `abrir-site.bat`.

## Editar a apresentação

- `src/config/proposals.ts` centraliza as três propostas, seus equipamentos e os dados comerciais. Campos sem informação ficam como “A definir”. Subtotais são calculados quando a quantidade e o valor unitário estão preenchidos.
- `src/config/images.ts` organiza as imagens do projeto, as cenas RGB e as três perspectivas das datas comemorativas. Os arquivos WebP ficam em `public/media`.
- `src/config/content.ts` contém os textos e contatos. O logotipo oficial é servido localmente a partir de `public/brand`.

No modo apresentação, as setas navegam pelas seções. As setas também alternam propostas quando o foco está nos controles do seletor ou na imagem ampliada. Use Esc para sair.

## Validar e publicar

Execute `npm run typecheck`, `npm run lint` e `npm run build`. Para testar o build, execute `npm start`.

Para hospedar na Vercel, importe a pasta como projeto Next.js e defina `NEXT_PUBLIC_SITE_URL` com o endereço final. O aplicativo usa arquivos estáticos e não precisa de banco de dados ou autenticação.

## Demonstração pública

A [demonstração no GitHub Pages](https://danillopes.github.io/mampituba-em-luz/) usa a exportação estática. Para reproduzir o build, defina `GITHUB_PAGES_EXPORT=1`, `NEXT_PUBLIC_BASE_PATH=/mampituba-em-luz` e `NEXT_PUBLIC_SITE_URL=https://danillopes.github.io/mampituba-em-luz`, depois execute `npm run build`. Publique o conteúdo de `out/` na raiz da branch `gh-pages`, com um arquivo vazio `.nojekyll`.