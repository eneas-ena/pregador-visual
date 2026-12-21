// ============================================================
// PREGADOR VISUAL — ponte com a Videira (mapas mentais)
// Mostra o mapa num <iframe> da própria Videira (../videira/index.html?visor=1).
// O desenho, o toque, a caneta e a animação são da Videira; aqui só passam os recados.
// Precisa da Videira 0.5.0 ou mais nova publicada no mesmo endereço (eneas-ena.github.io).
// ============================================================
(function(){
  const ENDERECO = '../videira/index.html?visor=1';
  const copia = o => JSON.parse(JSON.stringify(o));

  /* op: { dados, papel: 'pulpito' | 'telao', estado, claro, lacunas, ordem: 'fundo' | 'largura', tema, layout,
           aoAberto(m), aoEstado(m), aoRiscos(riscos), aoTecla(key, code), aoErro(texto) } */
  function criar(caixa, op){
    const f = document.createElement('iframe'); let pronto = false, morto = false, fila = [];
    f.title = 'Mapa mental'; f.style.cssText = 'border:0;width:100%;height:100%;display:block'; f.setAttribute('allow', 'fullscreen');
    const mandar = m => { if (morto) return; if (pronto) f.contentWindow.postMessage({ videira: 1, ...copia(m) }, location.origin); else fila.push(m); };
    const abrir = () => { const { dados, papel, estado, claro, lacunas, ordem, tema, layout } = op; return { tipo: 'abrir', dados, papel, estado, claro, lacunas, ordem, tema, layout }; };
    const ouvir = ev => {
      if (ev.source !== f.contentWindow || ev.origin !== location.origin || !ev.data || ev.data.videira !== 1) return; const m = ev.data;
      if (m.tipo === 'pronto'){ clearTimeout(prazo); pronto = true; const antes = fila; fila = []; mandar(abrir()); antes.forEach(mandar); }
      else if (m.tipo === 'aberto'){ if (op.aoAberto) op.aoAberto(m); }
      else if (m.tipo === 'estado'){ op.estado = m.estado; if (op.aoEstado) op.aoEstado(m); }
      else if (m.tipo === 'riscos'){ op.dados.riscos = m.riscos; if (op.aoRiscos) op.aoRiscos(m.riscos); }
      else if (m.tipo === 'tecla'){ if (op.aoTecla) op.aoTecla(m.key, m.code); }
      else if (m.tipo === 'erro'){ if (op.aoErro) op.aoErro(m.texto); }
    };
    const prazo = setTimeout(() => { if (!pronto && !morto && op.aoErro) op.aoErro('A Videira não abriu. Abra o mapa uma vez com internet neste aparelho.'); }, 9000);
    addEventListener('message', ouvir); f.src = ENDERECO; caixa.appendChild(f);
    return {
      iframe: f, estado: () => op.estado || null,
      passo: d => mandar({ tipo: 'passo', d }),                 // 1 abre o próximo; -1 volta um
      ir: id => mandar({ tipo: 'ir', id }),                     // abre só o caminho até o tópico
      fechar: () => mandar({ tipo: 'fechar' }),                 // volta ao tema
      tudo: () => mandar({ tipo: 'tudo' }),                     // enquadra tudo o que está aberto (liga/desliga)
      porEstado: e => { op.estado = e; mandar({ tipo: 'estado', estado: e }); },
      caneta: cor => mandar({ tipo: 'caneta', cor }),           // null desliga
      borrar: tudo => mandar({ tipo: 'borrar', tudo: !!tudo }),
      riscos: r => mandar({ tipo: 'riscos', riscos: r }),
      aparencia: a => mandar({ tipo: 'aparencia', ...a }),      // { claro, tema, layout }
      destruir: () => { morto = true; clearTimeout(prazo); removeEventListener('message', ouvir); f.remove(); }
    };
  }

  /* mapa deixado pela Videira neste navegador (botão "Enviar ao Pregador Visual") */
  function caixaEntrega(modo){
    return new Promise((ok, erro) => {
      const r = indexedDB.open('videira-entregas', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('mapas', { keyPath: 'id' }); r.onerror = () => erro(r.error);
      r.onsuccess = () => { const d = r.result, t = d.transaction('mapas', modo === 'pegar' ? 'readonly' : 'readwrite'), s = t.objectStore('mapas'), q = modo === 'pegar' ? s.get('ultimo') : s.delete('ultimo'); t.oncomplete = () => { d.close(); ok(q.result || null); }; t.onerror = () => erro(t.error); };
    });
  }
  /* arquivo .videira (Baixar › Cópia do mapa) */
  function lerArquivo(texto){ const j = JSON.parse(texto); if (!j || !j.dados || !j.dados.raiz) throw new Error('Este arquivo não é um mapa da Videira.'); return { titulo: j.dados.raiz.t || 'Mapa', dados: j.dados }; }

  /* o mapa vai ao projetor em pedaços pequenos, abaixo do limite do Realtime em qualquer plano */
  function fatiar(obj, chave, tam = 60000){ const s = JSON.stringify(obj), n = Math.max(1, Math.ceil(s.length / tam)); return Array.from({ length: n }, (_, i) => ({ k: chave, i, n, p: s.slice(i * tam, (i + 1) * tam) })); }
  function juntador(){ let k = null, partes = []; return m => { if (!m || typeof m.p !== 'string') return null; if (m.k !== k){ k = m.k; partes = []; } partes[m.i] = m.p; for (let i = 0; i < m.n; i++) if (partes[i] === undefined) return null; const r = JSON.parse(partes.join('')); partes = []; k = null; return r; }; }

  window.PVMapa = { criar, pegarEntrega: () => caixaEntrega('pegar'), apagarEntrega: () => caixaEntrega('apagar'), lerArquivo, fatiar, juntador };
})();
