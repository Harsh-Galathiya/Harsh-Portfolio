// A small, uncompressed ZIP writer. All generated files stay in the browser.
export function createIconZip(files: { name: string; bytes: Uint8Array }[]) {
  const parts: ArrayBuffer[] = [];
  const directory: Uint8Array[] = [];
  let offset = 0;
  const table = Array.from({ length: 256 }, (_, value) => {
    for (let bit = 0; bit < 8; bit++) value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    return value >>> 0;
  });
  for (const file of files) {
    const name = new TextEncoder().encode(file.name);
    let crc = 0xffffffff;
    for (const byte of file.bytes) crc = table[(crc ^ byte) & 255] ^ (crc >>> 8);
    crc = (crc ^ 0xffffffff) >>> 0;
    const local = new Uint8Array(30 + name.length);
    const header = new DataView(local.buffer);
    header.setUint32(0, 0x04034b50, true);
    header.setUint16(4, 20, true);
    header.setUint16(6, 0x0800, true);
    header.setUint16(12, 33, true); // DOS date: 1 January 1980.
    header.setUint32(14, crc, true);
    header.setUint32(18, file.bytes.length, true);
    header.setUint32(22, file.bytes.length, true);
    header.setUint16(26, name.length, true);
    local.set(name, 30);
    parts.push(local.buffer, file.bytes.slice().buffer as ArrayBuffer);
    const central = new Uint8Array(46 + name.length);
    const record = new DataView(central.buffer);
    record.setUint32(0, 0x02014b50, true);
    record.setUint16(4, 20, true);
    record.setUint16(6, 20, true);
    record.setUint16(8, 0x0800, true);
    record.setUint16(14, 33, true);
    record.setUint32(16, crc, true);
    record.setUint32(20, file.bytes.length, true);
    record.setUint32(24, file.bytes.length, true);
    record.setUint16(28, name.length, true);
    record.setUint32(42, offset, true);
    central.set(name, 46);
    directory.push(central);
    offset += local.length + file.bytes.length;
  }
  const directorySize = directory.reduce((sum, record) => sum + record.length, 0);
  parts.push(...directory.map(record => record.slice().buffer as ArrayBuffer));
  const end = new Uint8Array(22);
  const footer = new DataView(end.buffer);
  footer.setUint32(0, 0x06054b50, true);
  footer.setUint16(8, files.length, true);
  footer.setUint16(10, files.length, true);
  footer.setUint32(12, directorySize, true);
  footer.setUint32(16, offset, true);
  parts.push(end.buffer);
  return new Blob(parts, { type: "application/zip" });
}

export function iconArtworkRect(width: number, height: number, padding: number, offsetX: number, offsetY: number, fit: "contain" | "cover", size = 1024) {
  const area = size * (1 - 2 * padding / 100);
  const scale = fit === "cover" ? Math.max(area / width, area / height) : Math.min(area / width, area / height);
  const drawWidth = width * scale;
  const drawHeight = height * scale;
  return { x: (size - drawWidth) / 2 + size * offsetX / 100, y: (size - drawHeight) / 2 + size * offsetY / 100, width: drawWidth, height: drawHeight, area };
}
