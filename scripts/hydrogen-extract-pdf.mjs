import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const PROJ = 'c:\\Users\\pabloruiz\\Desktop\\Projetos\\PROJETO-ADEGA';
const PDF_PATH = path.join(PROJ, 'assets', 'originals', 'catalog', 'CATALOGO_02_compresso.pdf');
const OUT_DIR = path.join(PROJ, 'assets', 'processed', 'pages');

fs.mkdirSync(OUT_DIR, { recursive: true });

function getJpegDimensions(buf) {
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) break;
    const marker = buf[i + 1];
    if (marker === 0xd8 || marker === 0xd9) {
      i += 2;
      continue;
    }
    const len = buf.readUInt16BE(i + 2);
    if (
      marker === 0xc0 || marker === 0xc1 || marker === 0xc2 || marker === 0xc3 ||
      marker === 0xc5 || marker === 0xc6 || marker === 0xc7 ||
      marker === 0xc9 || marker === 0xca || marker === 0xcb ||
      marker === 0xcd || marker === 0xce || marker === 0xcf
    ) {
      return {
        height: buf.readUInt16BE(i + 5),
        width: buf.readUInt16BE(i + 7),
      };
    }
    i += 2 + len;
  }
  return null;
}

// 1. Inspect original uploaded JPGs
console.log('=== ORIGINAL UPLOADED IMAGES ===');
const origDirs = ['brand', 'products'];
for (const dir of origDirs) {
  const fullDir = path.join(PROJ, 'assets', 'originals', dir);
  for (const file of fs.readdirSync(fullDir)) {
    const p = path.join(fullDir, file);
    const buf = fs.readFileSync(p);
    const dims = getJpegDimensions(buf);
    console.log(`${dir}/${file}: ${dims ? `${dims.width}x${dims.height}` : 'unknown'} (${buf.length} bytes)`);
  }
}

// 2. Inspect PDF objects and extract embedded images (DCTDecode / FlateDecode)
const pdfBuf = fs.readFileSync(PDF_PATH);
const pdfStr = pdfBuf.toString('latin1');

const objRegex = /(\d+)\s+(\d+)\s+obj\b([\s\S]*?)endobj/g;
let match;
let imgCount = 0;
const extracted = [];

while ((match = objRegex.exec(pdfStr)) !== null) {
  const objNum = Number(match[1]);
  const body = match[3];
  if (!/\/Subtype\s*\/Image\b/.test(body)) continue;

  const widthMatch = body.match(/\/Width\s+(\d+)/);
  const heightMatch = body.match(/\/Height\s+(\d+)/);
  const filterMatch = body.match(/\/Filter\s*(\[[^\]]+\]|\/\w+)/);
  const colorSpaceMatch = body.match(/\/ColorSpace\s*(\[[^\]]+\]|\/\w+)/);
  const bpcMatch = body.match(/\/BitsPerComponent\s+(\d+)/);

  const width = widthMatch ? Number(widthMatch[1]) : null;
  const height = heightMatch ? Number(heightMatch[1]) : null;
  const filter = filterMatch ? filterMatch[1] : 'none';
  const colorSpace = colorSpaceMatch ? colorSpaceMatch[1] : 'unknown';
  const bpc = bpcMatch ? Number(bpcMatch[1]) : null;

  const streamKeywordIdx = body.indexOf('stream');
  const endstreamIdx = body.lastIndexOf('endstream');
  if (streamKeywordIdx === -1 || endstreamIdx === -1) continue;

  let startInBody = streamKeywordIdx + 6;
  if (body[startInBody] === '\r' && body[startInBody + 1] === '\n') startInBody += 2;
  else if (body[startInBody] === '\n' || body[startInBody] === '\r') startInBody += 1;

  // Compute exact byte offset in pdfBuf
  const bodyOffsetInPdf = match.index + match[0].indexOf(body);
  const streamStart = bodyOffsetInPdf + startInBody;
  let streamEnd = bodyOffsetInPdf + endstreamIdx;
  // Trim trailing EOL before endstream
  while (streamEnd > streamStart && (pdfBuf[streamEnd - 1] === 0x0a || pdfBuf[streamEnd - 1] === 0x0d)) {
    streamEnd--;
  }

  const streamData = pdfBuf.subarray(streamStart, streamEnd);
  imgCount++;

  if (filter.includes('DCTDecode')) {
    let jpgBuf = streamData;
    if (filter.includes('FlateDecode')) {
      try {
        jpgBuf = zlib.inflateSync(streamData);
      } catch (e) {
        console.error(`Failed inflate on obj ${objNum}:`, e.message);
      }
    }
    const filename = `catalog_page_${String(imgCount).padStart(2, '0')}_obj${objNum}.jpg`;
    const outPath = path.join(OUT_DIR, filename);
    fs.writeFileSync(outPath, jpgBuf);
    const dims = getJpegDimensions(jpgBuf);
    extracted.push({ imgCount, objNum, filename, width, height, jpegDims: dims, filter, colorSpace, bpc, bytes: jpgBuf.length });
  } else {
    extracted.push({ imgCount, objNum, filename: null, width, height, filter, colorSpace, bpc, bytes: streamData.length });
  }
}

console.log('\n=== PDF EMBEDDED IMAGES ===');
console.log(JSON.stringify(extracted, null, 2));
