/* Catálogo depurado: solo fuentes directas o inserciones identificadas en un índice curado.
 * La presencia de una URL no garantiza disponibilidad regional ni autorización de retransmisión
 * comercial. No se incluyen páginas web de canales como fallback ni streams de listas pirata.
 */
window.TV_CHANNELS = [
  {
    id: 'oromar', name: 'Oromar TV', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Actualidad · Cultura', initials: 'OTV', color: '#2f9e87',
    streamUrl: 'https://stream.oromar.tv/hls/oromartv_hi/index.m3u8',
    fallbackUrls: [], embedUrl: '',
    description: 'Señal HLS directa catalogada para Oromar TV.',
    sourceType: 'HLS directo', sourceStatus: 'catalogued'
  },
  {
    id: 'teleamazonas', name: 'Teleamazonas', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Variedades', initials: 'TA', color: '#e7a52c',
    streamUrl: '', fallbackUrls: [],
    embedUrl: 'https://www.youtube.com/embed/live_stream?channel=UCCwRtme3lumNRQXMO2EvCvw&autoplay=1',
    description: 'Directo del canal oficial mediante el reproductor incrustado de YouTube.',
    sourceType: 'Embed autorizado de plataforma', sourceStatus: 'catalogued'
  }
];
