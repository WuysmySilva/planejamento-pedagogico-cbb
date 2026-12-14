/* Geração de PDFs no padrão Colégio Batista Brasil (jsPDF + autoTable). Funciona no navegador e no Node. */
(function (root) {
  const BLUE = [0, 102, 179], YEL = [255, 203, 8], INK = [23, 37, 58], SOFT = [234, 242, 250], GREY = [110, 122, 140];
  const VERSE = '“Assim brilhe a luz de vocês diante dos homens, para que vejam as suas boas obras e glorifiquem ao Pai de vocês, que está nos céus.” Mateus 5:16';

  function fonts(doc) {
    const F = root.CBB_FONTS;
    if (!F) return 'helvetica';
    [['Regular', 'normal'], ['Medium', 'medium'], ['Bold', 'bold'], ['Italic', 'italic']].forEach(([k, s]) => {
      doc.addFileToVFS('P-' + k + '.ttf', F[k]);
      doc.addFont('P-' + k + '.ttf', 'Poppins', s);
    });
    return 'Poppins';
  }

  /* Faixa azul com borda ondulada, traço amarelo orgânico, logo branco e título */
  function band(doc, ff, title, sub, h) {
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(...BLUE);
    doc.moveTo(0, 0); doc.lineTo(W, 0); doc.lineTo(W, h - 18);
    doc.curveTo(W * 0.78, h + 6, W * 0.55, h - 30, W * 0.33, h - 6);
    doc.curveTo(W * 0.2, h + 8, W * 0.08, h + 2, 0, h - 10);
    doc.close(); doc.fill();
    // bolhas suaves
    doc.setFillColor(20, 120, 196); doc.circle(W - 40, 6, h * 0.62, 'F');
    doc.setFillColor(...YEL); doc.circle(W - 22, h * 0.78, 9, 'F');
    // traço amarelo
    doc.setDrawColor(...YEL); doc.setLineWidth(3.2); doc.setLineCap && doc.setLineCap('round');
    doc.moveTo(W * 0.36, h + 4); doc.curveTo(W * 0.5, h - 26, W * 0.66, h + 14, W * 0.84, h - 14); doc.stroke();
    const L = root.CBB_LOGOS;
    const lh = h * 0.56;
    if (L) doc.addImage(L.w, 'PNG', 28, (h - 14 - lh) / 2 + 2, lh * 600 / 237, lh);
    doc.setTextColor(255, 255, 255);
    doc.setFont(ff, 'bold'); doc.setFontSize(h > 80 ? 22 : 19);
    doc.text(title, W - 30, h * 0.4, { align: 'right' });
    if (sub) { doc.setFont(ff, 'medium'); doc.setFontSize(10.5); doc.text(sub, W - 30, h * 0.4 + 17, { align: 'right' }); }
  }

  function footer(doc, ff) {
    const n = doc.getNumberOfPages();
    for (let i = 1; i <= n; i++) {
      doc.setPage(i);
      const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
      doc.setFont(ff, 'normal'); doc.setFontSize(7.5); doc.setTextColor(...GREY);
      doc.text('Colégio Batista Brasil · Unidade Vila Mariana · ' + (doc._cbbSeg || 'Ensino Fundamental Anos Iniciais'), 28, H - 14);
      doc.text(i + '/' + n, W - 28, H - 14, { align: 'right' });
    }
  }

  function bullets(arr, mark) { return (arr || []).filter(s => s && s.trim()).map(s => (mark || '•') + '  ' + s.trim()).join('\n'); }

  /* ---------- Roteiro de estudo semanal (paisagem) ---------- */
  function semanal(jsPDF, d) {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const ff = fonts(doc); if (d.ei) doc._cbbSeg = 'Educação Infantil';
    const W = doc.internal.pageSize.getWidth();
    band(doc, ff, d.ei ? 'PLANEJAMENTO SEMANAL' : 'ROTEIRO DE ESTUDO SEMANAL', d.ei ? 'Educação Infantil' : 'Ensino Fundamental · Anos Iniciais', 78);
    doc.setTextColor(...INK); doc.setFont(ff, 'bold'); doc.setFontSize(15);
    doc.text(d.semana, W / 2, 112, { align: 'center' });
    doc.setFontSize(12); const pw = doc.getTextWidth(d.serie) + 34;
    doc.setFillColor(...YEL); doc.roundedRect(W / 2 - pw / 2, 120, pw, 22, 11, 11, 'F');
    doc.text(d.serie, W / 2, 135, { align: 'center' });
    const head = d.ei ? [['CAMPO DE EXPERIÊNCIA / COMPONENTE', 'PROFESSOR(A)', 'PROPOSTAS E VIVÊNCIAS DA SEMANA']]
      : [['COMPONENTE CURRICULAR', 'PROFESSOR(A)', 'DESCRITIVO DAS AULAS', 'ATIVIDADE AVALIATIVA']];
    const cs = d.ei ? { 0: { cellWidth: 170, fillColor: YEL, fontStyle: 'bold', halign: 'center', textColor: [12, 52, 98] }, 1: { cellWidth: 130, halign: 'center' }, 2: { cellWidth: 'auto' } }
      : { 0: { cellWidth: 128, fillColor: YEL, fontStyle: 'bold', halign: 'center', textColor: [12, 52, 98] }, 1: { cellWidth: 118, halign: 'center' }, 2: { cellWidth: 'auto' }, 3: { cellWidth: 190, fontStyle: 'italic', fontSize: 8.5 } };
    doc.autoTable({
      startY: 154, margin: { left: 28, right: 28, bottom: 30 },
      head, body: d.rows.map(r => d.ei ? [r.comp, r.profs.join('\n'), r.desc || '—'] : [r.comp, r.profs.join('\n'), r.desc || '—', r.aval]),
      theme: 'grid',
      styles: { font: ff, fontSize: 9, textColor: INK, cellPadding: { top: 6, bottom: 6, left: 7, right: 7 }, lineColor: [205, 218, 232], lineWidth: 0.6, valign: 'middle' },
      headStyles: { fillColor: BLUE, textColor: 255, fontStyle: 'bold', fontSize: 8.5, halign: 'center' },
      columnStyles: cs,
      didParseCell(c) {
        if (!d.ei && c.section === 'body' && c.column.index === 3 && !/não acontecerá/i.test(c.cell.raw) && /prova|diagnóstica|avaliação acontecerá|acontecerá atividade avaliativa/i.test(c.cell.raw)) {
          c.cell.styles.textColor = [180, 30, 40]; c.cell.styles.fontStyle = 'bold';
        }
      }
    });
    let y = doc.lastAutoTable.finalY + 18;
    const H = doc.internal.pageSize.getHeight();
    if (y > H - 60) { doc.addPage(); y = 50; }
    doc.setFont(ff, 'italic'); doc.setFontSize(8.5); doc.setTextColor(...GREY);
    doc.text(doc.splitTextToSize(VERSE, W - 160), W / 2, y, { align: 'center' });
    footer(doc, ff);
    return doc;
  }

  /* ---------- Roteiro de estudos para a prova (retrato) ---------- */
  function roteiroPage(doc, ff, d) {
    const W = doc.internal.pageSize.getWidth();
    band(doc, ff, 'ROTEIRO DE ESTUDOS', d.titulo, 92);
    // caixas de informação
    const info = [['ETAPA', d.etapa], ['SÉRIE', d.serie], ['TURMA', d.turma], ['ENSINO', d.ensino], ['PROFESSOR(A)', d.prof]];
    const ws = [62, 62, 62, 62, 0]; const gap = 7, x0 = 28, tot = W - 56;
    ws[4] = tot - (62 * 4) - gap * 4;
    let x = x0; const y0 = 110;
    info.forEach(([k, v], i) => {
      doc.setFillColor(...SOFT); doc.roundedRect(x, y0, ws[i], 40, 9, 9, 'F');
      doc.setFont(ff, 'bold'); doc.setFontSize(7); doc.setTextColor(...BLUE); doc.text(k, x + ws[i] / 2, y0 + 14, { align: 'center' });
      doc.setFont(ff, 'medium'); doc.setFontSize(9.5); doc.setTextColor(...INK);
      doc.text(doc.splitTextToSize(String(v || '—'), ws[i] - 10)[0], x + ws[i] / 2, y0 + 29, { align: 'center' });
      x += ws[i] + gap;
    });
    doc.setFillColor(...YEL); doc.roundedRect(W / 2 - 120, y0 + 52, 240, 28, 14, 14, 'F');
    doc.setFont(ff, 'bold'); doc.setFontSize(12.5); doc.setTextColor(12, 52, 98);
    doc.text('DATA DA PROVA:  ' + d.data, W / 2, y0 + 71, { align: 'center' });
    const secs = [
      ['CONTEÚDO', bullets(d.conteudo)],
      ['ONDE ESTUDAR', bullets(d.onde)],
      ['COMO ESTUDAR', bullets(d.como, '✔').replace(/✔/g, '•')],
      ['QUESTÕES NORTEADORAS\n(descritores)', bullets(d.questoes)]
    ].filter(s => s[1]);
    doc.autoTable({
      startY: y0 + 94, margin: { left: 28, right: 28, bottom: 34, top: 40 },
      body: secs, theme: 'plain',
      styles: { font: ff, fontSize: 9.5, textColor: INK, cellPadding: { top: 9, bottom: 9, left: 11, right: 11 }, valign: 'middle', lineColor: 255, lineWidth: { bottom: 5 } },
      columnStyles: {
        0: { cellWidth: 104, fillColor: BLUE, textColor: 255, fontStyle: 'bold', fontSize: 8.5, halign: 'center' },
        1: { fillColor: [246, 249, 253] }
      }
    });
    let y = doc.lastAutoTable.finalY + 14;
    const H = doc.internal.pageSize.getHeight();
    if (y > H - 92) { doc.addPage(); y = 50; }
    doc.setFont(ff, 'bold'); doc.setFontSize(13); doc.setTextColor(...BLUE);
    doc.text('BONS ESTUDOS!', W / 2, y + 6, { align: 'center' });
    const lines = doc.splitTextToSize(VERSE, W - 150);
    doc.setLineDashPattern([3, 3], 0); doc.setDrawColor(...BLUE); doc.setLineWidth(0.8);
    doc.roundedRect(60, y + 16, W - 120, 16 + lines.length * 11, 10, 10, 'S');
    doc.setLineDashPattern([], 0);
    doc.setFont(ff, 'italic'); doc.setFontSize(8.8); doc.setTextColor(...INK);
    doc.text(lines, W / 2, y + 30, { align: 'center' });
  }
  function roteiros(jsPDF, list) {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    const ff = fonts(doc);
    list.forEach((d, i) => { if (i) doc.addPage(); roteiroPage(doc, ff, d); });
    footer(doc, ff);
    return doc;
  }

  /* ---------- Cronograma de provas (retrato, no modelo do Batista Informa) ---------- */
  function cronograma(jsPDF, list) {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    const ff = fonts(doc);
    [].concat(list).forEach((d, i) => { if (i) doc.addPage(); cronoPage(doc, ff, d); });
    footer(doc, ff);
    return doc;
  }
  function cronoPage(doc, ff, d) {
    const W = doc.internal.pageSize.getWidth();
    band(doc, ff, 'CRONOGRAMA DE PROVAS', d.sub, 92);
    doc.setTextColor(...INK); doc.setFont(ff, 'bold'); doc.setFontSize(12);
    doc.text(d.titulo, W / 2, 124, { align: 'center' });
    if (d.periodo) { doc.setFont(ff, 'normal'); doc.setFontSize(9); doc.setTextColor(...GREY); doc.text(d.periodo, W / 2, 139, { align: 'center' }); }
    const body = [];
    d.blocos.forEach(b => {
      body.push([{ content: b.nome, colSpan: 3, styles: { fillColor: YEL, fontStyle: 'bold', halign: 'center', textColor: [12, 52, 98] } }, { content: b.col4, styles: { fillColor: YEL, fontStyle: 'bold', halign: 'center', textColor: [12, 52, 98] } }]);
      b.itens.forEach(p => body.push([p.data, p.nome, p.pontos, p.extra || '—']));
    });
    doc.autoTable({
      startY: 152, margin: { left: 40, right: 40, bottom: 34 },
      head: [['DATA / APLICAÇÃO', 'AVALIAÇÃO', 'PONTUAÇÃO', '']],
      body, theme: 'grid',
      styles: { font: ff, fontSize: 9.5, textColor: INK, cellPadding: 6, lineColor: [205, 218, 232], lineWidth: 0.6, halign: 'center', valign: 'middle' },
      headStyles: { fillColor: BLUE, textColor: 255, fontStyle: 'bold', fontSize: 8.5 },
      columnStyles: { 0: { cellWidth: 118 }, 1: { cellWidth: 'auto', fontStyle: 'medium' }, 2: { cellWidth: 82 }, 3: { cellWidth: 104 } }
    });
    let y = doc.lastAutoTable.finalY + 20;
    if (d.nota) {
      doc.setFont(ff, 'normal'); doc.setFontSize(8.8); doc.setTextColor(...INK);
      const ls = doc.splitTextToSize(d.nota, W - 100);
      doc.setFillColor(...SOFT); doc.roundedRect(40, y - 4, W - 80, ls.length * 11.5 + 18, 10, 10, 'F');
      doc.text(ls, 50, y + 10);
    }
  }

  /* ---------- Batista Informa ---------- */
  function mini(doc, ff, t) {
    const W = doc.internal.pageSize.getWidth();
    doc.setFillColor(...BLUE); doc.roundedRect(-20, -20, W + 40, 62, 24, 24, 'F');
    doc.setFillColor(...YEL); doc.circle(W - 30, 30, 7, 'F');
    const L = root.CBB_LOGOS; if (L) doc.addImage(L.w, 'PNG', 28, 8, 26 * 600 / 237, 26);
    doc.setFont(ff, 'bold'); doc.setFontSize(11); doc.setTextColor(255, 255, 255); doc.text(t, W - 48, 25, { align: 'right' });
  }
  function para(doc, ff, text, x, y, w, size, opts) {
    const H = doc.internal.pageSize.getHeight(); const lh = size * 1.45;
    doc.setFontSize(size);
    String(text || '').split(/\n+/).forEach(p => {
      const ls = doc.splitTextToSize(p.trim(), w);
      ls.forEach((l, i) => {
        if (y > H - 50) { doc.addPage(); opts.onPage && opts.onPage(); y = 76; doc.setFont(ff, opts.style || 'normal'); doc.setFontSize(size); doc.setTextColor(...INK); }
        doc.text(l, x, y, i < ls.length - 1 && opts.justify ? { align: 'justify', maxWidth: w } : {}); y += lh;
      });
      y += size * 0.5;
    });
    return y;
  }
  function caixa(doc, ff, x, y, w, titulo, texto, cor, img) {
    doc.setFont(ff, 'normal'); doc.setFontSize(8.6);
    const iw = img ? 58 : 0, ls = doc.splitTextToSize(texto, w - 24 - (iw ? iw + 10 : 0)), h = Math.max(30 + ls.length * 11.4 + 10, iw ? iw * 1.25 + 34 : 0);
    doc.setFillColor(...cor); doc.roundedRect(x, y, w, h, 14, 14, 'F');
    doc.setFont(ff, 'bold'); doc.setFontSize(10); doc.setTextColor(...BLUE); doc.text(titulo, x + 12, y + 19);
    if (img) { try { const pr = doc.getImageProperties(img), ihh = Math.min(iw * pr.height / pr.width, h - 36); doc.addImage(img, x + w - iw - 12, y + 26, ihh * pr.width / pr.height, ihh); } catch (e) {} }
    doc.setFont(ff, 'normal'); doc.setFontSize(8.6); doc.setTextColor(...INK); doc.text(ls, x + 12, y + 36);
    return h;
  }
  function projetoPage(doc, ff, d, onPage) {
    const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight(), P = d.projeto;
    band(doc, ff, 'NOSSO PROJETO', d.serie.toUpperCase() + ' · ' + d.etapa + 'ª ETAPA', 92);
    let y = 110; const x0 = 40, cw = W - 80;
    // imagem principal + título
    const iw = 250, ih = P.heroRatio ? iw / P.heroRatio : 150;
    if (P.hero) { try { doc.addImage(P.hero, 'JPEG', x0, y, iw, ih); } catch (e) {} }
    const tx = x0 + (P.hero ? iw + 16 : 0), tw = cw - (P.hero ? iw + 16 : 0);
    doc.setFont(ff, 'bold'); doc.setFontSize(14); doc.setTextColor(...BLUE);
    let ty = y + 16; doc.splitTextToSize(P.titulo || '', tw).forEach(l => { doc.text(l, tx, ty); ty += 17; });
    doc.setFont(ff, 'medium'); doc.setFontSize(8.8); doc.setTextColor(...INK); ty += 4;
    (P.destaques || []).forEach(t => { const ls = doc.splitTextToSize(t, tw - 12); doc.setFillColor(...YEL); doc.circle(tx + 3, ty - 3, 2.6, 'F'); doc.text(ls, tx + 11, ty); ty += ls.length * 11 + 5; });
    y = Math.max(y + ih, ty) + 16;
    // texto da etapa
    doc.setFont(ff, 'normal'); doc.setTextColor(...INK);
    y = para(doc, ff, P.texto, x0, y, cw, 9.4, { justify: true, onPage }) + 4;
    // caixas
    const boxes = (P.caixas || []).filter(b => b[1]);
    if (boxes.length) {
      const two = boxes.length > 1, bw = two ? (cw - 12) / 2 : cw;
      let col = 0, rowY = y, rowH = 0;
      boxes.forEach((b, i) => {
        doc.setFontSize(8.6); const est = 30 + doc.splitTextToSize(b[1], bw - 24 - (b[3] ? 68 : 0)).length * 11.4 + 10;
        if (rowY + est > H - 40) { doc.addPage(); onPage(); rowY = 76; col = 0; rowH = 0; }
        const h = caixa(doc, ff, x0 + col * (bw + 12), rowY, bw, b[0], b[1], b[2] || SOFT, b[3]);
        rowH = Math.max(rowH, h); col++;
        if (col === (two ? 2 : 1)) { col = 0; rowY += rowH + 12; rowH = 0; }
      });
    }
  }
  function informa(jsPDF, d) {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
    const ff = fonts(doc); if (d.ei) doc._cbbSeg = 'Educação Infantil';
    const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    const tag = 'Batista Informa · ' + d.serie + ' · ' + d.etapa + 'ª etapa';
    const onPage = () => mini(doc, ff, tag);
    /* capa */
    band(doc, ff, 'BATISTA INFORMA', d.serie.toUpperCase() + ' · ' + d.etapa + 'ª ETAPA · ' + d.ano, 96);
    let y = 128;
    doc.setFont(ff, 'medium'); doc.setFontSize(9.5); doc.setTextColor(...GREY);
    doc.text('Início da etapa ' + d.inicio + '  ·  Fechamento da etapa ' + d.fim, W / 2, y, { align: 'center' }); y += 28;
    if (d.msg && (d.msg.titulo || d.msg.texto)) {
      doc.setFont(ff, 'bold'); doc.setFontSize(14); doc.setTextColor(...BLUE);
      doc.splitTextToSize(d.msg.titulo || '', W - 100).forEach(l => { doc.text(l, W / 2, y, { align: 'center' }); y += 18; });
      y += 8; doc.setFont(ff, 'normal'); doc.setTextColor(...INK);
      y = para(doc, ff, d.msg.texto, 50, y, W - 100, 10, { justify: true, onPage });
      if (d.msg.autor) { doc.setFont(ff, 'italic'); doc.setFontSize(9.5); doc.setTextColor(...BLUE); if (y > H - 60) { doc.addPage(); onPage(); y = 80; } doc.text(d.msg.autor, W - 50, y + 4, { align: 'right' }); y += 24; }
    }
    if (!d.contatosFim && d.contatos && d.contatos.length) {
      const h = 26 + d.contatos.length * 13;
      if (y + h > H - 40) { doc.addPage(); onPage(); y = 80; }
      doc.setFillColor(...SOFT); doc.roundedRect(40, y, W - 80, h, 12, 12, 'F');
      doc.setFont(ff, 'bold'); doc.setFontSize(9); doc.setTextColor(...BLUE); doc.text('CONTATOS', 54, y + 16);
      doc.setFont(ff, 'normal'); doc.setTextColor(...INK); d.contatos.forEach((c, i) => doc.text(c, 54, y + 31 + i * 13));
    }
    /* projeto da etapa: página visual */
    if (d.projeto && d.projeto.texto) { doc.addPage(); projetoPage(doc, ff, d, onPage); }
    /* distribuição de pontos */
    if (d.pontos && d.pontos.cols.length) {
      doc.addPage(); band(doc, ff, 'DISTRIBUIÇÃO DE PONTOS', d.etapa + 'ª ETAPA · ' + d.ano, 92);
      doc.setFont(ff, 'bold'); doc.setFontSize(12); doc.setTextColor(...INK);
      doc.text(d.serie + ' – ' + d.seg, W / 2, 124, { align: 'center' });
      const pills = ['Total de pontos: ' + d.pontos.total, 'Média (60%): ' + d.pontos.media, 'Média Desafio (70%): ' + d.pontos.desafio];
      doc.setFontSize(9.5); let px = 40; const pw = (W - 80 - 16) / 3;
      pills.forEach((t, i) => { doc.setFillColor(...(i ? SOFT : YEL)); doc.roundedRect(px, 136, pw, 26, 13, 13, 'F'); doc.setTextColor(12, 52, 98); doc.text(t, px + pw / 2, 153, { align: 'center' }); px += pw + 8; });
      const n = Math.max(...d.pontos.cols.map(c => c.itens.length));
      const body = []; for (let i = 0; i < n; i++) body.push(d.pontos.cols.map(c => c.itens[i] ? c.itens[i].t.toUpperCase() + (c.itens[i].v ? '\n' + c.itens[i].v.toUpperCase() : '') : ''));
      doc.autoTable({
        startY: 176, margin: { left: 28, right: 28, bottom: 34 }, head: [d.pontos.cols.map(c => c.nome.toUpperCase())], body, theme: 'grid',
        styles: { font: ff, fontSize: 7, textColor: INK, cellPadding: 6, halign: 'center', valign: 'middle', lineColor: 255, lineWidth: 2.5, fillColor: [242, 247, 252] },
        headStyles: { fillColor: BLUE, textColor: 255, fontStyle: 'bold', fontSize: 7.5 },
        didParseCell(c) { if (c.section === 'body' && !c.cell.raw) c.cell.styles.fillColor = 255; }
      });
    }
    /* cronograma */
    if (d.crono && d.crono.blocos.length) { doc.addPage(); cronoPage(doc, ff, d.crono); }
    /* objetos do conhecimento */
    doc.addPage(); band(doc, ff, d.ei ? 'CONTEÚDOS E OBJETIVOS' : 'OBJETOS DO CONHECIMENTO', d.serie.toUpperCase() + ' · ' + d.etapa + 'ª ETAPA', 92);
    let sy = 112;
    if (d.diag) {
      doc.setFillColor(...YEL); doc.roundedRect(W / 2 - 150, sy, 300, 26, 13, 13, 'F');
      doc.setFont(ff, 'bold'); doc.setFontSize(10.5); doc.setTextColor(12, 52, 98);
      doc.text('AVALIAÇÃO DIAGNÓSTICA: ' + d.diag, W / 2, sy + 17, { align: 'center' }); sy += 38;
    }
    if (d.ei) {
      const bl = t => String(t || '').split('\n').map(x => x.trim()).filter(Boolean).map(x => '•  ' + x.replace(/^[•\-·*]\s*/, '')).join('\n') || '—';
      const body = []; let campos = false;
      d.objetos.rows.forEach(r => {
        if (r.campo && !campos) { campos = true; body.push([{ content: 'CAMPOS DE EXPERIÊNCIAS', colSpan: 2, styles: { fillColor: YEL, textColor: [12, 52, 98], fontStyle: 'bold', halign: 'center', fontSize: 10.5 } }]); }
        body.push([{ content: r.comp.toUpperCase(), colSpan: 2, styles: { fillColor: BLUE, textColor: 255, fontStyle: 'bold', halign: 'center', fontSize: 9.5 } }]);
        body.push(['CONTEÚDOS:\n' + bl(r.conteudos), 'OBJETIVOS:\n' + bl(r.objetivos)]);
      });
      doc.autoTable({
        startY: sy, margin: { left: 34, right: 34, bottom: 34, top: 60 }, body, theme: 'grid',
        styles: { font: ff, fontSize: 8.8, textColor: INK, cellPadding: 8, valign: 'top', lineColor: [205, 218, 232], lineWidth: 0.6 },
        columnStyles: { 0: { cellWidth: (W - 68) / 2 }, 1: { cellWidth: (W - 68) / 2 } },
        didDrawPage(dt) { if (dt.pageNumber > 1) onPage(); }
      });
      if (d.contatosFim && d.contatos.length) {
        let cy = doc.lastAutoTable.finalY + 18; const h = 26 + d.contatos.length * 13;
        if (cy + h > H - 40) { doc.addPage(); onPage(); cy = 80; }
        doc.setFillColor(...SOFT); doc.roundedRect(34, cy, W - 68, h, 12, 12, 'F');
        doc.setFont(ff, 'bold'); doc.setFontSize(9); doc.setTextColor(...BLUE); doc.text('CONTATOS', 48, cy + 16);
        doc.setFont(ff, 'normal'); doc.setTextColor(...INK); d.contatos.forEach((c, i) => doc.text(c, 48, cy + 31 + i * 13));
      }
    } else {
    const groups = []; d.objetos.rows.forEach(r => { const g = groups[groups.length - 1]; if (g && g.area === r.area) g.items.push(r); else groups.push({ area: r.area, items: [r] }); });
    const body = []; groups.forEach(g => g.items.forEach((r, i) => body.push(i ? [r.comp, r.texto || '—'] : [{ content: g.area, rowSpan: g.items.length }, r.comp, r.texto || '—'])));
    doc.autoTable({
      startY: sy, margin: { left: 28, right: 28, bottom: 34, top: 60 }, head: [d.objetos.head], body, theme: 'grid',
      styles: { font: ff, fontSize: 8.6, textColor: INK, cellPadding: 7, valign: 'middle', lineColor: [205, 218, 232], lineWidth: 0.6 },
      headStyles: { fillColor: BLUE, textColor: 255, fontStyle: 'bold', fontSize: 8, halign: 'center' },
      columnStyles: { 0: { cellWidth: 96, fontStyle: 'bold', halign: 'center', fillColor: [234, 242, 250], textColor: [12, 52, 98], fontSize: 8 }, 1: { cellWidth: 98, fontStyle: 'bold', halign: 'center', fillColor: YEL, textColor: [12, 52, 98], fontSize: 8.4 }, 2: { cellWidth: 'auto' } },
      didDrawPage(dt) { if (dt.pageNumber > 1) onPage(); }
    });
    }
    footer(doc, ff);
    return doc;
  }

  function calendario(jsPDF, meses) {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'pt', format: 'a4' });
    const ff = fonts(doc); doc._cbbSeg = 'Educação Infantil e Anos Iniciais';
    const W = doc.internal.pageSize.getWidth(), H = doc.internal.pageSize.getHeight();
    band(doc, ff, 'CALENDÁRIO DOS PROJETOS 2027', 'Pequenos Cientistas · Feira Literária', 70);
    // legenda
    let lx = 28; const ly = 92;
    [[BLUE, 'Pequenos Cientistas (Educação Infantil)'], [YEL, 'Feira Literária (1º ao 5º ano)'], [[28, 154, 108], 'Culminância em setembro']].forEach(([c, t]) => {
      doc.setFillColor(...c); doc.circle(lx + 4, ly - 3, 4, 'F'); doc.setFont(ff, 'medium'); doc.setFontSize(8); doc.setTextColor(...INK); doc.text(t, lx + 12, ly); lx += doc.getTextWidth(t) + 30; });
    const gap = 6, cw = (W - 56 - gap * (meses.length - 1)) / meses.length, top = 104, bottom = H - 26;
    meses.forEach((m, i) => {
      const x = 28 + i * (cw + gap);
      doc.setFillColor(...SOFT); doc.roundedRect(x, top, cw, bottom - top, 10, 10, 'F');
      doc.setFillColor(...BLUE); doc.roundedRect(x, top, cw, 22, 10, 10, 'F'); doc.rect(x, top + 12, cw, 10, 'F');
      doc.setFont(ff, 'bold'); doc.setFontSize(10); doc.setTextColor(255, 255, 255); doc.text(m.nome.toUpperCase(), x + cw / 2, top + 15, { align: 'center' });
      let y = top + 32;
      if (!m.semanas.length) { doc.setFont(ff, 'medium'); doc.setFontSize(9); doc.setTextColor(...GREY); doc.text(doc.splitTextToSize('Férias · 24/06 a 23/07. Missão de férias: Diário de Bordo em família.', cw - 14), x + 7, y + 10); return; }
      if (m.sa) { doc.setFont(ff, 'italic'); doc.setFontSize(7); doc.setTextColor(...GREY); const sl = doc.splitTextToSize(m.sa, cw - 12); doc.text(sl, x + 6, y); y += sl.length * 8.5 + 5; }
      
      m.semanas.forEach(w => {
        doc.setFont(ff, 'bold'); doc.setFontSize(8.2); doc.setTextColor(...BLUE);
        doc.text('S' + w.n + ' · ' + w.ini.slice(8, 10) + '/' + w.ini.slice(5, 7) + ' a ' + w.fim, x + 6, y); y += 9;
        doc.setFillColor(...BLUE); doc.circle(x + 9, y - 2.4, 2.4, 'F');
        doc.setFont(ff, 'normal'); doc.setFontSize(7.9); doc.setTextColor(...INK);
        const a = doc.splitTextToSize(w.pc, cw - 22).slice(0, 3); doc.text(a, x + 15, y); y += a.length * 9.3 + 1.5;
        doc.setFillColor(...YEL); doc.circle(x + 9, y - 2.4, 2.4, 'F');
        const b = doc.splitTextToSize(w.fl, cw - 22).slice(0, 2); doc.text(b, x + 15, y); y += b.length * 9.3 + 1.5;
        w.tags.forEach(([k, t]) => { const c = k === 'pc' ? [214, 232, 248] : k === 'fl' ? [255, 238, 176] : [205, 240, 222];
          doc.setFont(ff, 'medium'); doc.setFontSize(7); const tl = doc.splitTextToSize(t, cw - 22), tw = Math.min(Math.max(...tl.map(l => doc.getTextWidth(l))) + 10, cw - 12);
          doc.setFillColor(...c); doc.roundedRect(x + 6, y - 6.5, tw, 9 + (tl.length - 1) * 7.5, 4.5, 4.5, 'F'); doc.setTextColor(12, 52, 98);
          doc.text(tl, x + 11, y); y += 10.5 + (tl.length - 1) * 7.5; });
        y += 10;
      });
    });
    footer(doc, ff);
    return doc;
  }

  root.CBB_PDF = { semanal, roteiros, cronograma, informa, calendario };
})(typeof window !== 'undefined' ? window : globalThis);
