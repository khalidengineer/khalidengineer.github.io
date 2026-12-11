#!/usr/bin/env python3
"""Losslessly embed EXIF Artist/Copyright and JPEG COM ownership metadata."""
import glob
import struct
from pathlib import Path

ARTIST = b"Mohammad Khalid (MD Khalid)\x00"
COPYRIGHT = b"Copyright (c) 2026 Mohammad Khalid (MD Khalid) - https://khalidengineer.github.io/\x00"
COM_TEXT = b"\xc2\xa9 2026 Mohammad Khalid (MD Khalid) | https://khalidengineer.github.io/ | All rights reserved."


def build_exif_app1() -> bytes:
    # TIFF header (Little Endian): II, 42, offset to IFD0 (8)
    tiff_header = b"II" + struct.pack("<HI", 42, 8)
    # 2 IFD entries: 0x013B (Artist, ASCII=2), 0x8298 (Copyright, ASCII=2)
    entry_count = struct.pack("<H", 2)
    ifd_size = 2 + 2 * 12 + 4
    artist_offset = 8 + ifd_size
    copyright_offset = artist_offset + len(ARTIST)

    entry_artist = struct.pack("<HHII", 0x013B, 2, len(ARTIST), artist_offset)
    entry_copy = struct.pack("<HHII", 0x8298, 2, len(COPYRIGHT), copyright_offset)
    next_ifd = struct.pack("<I", 0)

    payload = b"Exif\x00\x00" + tiff_header + entry_count + entry_artist + entry_copy + next_ifd + ARTIST + COPYRIGHT
    return b"\xff\xe1" + struct.pack(">H", len(payload) + 2) + payload


def build_com_segment() -> bytes:
    return b"\xff\xfe" + struct.pack(">H", len(COM_TEXT) + 2) + COM_TEXT


def strip_existing_meta(data: bytes) -> tuple[bytes, bytes]:
    if not data.startswith(b"\xff\xd8"):
        raise ValueError("Not a JPEG file")
    pos = 2
    app0_seg = b""
    rest_start = 2
    while pos + 4 <= len(data):
        if data[pos] != 0xFF:
            raise ValueError(f"Invalid JPEG marker at {pos}")
        marker = data[pos + 1]
        if marker in (0xDA, 0xD9):  # SOS or EOI
            rest_start = pos
            break
        if marker == 0x00 or (0xD0 <= marker <= 0xD7):
            pos += 2
            continue
        seg_len = struct.unpack(">H", data[pos + 2 : pos + 4])[0]
        seg_end = pos + 2 + seg_len
        if marker == 0xE0 and not app0_seg:
            app0_seg = data[pos:seg_end]
            rest_start = seg_end
            pos = seg_end
        elif marker in (0xE1, 0xFE):
            # Skip previous EXIF/COM if re-running
            rest_start = seg_end
            pos = seg_end
        else:
            rest_start = pos
            break
    return app0_seg, data[rest_start:]


def main():
    app1 = build_exif_app1()
    com = build_com_segment()
    for filepath in sorted(glob.glob("assets/images/*.jpg")):
        p = Path(filepath)
        raw = p.read_bytes()
        app0, body = strip_existing_meta(raw)
        updated = b"\xff\xd8" + app0 + app1 + com + body
        if not updated.endswith(b"\xff\xd9"):
            raise ValueError(f"Missing EOI in {filepath}")
        p.write_bytes(updated)
        print(f"Embedded metadata: {filepath} ({len(raw)} -> {len(updated)} bytes)")


if __name__ == "__main__":
    main()
