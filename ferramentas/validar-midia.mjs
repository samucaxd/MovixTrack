#!/usr/bin/env node
// Valida imagem, PDF ou vídeo contra um formato de ferramentas/formatos.json.
// Uso:
//   node ferramentas/validar-midia.mjs <arquivo> --formato <id> [--json] [--sem-loudness]
//   node ferramentas/validar-midia.mjs --listar
// Saída: 0 = aprovado (pode ter avisos) · 1 = erros · 2 = uso incorreto/dependência ausente
// Requer: ffprobe e ffmpeg no PATH (imagens e vídeos).

import { readFileSync, statSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { extname, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const aqui = dirname(fileURLToPath(import.meta.url));
const specs = JSON.parse(readFileSync(join(aqui, "formatos.json"), "utf8"));

const args = process.argv.slice(2);
const opc = (n) => {
  const i = args.indexOf(n);
  return i >= 0 ? args[i + 1] : undefined;
};
const flag = (n) => args.includes(n);

if (flag("--listar")) {
  console.log(`Formatos (verificado_em ${specs.verificado_em}):`);
  for (const [id, f] of Object.entries(specs.formatos)) {
    console.log(`  ${id.padEnd(30)} ${f.tipo.padEnd(7)} ${f.largura}x${f.altura}  ${f.rotulo}`);
  }
  process.exit(0);
}

const arquivo = args.find((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1] === "--formato"));
const formatoId = opc("--formato");
if (!arquivo || !formatoId) {
  console.error("Uso: node ferramentas/validar-midia.mjs <arquivo> --formato <id> [--json] [--sem-loudness]\n     node ferramentas/validar-midia.mjs --listar");
  process.exit(2);
}
const f = specs.formatos[formatoId];
if (!f) {
  console.error(`Formato desconhecido: ${formatoId}. Use --listar.`);
  process.exit(2);
}

const erros = [];
const avisos = [];
const medidas = {};

// --- Validade das especificações ---
const diasDesdeVerificacao = Math.floor((Date.now() - Date.parse(specs.verificado_em)) / 86400000);
if (diasDesdeVerificacao > 90) {
  avisos.push(`Especificações verificadas há ${diasDesdeVerificacao} dias (> 90). Confirme as specs atuais antes da exportação final.`);
}
if (f.fonte === "referencia") {
  avisos.push(`Dimensões deste formato são de referência (fonte: ${specs.fontes.referencia}).`);
}

// --- Arquivo ---
if (!existsSync(arquivo)) {
  erros.push(`Arquivo não encontrado: ${arquivo}`);
  return_();
}
const st = statSync(arquivo);
medidas.tamanho_mb = +(st.size / 1048576).toFixed(3);
if (st.size === 0) erros.push("Arquivo vazio.");
const ext = extname(arquivo).slice(1).toLowerCase();
if (!f.extensoes.includes(ext)) erros.push(`Extensão .${ext} não aceita para ${formatoId} (aceitas: ${f.extensoes.join(", ")}).`);
if (f.tamanho_max_mb == null) avisos.push("Limite de tamanho de arquivo não verificado para este formato.");
else if (medidas.tamanho_mb > f.tamanho_max_mb) erros.push(`Tamanho ${medidas.tamanho_mb} MB > máximo ${f.tamanho_max_mb} MB.`);

function ffprobe(caminho) {
  try {
    const out = execFileSync("ffprobe", ["-v", "error", "-show_streams", "-show_format", "-of", "json", caminho], { encoding: "utf8" });
    return JSON.parse(out);
  } catch (e) {
    if (e.code === "ENOENT") {
      console.error("ffprobe não encontrado no PATH. Instale o FFmpeg.");
      process.exit(2);
    }
    erros.push(`ffprobe não conseguiu ler o arquivo (corrompido?): ${String(e.stderr || e.message).trim().slice(0, 200)}`);
    return null;
  }
}

function conferirDimensoes(w, h) {
  medidas.largura = w;
  medidas.altura = h;
  if (w !== f.largura || h !== f.altura) {
    const rEsperada = f.largura / f.altura;
    const rReal = w / h;
    if (Math.abs(rEsperada - rReal) < 0.01) {
      avisos.push(`Proporção correta (${f.proporcao}) mas resolução ${w}x${h} ≠ ${f.largura}x${f.altura}.`);
    } else {
      erros.push(`Dimensões ${w}x${h} (proporção ${rReal.toFixed(3)}) ≠ esperado ${f.largura}x${f.altura} (${f.proporcao}).`);
    }
  }
}

if (erros.length === 0 && f.tipo === "imagem") {
  const p = ffprobe(arquivo);
  const v = p?.streams?.find((s) => s.codec_type === "video");
  if (p && !v) erros.push("Nenhum stream de imagem encontrado.");
  if (v) {
    conferirDimensoes(v.width, v.height);
    medidas.codec = v.codec_name;
  }
}

if (erros.length === 0 && f.tipo === "pdf") {
  const buf = readFileSync(arquivo);
  const txt = buf.toString("latin1");
  if (!txt.startsWith("%PDF-")) erros.push("Arquivo não começa com cabeçalho %PDF-.");
  if (!txt.trimEnd().endsWith("%%EOF")) avisos.push("PDF sem marcador %%EOF final (pode estar truncado).");
  const paginas = (txt.match(/\/Type\s*\/Page(?![s\w])/g) || []).length;
  medidas.paginas = paginas;
  if (paginas === 0) erros.push("Nenhuma página encontrada no PDF.");
  if (f.paginas_max == null) avisos.push("Limite de páginas não verificado para este formato.");
  else if (paginas > f.paginas_max) erros.push(`${paginas} páginas > máximo ${f.paginas_max}.`);
  const boxes = [...txt.matchAll(/\/MediaBox\s*\[\s*([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s+([\d.\-]+)\s*\]/g)];
  if (boxes.length === 0) {
    avisos.push("MediaBox não encontrada (PDF comprimido?) — proporção não verificada.");
  } else {
    const prop = new Set();
    for (const b of boxes) {
      const w = +b[3] - +b[1];
      const h = +b[4] - +b[2];
      prop.add((w / h).toFixed(3));
      medidas.pagina_pt = `${w}x${h}`;
    }
    const esperada = (f.largura / f.altura).toFixed(3);
    if (prop.size > 1) erros.push(`Páginas com proporções diferentes: ${[...prop].join(", ")}.`);
    if (![...prop].every((p) => Math.abs(+p - +esperada) < 0.01)) erros.push(`Proporção das páginas ${[...prop].join(", ")} ≠ ${f.proporcao} (${esperada}).`);
  }
}

if (erros.length === 0 && f.tipo === "video") {
  const p = ffprobe(arquivo);
  const v = p?.streams?.find((s) => s.codec_type === "video");
  const a = p?.streams?.find((s) => s.codec_type === "audio");
  if (p && !v) erros.push("Nenhum stream de vídeo.");
  if (v) {
    conferirDimensoes(v.width, v.height);
    medidas.codec_video = v.codec_name;
    medidas.pix_fmt = v.pix_fmt;
    const [n, d] = String(v.avg_frame_rate || v.r_frame_rate).split("/").map(Number);
    medidas.fps = d ? +(n / d).toFixed(3) : n;
    if (f.codec_video && !f.codec_video.includes(v.codec_name)) erros.push(`Codec de vídeo ${v.codec_name} ≠ ${f.codec_video.join("/")}.`);
    if (f.pix_fmt && !f.pix_fmt.includes(v.pix_fmt)) erros.push(`pix_fmt ${v.pix_fmt} ≠ ${f.pix_fmt.join("/")} (compatibilidade com players).`);
    if (f.fps && !f.fps.some((x) => Math.abs(x - medidas.fps) < 0.02)) erros.push(`FPS ${medidas.fps} fora de ${f.fps.join(", ")}.`);
  }
  medidas.duracao_s = p?.format?.duration ? +(+p.format.duration).toFixed(3) : null;
  if (medidas.duracao_s != null) {
    if (f.duracao_min_s == null || f.duracao_max_s == null) avisos.push("Limites de duração não verificados para este formato.");
    if (f.duracao_min_s != null && medidas.duracao_s < f.duracao_min_s) erros.push(`Duração ${medidas.duracao_s}s < mínimo ${f.duracao_min_s}s.`);
    if (f.duracao_max_s != null && medidas.duracao_s > f.duracao_max_s) erros.push(`Duração ${medidas.duracao_s}s > máximo ${f.duracao_max_s}s.`);
  }
  if (p?.format?.format_name && !/mp4|mov/.test(p.format.format_name)) erros.push(`Contêiner ${p.format.format_name} não é MP4.`);
  if (!a) {
    avisos.push("Vídeo sem trilha de áudio (ok se intencional; algumas plataformas reduzem alcance de vídeos mudos).");
  } else {
    medidas.codec_audio = a.codec_name;
    medidas.audio_hz = +a.sample_rate;
    if (f.codec_audio && !f.codec_audio.includes(a.codec_name)) erros.push(`Codec de áudio ${a.codec_name} ≠ ${f.codec_audio.join("/")}.`);
    if (!flag("--sem-loudness")) {
      try {
        const res = execFileSync("sh", ["-c", `ffmpeg -hide_banner -nostats -i "$0" -af ebur128=peak=true -f null - 2>&1 | tail -n 14`, arquivo], { encoding: "utf8" });
        const i = res.match(/I:\s+(-?[\d.]+|-inf)\s+LUFS/);
        const pk = res.match(/Peak:\s+(-?[\d.]+|-inf)\s+dBFS/);
        if (i) medidas.loudness_lufs = i[1] === "-inf" ? null : +i[1];
        if (pk) medidas.pico_dbtp = pk[1] === "-inf" ? null : +pk[1];
        const alvo = specs.audio_entrega;
        if (medidas.loudness_lufs != null && Math.abs(medidas.loudness_lufs - alvo.loudness_integrado_lufs) > alvo.tolerancia_lufs) {
          avisos.push(`Loudness ${medidas.loudness_lufs} LUFS fora do alvo ${alvo.loudness_integrado_lufs}±${alvo.tolerancia_lufs} LUFS.`);
        }
        if (medidas.pico_dbtp != null && medidas.pico_dbtp > alvo.pico_max_dbtp) erros.push(`Pico de áudio ${medidas.pico_dbtp} dBTP > ${alvo.pico_max_dbtp} dBTP (risco de clipping).`);
        if (medidas.loudness_lufs == null) avisos.push("Áudio silencioso (loudness -inf).");
      } catch {
        avisos.push("Não foi possível medir loudness.");
      }
    }
  }
  // Frames pretos no início/fim
  try {
    const res = execFileSync("sh", ["-c", `ffmpeg -hide_banner -nostats -i "$0" -vf blackdetect=d=0.25:pix_th=0.05 -an -f null - 2>&1 | grep black_start || true`, arquivo], { encoding: "utf8" });
    const trechos = [...res.matchAll(/black_start:([\d.]+)\s+black_end:([\d.]+)/g)].map((m) => [+m[1], +m[2]]);
    if (trechos.length) {
      medidas.trechos_pretos = trechos;
      if (trechos.some(([s]) => s < 0.05)) avisos.push("Vídeo começa com tela preta (≥ 0,25 s) — ruim para o hook.");
      if (medidas.duracao_s && trechos.some(([, e]) => e > medidas.duracao_s - 0.05)) avisos.push("Vídeo termina com tela preta (≥ 0,25 s).");
    }
  } catch {
    /* blackdetect opcional */
  }
}

return_();

function return_() {
  const ok = erros.length === 0;
  const resultado = { arquivo, formato: formatoId, aprovado: ok, medidas, erros, avisos, specs_verificadas_em: specs.verificado_em };
  if (flag("--json")) {
    console.log(JSON.stringify(resultado, null, 2));
  } else {
    console.log(`${ok ? "APROVADO" : "REPROVADO"} · ${arquivo} · ${formatoId} (${f.rotulo})`);
    console.log("  medidas:", JSON.stringify(medidas));
    for (const e of erros) console.log("  ERRO :", e);
    for (const a of avisos) console.log("  AVISO:", a);
  }
  process.exit(ok ? 0 : 1);
}
