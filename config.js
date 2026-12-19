/* ==========================================================
   CONFIGURAÇÕES DO SITE — é o único arquivo que você precisa editar.
   Salve, envie para a hospedagem e pronto.
   ========================================================== */

window.TERCO_CONFIG = {

  // Instagram (sem @). Aparece no menu e no rodapé.
  instagram: "tercoluminosobr",

  // ---------- AO VIVO ----------
  // Instagram NÃO permite mostrar a live dentro de outro site.
  // Por isso a transmissão é feita no YouTube (gratuito) e aparece aqui.
  //
  // OPÇÃO A (recomendada): ID do seu canal do YouTube.
  // O site mostra sozinho a live que estiver no ar, sem você mexer em nada.
  // Onde achar: YouTube > seu perfil > Configurações > Configurações avançadas > "ID do canal"
  // (começa com UC..., ex.: "UCxxxxxxxxxxxxxxxxxxxxxx")
  youtubeCanalId: "",

  // OPÇÃO B: ID de uma live ou vídeo específico (a parte depois de "v=" no link).
  // Se preencher, tem prioridade sobre o canal.
  youtubeVideoId: "",

  // Texto opcional sobre quando acontece. Ex.: "Todo primeiro sábado do mês, às 19h"
  horarioLive: "",

  // ---------- ENDEREÇO (aparece no rodapé) ----------
  // Uma linha por item. O botão "Ver no mapa" é criado automaticamente.
  endereco: [
    "R. Japaratinga - Jardim Tropical",
    "Arapiraca - AL, 57316-035"
  ],
  // Opcional: link do Google Maps do local (se vazio, usa o endereço acima)
  linkMapa: "",

  // Quantidade de velas do círculo da página inicial
  totalVelas: 20
};
