# Cases (/cases/[slug])

- Conteúdo (copy original aprovada): `lib/cases/data/<slug>.ts`
- Ordem cronológica e navegação anterior/próximo: `lib/cases/index.ts`
- Card da home (nome, ano, capa, headline): `lib/content.ts` — mesmo `slug`
- Componentes visuais padronizados: `components/cases/`

## Inserindo fotos e vídeos reais

Enquanto um arquivo não existe, a página mostra um espaço indicativo
("Foto · em breve"). Basta colocar o arquivo no caminho certo e fazer um novo
build/deploy — nenhum código precisa mudar.

| Tipo | Pasta | Formatos |
| --- | --- | --- |
| Fotos | `public/cases/<slug>/fotos/` | jpg, jpeg, png ou webp (mesmo nome-base) |
| Vídeos | `public/cases/<slug>/videos/` | mp4 (H.264/AAC) |
| Retrato do estrategista (todos os cases) | `public/images/jonatas-manhaes.jpg` | jpg |

Slugs: `thiago-rangel`, `kassiano-tavares`, `thamires-rangel`,
`mirian-porto`, `delegada-madeleine`.

Os nomes dos arquivos são os mesmos do LEIA-ME de cada pacote original
(ex.: `public/cases/kassiano-tavares/fotos/02-cenario.jpg`). Em `next dev`, o
espaço indicativo mostra o caminho esperado.

A foto do hero de cada case é, por padrão, a capa já usada no card da home
(`public/cases/<nome>.jpg`). Para usar outra, defina `hero.image` no arquivo de
dados (ex.: `public/cases/delegada-madeleine/fotos/01-hero.jpg`).

### Otimização

O `next/image` já redimensiona e entrega AVIF/WebP no tamanho de cada tela.
Antes de adicionar fotos, mesmo assim, limite o lado maior a ~2000px, aplique a
rotação EXIF e remova metadados (fotos de celular/HEIC chegam com 4–6 MB e
rotação só no EXIF). HEIC não é suportado: converta para JPG.

## YouTube no lugar de MP4

No arquivo de dados, troque o `video(...)` por:

```ts
{ type: "youtube", src: "https://www.youtube.com/watch?v=ID", title: "…" }
```
