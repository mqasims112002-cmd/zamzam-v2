import pathlib, sys, unicodedata
root = pathlib.Path('.')
for path in sorted(root.rglob('*')):
    if not path.is_file() or path.suffix.lower() not in {'.ts', '.tsx'}:
        continue
    data = path.read_bytes()
    if b'\x00' in data:
        print('NULL', path)
    for i, b in enumerate(data):
        if b in {0x00, 0x01, 0x02, 0x03, 0x04, 0x05, 0x06, 0x07, 0x08, 0x0b, 0x0c, 0x0e, 0x0f, 0x10, 0x11, 0x12, 0x13, 0x14, 0x15, 0x16, 0x17, 0x18, 0x19, 0x1a, 0x1b, 0x1c, 0x1d, 0x1e, 0x1f, 0x7f}:
            print('CTRL', path, i, hex(b))
            break
    try:
        text = data.decode('utf-8')
    except UnicodeDecodeError as e:
        print('UTF8_ERR', path, e)
        continue
    for line_no, line in enumerate(text.splitlines(), 1):
        if any(ord(ch) > 127 or unicodedata.category(ch).startswith('C') for ch in line):
            print(path, line_no, repr(line))
