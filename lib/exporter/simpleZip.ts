import zlib from "zlib";

const CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc = CRC32_TABLE[(crc ^ buf[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

interface ZipEntry {
  name: Buffer;
  uncompressed: Buffer;
  compressed: Buffer;
  crc: number;
}

export class SimpleZip {
  private entries: ZipEntry[] = [];

  addFile(filePath: string, content: string | Buffer): void {
    const normalized = filePath.replace(/\\/g, "/").replace(/^\/+/, "");
    const name = Buffer.from(normalized, "utf8");
    const uncompressed = Buffer.isBuffer(content)
      ? content
      : Buffer.from(content, "utf8");
    const compressed = zlib.deflateRawSync(uncompressed, { level: 6 });
    const crc = crc32(uncompressed);

    this.entries.push({ name, uncompressed, compressed, crc });
  }

  toBuffer(): Buffer {
    const localParts: Buffer[] = [];
    const centralParts: Buffer[] = [];
    let offset = 0;

    for (const entry of this.entries) {
      // Local file header (30 bytes + filename)
      const localHeader = Buffer.alloc(30);
      localHeader.writeUInt32LE(0x04034b50, 0); // signature
      localHeader.writeUInt16LE(20, 4); // version needed
      localHeader.writeUInt16LE(0x0800, 6); // UTF-8 flag
      localHeader.writeUInt16LE(8, 8); // deflate compression
      localHeader.writeUInt16LE(0, 10); // mod time
      localHeader.writeUInt16LE(0, 12); // mod date
      localHeader.writeUInt32LE(entry.crc, 14);
      localHeader.writeUInt32LE(entry.compressed.length, 18);
      localHeader.writeUInt32LE(entry.uncompressed.length, 22);
      localHeader.writeUInt16LE(entry.name.length, 26);
      localHeader.writeUInt16LE(0, 28); // extra length

      localParts.push(localHeader, entry.name, entry.compressed);

      // Central directory header (46 bytes + filename)
      const centralHeader = Buffer.alloc(46);
      centralHeader.writeUInt32LE(0x02014b50, 0); // signature
      centralHeader.writeUInt16LE(20, 4); // version made by
      centralHeader.writeUInt16LE(20, 6); // version needed
      centralHeader.writeUInt16LE(0x0800, 8); // UTF-8 flag
      centralHeader.writeUInt16LE(8, 10); // deflate
      centralHeader.writeUInt16LE(0, 12); // mod time
      centralHeader.writeUInt16LE(0, 14); // mod date
      centralHeader.writeUInt32LE(entry.crc, 16);
      centralHeader.writeUInt32LE(entry.compressed.length, 20);
      centralHeader.writeUInt32LE(entry.uncompressed.length, 24);
      centralHeader.writeUInt16LE(entry.name.length, 28);
      centralHeader.writeUInt16LE(0, 30); // extra len
      centralHeader.writeUInt16LE(0, 32); // comment len
      centralHeader.writeUInt16LE(0, 34); // disk number
      centralHeader.writeUInt16LE(0, 36); // internal attrs
      centralHeader.writeUInt32LE(0, 38); // external attrs
      centralHeader.writeUInt32LE(offset, 42); // relative offset

      centralParts.push(centralHeader, entry.name);
      offset += localHeader.length + entry.name.length + entry.compressed.length;
    }

    const centralDir = Buffer.concat(centralParts);

    // End of central directory record (22 bytes)
    const eocd = Buffer.alloc(22);
    eocd.writeUInt32LE(0x06054b50, 0);
    eocd.writeUInt16LE(0, 4);
    eocd.writeUInt16LE(0, 6);
    eocd.writeUInt16LE(this.entries.length, 8);
    eocd.writeUInt16LE(this.entries.length, 10);
    eocd.writeUInt32LE(centralDir.length, 12);
    eocd.writeUInt32LE(offset, 16);
    eocd.writeUInt16LE(0, 20);

    return Buffer.concat([...localParts, centralDir, eocd]);
  }
}
