# Site do Terço Luminoso

HTML, CSS e JavaScript puros. Sem instalação e sem servidor: é só enviar a pasta para uma hospedagem.

## Seções
- **Início**: círculo de velas que acendem ao toque.
- **Ao vivo**: mostra a transmissão do YouTube dentro do site.
- **Galeria**: carrossel infinito (passa sozinho, com setas e botão Pausar) e foto ampliada ao tocar.
- **Rodapé**: botão do Instagram e endereço com botão "Ver no mapa".

## Só um arquivo para editar: config.js
1. **Endereço**: preencha as linhas de `endereco`. O botão do mapa é criado sozinho.
2. **Ao vivo**: preencha `youtubeCanalId` (veja abaixo). Opcional: `horarioLive`.
3. **Instagram**: já está `tercoluminosobr`.

## Como fazer a live aparecer no site
O Instagram não deixa embutir lives em outros sites. Use o **YouTube** (gratuito):
1. Crie (ou use) um canal no YouTube.
2. Copie o **ID do canal** (YouTube > seu perfil > Configurações > Configurações avançadas; começa com `UC`) e cole em `youtubeCanalId`.
3. No dia, abra o app do YouTube no celular > botão **+** > **Transmitir ao vivo** (a primeira vez pode exigir verificar o canal, o que leva até 24 h, então faça antes).
4. Pronto: enquanto estiver no ar, a live aparece sozinha na aba Ao vivo. Fora do ar, aparece "Nenhuma transmissão agora".
Se quiser fixar uma live específica, cole o ID dela (depois de `v=` no link) em `youtubeVideoId`.
Dica: transmita também no Instagram em paralelo, se quiser; são lives separadas.

## Fotos
As fotos da galeria vieram do print e têm baixa resolução. Troque por originais mantendo os nomes em `` (`galeria-1.jpg`, `galeria-2.jpg`, `galeria-3.jpg`, proporção 3:4). Confirme a autorização das pessoas que aparecem.

## Publicar
Envie o **conteúdo** da pasta (com `index.html` na raiz):
- **Netlify Drop**: app.netlify.com/drop, arraste a pasta.
- **Cloudflare Pages** (Upload assets) ou **GitHub Pages**.
- **Hospedagem comum**: envie tudo para `public_html` por FTP ou gerenciador de arquivos.
Publique na raiz do domínio. Depois, troque `SEU-DOMINIO.com.br` por seu endereço em `index.html`, `robots.txt` e `sitemap.xml` (para a prévia de compartilhamento funcionar).

## Estrutura
Todos os arquivos ficam na mesma pasta, sem subpastas: index.html, 404.html, style.css, main.js, config.js, fotos (.jpg), fontes (.woff2), favicon, manifest, robots.txt e sitemap.xml.
