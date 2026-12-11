// ============================================================================
// js/pdf-exporter.js
// Generador Nativo de Archivos PDF 1.4 en JavaScript Puro (Sin Dependencias)
// + Vista Imprimible con Diagramas SVG de Acordes para el Estudio Compositor.
// Soporta acentos españoles (WinAnsiEncoding: á, é, í, ó, ú, ñ, ¿, ¡, ©).
// ============================================================================

import { parseSongLines, extractSongChords, formatChordLabel } from './music-theory.js';
import { renderChordSVG } from './chords-db.js';
import { formatChordForNotation } from './composer-db.js';

// Codificación segura a WinAnsi (ISO-8859-1) para caracteres españoles en PDF Type1 Helvetica
function toPdfWinAnsiHex(text) {
  const clean = String(text || '')
    .replace(/[—–]/g, '-')
    .replace(/[“”]/g, '"')
    .replace(/[‘’]/g, "'")
    .replace(/•/g, '-')
    .replace(/[^\x20-\xFF]/g, '');

  let hex = '<';
  for (let i = 0; i < clean.length; i++) {
    const code = clean.charCodeAt(i) & 0xFF;
    hex += code.toString(16).toUpperCase().padStart(2, '0');
  }
  hex += '>';
  return hex;
}

function wrapText(text, maxChars = 76) {
  const words = String(text || '').split(/\s+/);
  const lines = [];
  let curr = '';
  for (const w of words) {
    if (!curr) {
      curr = w;
    } else if (curr.length + 1 + w.length <= maxChars) {
      curr += ' ' + w;
    } else {
      lines.push(curr);
      curr = w;
    }
  }
  if (curr) lines.push(curr);
  return lines.length ? lines : [''];
}

/**
 * Construye un Uint8Array con un archivo PDF 1.4 válido y listo para descargar.
 */
export function buildSongPdfBytes(song) {
  const title = (song.title || 'Canción Sin Título').trim();
  const author = (song.author || 'Compositor CuerdaViva').trim();
  const key = song.key || 'C';
  const bpm = song.bpm || 92;
  const meter = song.meter || '4/4';
  const beatName = song.beatName || 'Ritmo Personalizado';
  const notation = song.notation || 'latin';
  const createdDate = (song.updatedAt || song.createdAt || new Date().toISOString()).slice(0, 10);
  const declaredOriginal = song.declaredOriginal !== false;

  const uniqueChords = Array.from(new Set(extractSongChords(song.content || '', 0)));
  const chordListDisplay = uniqueChords.length
    ? uniqueChords.map(c => `${formatChordForNotation(c, notation)} (${c})`).join('  |  ')
    : 'Sin acordes definidos aún';

  const parsedLines = parseSongLines(song.content || '', 0);

  // Dimensiones Carta (Letter: 612 x 792 pt)
  const PAGE_W = 612;
  const PAGE_H = 792;
  const MARGIN_X = 48;
  const TOP_Y = 742;
  const BOTTOM_Y = 62;

  const pages = [];
  let cmds = [];
  let y = TOP_Y;

  const pushPage = () => {
    if (cmds.length > 0) {
      pages.push(cmds.join('\n'));
      cmds = [];
    }
    y = TOP_Y;
  };

  const ensureSpace = (neededPt) => {
    if (y - neededPt < BOTTOM_Y) {
      pushPage();
    }
  };

  const drawText = (text, x, yPos, { font = 'F1', size = 11, color = '0.12 0.16 0.23' } = {}) => {
    cmds.push(`BT ${color} rg /${font} ${size} Tf ${x.toFixed(1)} ${yPos.toFixed(1)} Td ${toPdfWinAnsiHex(text)} Tj ET`);
  };

  const drawRect = (x, yPos, w, h, fillRgb, strokeRgb = null) => {
    if (strokeRgb) {
      cmds.push(`${fillRgb} rg ${strokeRgb} RG 1 w ${x.toFixed(1)} ${yPos.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re B`);
    } else {
      cmds.push(`${fillRgb} rg ${x.toFixed(1)} ${yPos.toFixed(1)} ${w.toFixed(1)} ${h.toFixed(1)} re f`);
    }
  };

  // ==================== ENCABEZADO DE LA HOJA DE CANCIÓN ====================
  drawRect(MARGIN_X, y - 54, PAGE_W - MARGIN_X * 2, 62, '0.94 0.98 0.93', '0.35 0.80 0.01');
  drawText(title, MARGIN_X + 14, y - 18, { font: 'F2', size: 19, color: '0.09 0.15 0.22' });
  drawText(`Autor / Compositor: ${author}   |   Fecha: ${createdDate}`, MARGIN_X + 14, y - 35, { font: 'F1', size: 10, color: '0.25 0.33 0.42' });
  drawText(`Tonalidad: ${formatChordForNotation(key, notation)} (${key})   |   Compás: ${meter}   |   Tempo: ${bpm} BPM   |   Estilo: ${beatName}`, MARGIN_X + 14, y - 48, { font: 'F2', size: 9.5, color: '0.18 0.48 0.02' });
  y -= 72;

  // ==================== CAJA DE DECLARACIÓN DE AUTORÍA ====================
  if (declaredOriginal) {
    const declText = `DECLARACIÓN DE AUTORÍA ORIGINAL: Yo, ${author}, declaro que la letra, estructura y progresión armónica de la obra "${title}" son de mi autoría original. Registrada en el Estudio Compositor de CuerdaViva! el ${createdDate}. Todos los derechos reservados al autor (© ${createdDate.slice(0, 4)} ${author}).`;
    const declLines = wrapText(declText, 88);
    const boxH = 18 + declLines.length * 11;
    drawRect(MARGIN_X, y - boxH + 10, PAGE_W - MARGIN_X * 2, boxH, '0.97 0.96 1.00', '0.55 0.36 0.96');
    declLines.forEach((ln, idx) => {
      drawText(ln, MARGIN_X + 10, y - 4 - idx * 11, { font: idx === 0 ? 'F2' : 'F1', size: 8.5, color: '0.28 0.16 0.56' });
    });
    y -= (boxH + 10);
  }

  // ==================== RESUMEN DE ACORDES USADOS ====================
  const chordWrap = wrapText(`Acordes utilizados: ${chordListDisplay}`, 86);
  const chordBoxH = 14 + chordWrap.length * 12;
  drawRect(MARGIN_X, y - chordBoxH + 10, PAGE_W - MARGIN_X * 2, chordBoxH, '0.95 0.97 0.99', '0.80 0.85 0.90');
  chordWrap.forEach((ln, idx) => {
    drawText(ln, MARGIN_X + 10, y - 4 - idx * 12, { font: idx === 0 ? 'F2' : 'F1', size: 9.5, color: '0.10 0.35 0.55' });
  });
  y -= (chordBoxH + 16);

  // ==================== LETRA Y ACORDES ALINEADOS (FUENTE MONO F3/F4) ====================
  // Usando Courier (F3 normal / F4 negrita) para alineación exacta acorde-sílaba
  const CHAR_W = 6.0; // Courier 10pt = 6pt por carácter

  for (const line of parsedLines) {
    if (line.type === 'empty') {
      y -= 10;
      continue;
    }

    if (line.type === 'header') {
      ensureSpace(26);
      y -= 6;
      drawText(`[ ${line.text.toUpperCase()} ]`, MARGIN_X, y, { font: 'F2', size: 11, color: '0.11 0.45 0.72' });
      cmds.push(`0.82 0.88 0.94 RG 0.8 w ${MARGIN_X} ${(y - 3).toFixed(1)} m ${(PAGE_W - MARGIN_X).toFixed(1)} ${(y - 3).toFixed(1)} l S`);
      y -= 18;
      continue;
    }

    // Construir línea de acordes y línea de letra con alineación monoespaciada exacta
    let chordRow = '';
    let lyricRow = '';
    for (const seg of line.segments) {
      const chordLbl = seg.chord ? `[${formatChordForNotation(seg.chord, notation)}]` : '';
      const lyricTxt = seg.lyric || '';
      const targetCol = Math.max(chordRow.length, lyricRow.length);
      if (chordLbl) {
        if (chordRow.length < targetCol) chordRow += ' '.repeat(targetCol - chordRow.length);
        else if (chordRow.length > 0 && !chordRow.endsWith(' ')) chordRow += ' ';
        chordRow += chordLbl;
      }
      if (lyricRow.length < targetCol) lyricRow += ' '.repeat(targetCol - lyricRow.length);
      lyricRow += lyricTxt;
    }

    const hasChordLine = chordRow.trim().length > 0;
    const hasLyricLine = lyricRow.trim().length > 0;
    ensureSpace((hasChordLine ? 13 : 0) + (hasLyricLine ? 15 : 0) + 6);

    if (hasChordLine) {
      drawText(chordRow.slice(0, 86), MARGIN_X, y, { font: 'F4', size: 10, color: '0.82 0.19 0.19' });
      y -= 12.5;
    }
    if (hasLyricLine) {
      drawText(lyricRow.slice(0, 86), MARGIN_X, y, { font: 'F3', size: 10, color: '0.12 0.16 0.23' });
      y -= 15.5;
    }
  }

  pushPage();

  // ==================== ENSAMBLADO DE OBJETOS PDF 1.4 ====================
  // 1: Catalog, 2: Pages, 3..6: Fonts (Helvetica, Helvetica-Bold, Courier, Courier-Bold)
  // 7..: Page + Content pairs
  const objects = [];
  const addObj = (body) => {
    objects.push(body);
    return objects.length;
  };

  addObj(''); // 1: Catalog (rellenado al final)
  addObj(''); // 2: Pages (rellenado al final)
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>'); // 3: F1
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'); // 4: F2
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Courier /Encoding /WinAnsiEncoding >>'); // 5: F3
  addObj('<< /Type /Font /Subtype /Type1 /BaseFont /Courier-Bold /Encoding /WinAnsiEncoding >>'); // 6: F4

  const pageIds = [];
  pages.forEach((contentBody, idx) => {
    const footer = `BT 0.45 0.52 0.60 rg /F1 8 Tf ${MARGIN_X} 32 Td ${toPdfWinAnsiHex(`CuerdaViva! Estudio Compositor  |  "${title}" — © ${author}  |  Página ${idx + 1} de ${pages.length}`)} Tj ET`;
    const fullStream = `${contentBody}\n${footer}`;
    const contentId = addObj(`<< /Length ${fullStream.length} >>\nstream\n${fullStream}\nendstream`);
    const pageId = addObj(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE_W} ${PAGE_H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R /F4 6 0 R >> >> /Contents ${contentId} 0 R >>`);
    pageIds.push(pageId);
  });

  objects[0] = '<< /Type /Catalog /Pages 2 0 R >>';
  objects[1] = `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pageIds.length} >>`;

  // Serializar a bytes ASCII
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let i = 0; i < objects.length; i++) {
    offsets.push(pdf.length);
    pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const bytes = new Uint8Array(pdf.length);
  for (let i = 0; i < pdf.length; i++) {
    bytes[i] = pdf.charCodeAt(i) & 0xFF;
  }
  return bytes;
}

/**
 * Descarga directamente el archivo .pdf en el navegador (escritorio y móvil).
 */
export function downloadSongAsPdf(song) {
  const bytes = buildSongPdfBytes(song);
  const blob = new Blob([bytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const slug = String(song.title || 'mi_cancion')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_|_$/g, '') || 'mi_cancion';

  const a = document.createElement('a');
  a.href = url;
  a.download = `${slug}_cuerdaviva.pdf`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

/**
 * Abre una hoja imprimible con diagramas SVG de acordes (para imprimir o Guardar como PDF desde el navegador).
 */
export function openPrintableSongSheet(song) {
  const win = window.open('', '_blank');
  if (!win) return false;

  const title = (song.title || 'Canción Sin Título').trim();
  const author = (song.author || 'Compositor CuerdaViva').trim();
  const key = song.key || 'C';
  const bpm = song.bpm || 92;
  const meter = song.meter || '4/4';
  const beatName = song.beatName || 'Ritmo Personalizado';
  const notation = song.notation || 'latin';
  const createdDate = (song.updatedAt || song.createdAt || new Date().toISOString()).slice(0, 10);
  const uniqueChords = Array.from(new Set(extractSongChords(song.content || '', 0)));
  const parsedLines = parseSongLines(song.content || '', 0);

  const esc = (s) => String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  const chordsHtml = uniqueChords.map(c => `
    <div class="p-chord-box">
      <div class="p-chord-name">${esc(formatChordForNotation(c, notation))} <small>(${esc(c)})</small></div>
      ${renderChordSVG(c, 0, { width: 105, height: 122 })}
    </div>
  `).join('');

  const bodyHtml = parsedLines.map(line => {
    if (line.type === 'empty') return '<div class="p-gap"></div>';
    if (line.type === 'header') return `<h3 class="p-sec">${esc(line.text)}</h3>`;
    const segs = line.segments.map(seg => `
      <span class="p-seg">
        <span class="p-ch">${seg.chord ? esc(formatChordForNotation(seg.chord, notation)) : '&nbsp;'}</span>
        <span class="p-ly">${esc(seg.lyric || ' ')}</span>
      </span>
    `).join('');
    return `<div class="p-line">${segs}</div>`;
  }).join('');

  win.document.write(`<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <title>${esc(title)} — ${esc(author)} (CuerdaViva!)</title>
  <style>
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1E293B; margin: 28px; line-height: 1.5; }
    .p-head { border: 2px solid #58CC02; background: #F4FBE9; padding: 16px 20px; border-radius: 14px; margin-bottom: 14px; }
    .p-head h1 { margin: 0 0 6px; font-size: 24px; }
    .p-meta { font-size: 13px; color: #334155; font-weight: 700; }
    .p-decl { border: 1.5px solid #8B5CF6; background: #F5F3FF; padding: 10px 14px; border-radius: 10px; font-size: 12px; color: #4C1D95; margin-bottom: 16px; }
    .p-chords { display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 18px; }
    .p-chord-box { border: 1px solid #CBD5E1; border-radius: 10px; padding: 6px; text-align: center; background: #fff; }
    .p-chord-name { font-weight: 800; font-size: 13px; color: #0F172A; }
    .p-sec { font-size: 13px; text-transform: uppercase; color: #0284C7; border-bottom: 1px solid #CBD5E1; margin: 16px 0 8px; padding-bottom: 2px; }
    .p-line { display: flex; flex-wrap: wrap; align-items: flex-end; margin-bottom: 6px; }
    .p-seg { display: inline-flex; flex-direction: column; margin-right: 2px; }
    .p-ch { font-weight: 800; font-size: 13px; color: #DC2626; min-height: 18px; padding-right: 5px; }
    .p-ly { font-size: 15px; white-space: pre-wrap; }
    .p-gap { height: 10px; }
    .p-foot { margin-top: 24px; font-size: 11px; color: #64748B; border-top: 1px solid #E2E8F0; padding-top: 8px; }
    @media print { .no-print { display: none; } body { margin: 14px; } }
  </style>
</head>
<body>
  <div class="no-print" style="margin-bottom:14px;">
    <button id="print-btn" style="padding:10px 18px;background:#58CC02;color:#fff;border:none;border-radius:10px;font-weight:800;cursor:pointer;">🖨️ Imprimir / Guardar como PDF</button>
  </div>
  <div class="p-head">
    <h1>${esc(title)}</h1>
    <div class="p-meta">Autor: ${esc(author)} · Tonalidad: ${esc(formatChordForNotation(key, notation))} (${esc(key)}) · Compás: ${esc(meter)} · Tempo: ${bpm} BPM · Estilo: ${esc(beatName)}</div>
  </div>
  ${song.declaredOriginal !== false ? `<div class="p-decl"><strong>© Declaración de Autoría Original:</strong> Yo, ${esc(author)}, declaro que la letra, estructura y armonía de "${esc(title)}" son de mi autoría original. Registrada el ${esc(createdDate)} en CuerdaViva!</div>` : ''}
  ${uniqueChords.length ? `<div class="p-chords">${chordsHtml}</div>` : ''}
  <div>${bodyHtml}</div>
  <div class="p-foot">Generado con CuerdaViva! Estudio Compositor · © ${esc(createdDate.slice(0, 4))} ${esc(author)}</div>
</body>
</html>`);
  win.document.close();
  win.document.getElementById('print-btn')?.addEventListener('click', () => win.print());
  return true;
}
