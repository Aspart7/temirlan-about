/**
 * Lightweight zero-dependency ISO/IEC 18004 QR Code encoder (Version 4, 33x33, Byte mode, ECC Level L).
 * Holds up to 78 UTF-8 bytes — plenty for `https://temirlan-about.vercel.app/?lang=xx`.
 */
const QR_SIZE = 33;
const DATA_CODEWORDS = 80; // Version 4-L total data capacity
const ECC_CODEWORDS = 20;  // 1 block of (100, 80, 20)

const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);

(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    GF_EXP[i] = x;
    GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    GF_EXP[i] = GF_EXP[i - 255] ?? 0;
  }
})();

function gfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return GF_EXP[(GF_LOG[a] ?? 0) + (GF_LOG[b] ?? 0)] ?? 0;
}

function buildGeneratorPoly(degree: number): Uint8Array {
  let poly = new Uint8Array([1]);
  for (let i = 0; i < degree; i++) {
    const next = new Uint8Array(poly.length + 1);
    const factor = GF_EXP[i] ?? 1;
    for (let j = 0; j < poly.length; j++) {
      next[j] = (next[j] ?? 0) ^ (poly[j] ?? 0);
      next[j + 1] = (next[j + 1] ?? 0) ^ gfMul(poly[j] ?? 0, factor);
    }
    poly = next;
  }
  return poly;
}

function computeEcc(data: Uint8Array, eccLen: number): Uint8Array {
  const gen = buildGeneratorPoly(eccLen);
  const res = new Uint8Array(eccLen);
  for (let i = 0; i < data.length; i++) {
    const factor = (data[i] ?? 0) ^ (res[0] ?? 0);
    res.copyWithin(0, 1);
    res[eccLen - 1] = 0;
    for (let j = 0; j < eccLen; j++) {
      res[j] = (res[j] ?? 0) ^ gfMul(gen[j + 1] ?? 0, factor);
    }
  }
  return res;
}

function encodeBytesV4L(text: string): Uint8Array {
  const bytes = new TextEncoder().encode(text).slice(0, 78);
  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >>> i) & 1);
    }
  };

  // Mode indicator 0100 (Byte), 8-bit character count for V1..V9
  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  // Terminator up to 4 bits
  const maxBits = DATA_CODEWORDS * 8;
  for (let i = 0; i < 4 && bits.length < maxBits; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const padBytes = [0xec, 0x11];
  let padIdx = 0;
  while (bits.length < maxBits) {
    pushBits(padBytes[padIdx % 2] ?? 0xec, 8);
    padIdx++;
  }

  const codewords = new Uint8Array(DATA_CODEWORDS);
  for (let i = 0; i < DATA_CODEWORDS; i++) {
    let val = 0;
    for (let b = 0; b < 8; b++) {
      val = (val << 1) | (bits[i * 8 + b] ?? 0);
    }
    codewords[i] = val;
  }

  const ecc = computeEcc(codewords, ECC_CODEWORDS);
  const combined = new Uint8Array(DATA_CODEWORDS + ECC_CODEWORDS);
  combined.set(codewords, 0);
  combined.set(ecc, DATA_CODEWORDS);
  return combined;
}

export function generateQrMatrix(text: string): boolean[][] {
  const size = QR_SIZE;
  const modules: (boolean | null)[][] = Array.from({ length: size }, () =>
    Array<boolean | null>(size).fill(null)
  );
  const isReserved: boolean[][] = Array.from({ length: size }, () =>
    Array<boolean>(size).fill(false)
  );

  const setModule = (r: number, c: number, val: boolean, reserved = true) => {
    const row = modules[r];
    const resRow = isReserved[r];
    if (!row || !resRow) return;
    row[c] = val;
    if (reserved) resRow[c] = true;
  };

  const drawFinder = (tr: number, tc: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const nr = tr + r;
        const nc = tc + c;
        if (nr < 0 || nr >= size || nc < 0 || nc >= size) continue;
        const dark =
          r >= 0 &&
          r <= 6 &&
          c >= 0 &&
          c <= 6 &&
          (r === 0 || r === 6 || c === 0 || c === 6 || (r >= 2 && r <= 4 && c >= 2 && c <= 4));
        setModule(nr, nc, dark);
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  // Alignment pattern for V4 at (26, 26) (center row/col 26 -> actually Version 4 center coords [6, 26])
  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      const dark = Math.max(Math.abs(r), Math.abs(c)) !== 1;
      setModule(26 + r, 26 + c, dark);
    }
  }

  // Timing patterns & dark module
  for (let i = 8; i < size - 8; i++) {
    setModule(6, i, i % 2 === 0);
    setModule(i, 6, i % 2 === 0);
  }
  setModule(size - 8, 8, true);

  // Reserve format info cells temporarily (Mask 0 + ECC L = format bits)
  for (let i = 0; i < 9; i++) {
    if (i !== 6) {
      setModule(8, i, false);
      setModule(i, 8, false);
    }
  }
  for (let i = 0; i < 8; i++) {
    setModule(8, size - 1 - i, false);
    setModule(size - 1 - i, 8, false);
  }

  // Place data + ECC bits in standard upward/downward zig-zag using Mask 0 ((r + c) % 2 === 0)
  const payload = encodeBytesV4L(text);
  let bitIdx = 0;
  const totalBits = payload.length * 8;
  let upward = true;

  for (let col = size - 1; col >= 1; col -= 2) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = upward ? size - 1 - step : step;
      for (const c of [col, col - 1]) {
        if (isReserved[r]?.[c]) continue;
        let bit = false;
        if (bitIdx < totalBits) {
          const byte = payload[bitIdx >> 3] ?? 0;
          bit = Boolean((byte >>> (7 - (bitIdx & 7))) & 1);
          bitIdx++;
        }
        // Apply Mask 0: (r + c) % 2 === 0
        if ((r + c) % 2 === 0) bit = !bit;
        setModule(r, c, bit, false);
      }
    }
    upward = !upward;
  }

  // Standard 15-bit format string for ECC L (01) + Mask 0 (000) -> 0x77C4
  const formatBits = 0x77c4;
  for (let i = 0; i < 15; i++) {
    const bit = Boolean((formatBits >>> (14 - i)) & 1);
    if (i < 6) setModule(8, i, bit);
    else if (i === 6) setModule(8, 7, bit);
    else if (i === 7) setModule(8, 8, bit);
    else setModule(8, size - 15 + i, bit);

    if (i < 7) setModule(size - 1 - i, 8, bit);
    else if (i === 7) setModule(8, 8, bit);
    else if (i === 8) setModule(7, 8, bit);
    else setModule(14 - i, 8, bit);
  }

  return modules.map((row) => row.map((cell) => Boolean(cell)));
}
