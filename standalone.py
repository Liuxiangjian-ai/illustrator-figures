"""Compile validated jobs to one self-contained, ASCII ExtendScript program."""
from __future__ import annotations

from base64 import b64encode
import json
import re
import shutil
import subprocess
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parents[1] / 'assets' / 'BuildFigures.jsx'
MAX_LINE = 240
MARKER = '/*__ILLUSTRATOR_ASSETS_V1__'


def literal(value):
    """Encode as ES3 literals. Only split at argument or Unicode character boundaries."""
    raw = json.dumps(value, ensure_ascii=True, allow_nan=False, separators=(',', ':'))
    if len(raw) <= 148:
        return raw
    if isinstance(value, str):
        return '(' + '+\n'.join(literal(value[i:i+12]) for i in range(0, len(value), 12)) + ')'
    if not isinstance(value, (tuple, list)):
        raise ValueError('Expected a string, number or array')
    lines, line = [], '['
    for i, item in enumerate(value):
        part = literal(item)
        if i:
            line += ','
        if '\n' in part or len(line) + len(part) > 152:
            lines.append(line)
            line = ''
        line += part
    return '\n'.join(lines + [line + ']'])


def parse_row(row):
    el = row.split('\t')
    if el[0] == 'p':
        el[1] = [[float(n) for n in point.split(',')] for point in el[1].split()]
        el[4:] = [float(x) for x in el[4:]]
    elif el[0] == 't':
        for i in (1, 2, 4, 6, 8):
            if i < len(el):
                el[i] = float(el[i])
    elif el[0] == 'i':
        el[2:] = [float(x) for x in el[2:]]
    return el


def style_data(spec, rows):
    """Optional labels, cap/join presets, dash arrays and global process colours."""
    if not spec:
        return [], []
    obj = json.loads(spec.read_text(encoding='utf-8-sig'))
    if not isinstance(obj, dict) or set(obj) - {'tags','swatches'}:
        raise ValueError(f'Expected tags and/or swatches in {spec.name}')
    tags, colors = obj.get('tags', []), obj.get('swatches', [])
    if not isinstance(tags, list) or (tags and len(tags) != len(rows)):
        raise ValueError(f'One tag per nonblank layer/object row in {spec.name}')
    def label(s):
        return isinstance(s, str) and not re.search(r'[\x00-\x1f]', s)
    def positive(n):
        return type(n) in (int, float) and 0 < n < float('inf')
    for index, (name, style, dash) in enumerate(tags):
        if not label(name) or style not in ('','square','curve','marker'):
            raise ValueError(f'Invalid tag {index+1} in {spec.name}')
        if not isinstance(dash, list) or len(dash)>6 or not all(map(positive, dash)):
            raise ValueError(f'Invalid dash pattern {index+1} in {spec.name}')
    used = set()
    if not isinstance(colors,list):
        raise ValueError('Expected swatches array')
    for name, color, tints in colors:
        if not label(name) or not name.strip() or not isinstance(tints, list):
            raise ValueError(f'Invalid swatch in {spec.name}')
        for rgb, percent in [[color, 100]] + tints:
            if (not re.fullmatch('[0-9A-Fa-f]{6}', rgb) or rgb.upper() in used
                    or not positive(percent) or percent > 100):
                raise ValueError(f'Invalid or duplicate swatch colour in {spec.name}')
            used.add(rgb.upper())
    return tags, colors


def models(index, drawing, groups, style, counts):
    rows = [parse_row(s) for s in drawing.read_text(encoding='utf-8-sig').splitlines()[1:] if s]
    tags, colors = style_data(style, rows)
    if groups and len(groups) != len(rows):
        raise ValueError(f'Group count mismatch for {drawing.name}')
    body = [
        'case %d:' % index,
        'return {obj:' + literal(rows) + ',',
        'groups:' + literal(groups or []) + ',',
        'tags:' + literal(tags) + ',',
        'swatches:' + literal(colors) + ',',
        'p:%d,t:%d,i:%d,layers:%d};' % tuple(counts),
    ]
    return '\n'.join(body)


def compile_jsx(target, jobs, model_specs, blobs, dpi):
    """Keep binary blocks in a trailing comment so they never become code or long literals."""
    plan, cases, resources = [], [], []
    for n, job in enumerate(jobs):
        data = job[1]
        stats = [0,0,0,0]
        if data != '-':
            spec, groups, styles, counts = model_specs[data]
            stats = [counts[k] for k in ('p','t','i','layer')]
            cases.append(models(n, spec, groups, styles, stats))
        plan.append(job + stats)
    for key, path in blobs.items():
        size = path.stat().st_size
        if size <= 0:
            raise ValueError(f'Empty resource: {key}')
        resources.append([key, 'asset_%04d%s' % (len(resources)+1,path.suffix.lower()), size])
    blocks = {
        '// @PLAN@': 'return ' + literal(plan) + ';',
        '// @MODELS@': '\n'.join(cases),
        '// @ASSETS@': 'return ' + literal(resources) + ';',
        '// @DPI@': 'dpi=' + str(dpi) + ';',
    }
    # Substitute once. A label is allowed to contain literal placeholder text.
    template = TEMPLATE.read_text(encoding='utf-8-sig')
    for key in blocks:
        if template.count(key) != 1:
            raise ValueError(f'Invalid template slot {key}')
    code = re.sub('|'.join(map(re.escape, blocks)), lambda m: blocks[m[0]], template)
    code = ''.join(c if ord(c)<128 else json.dumps(c,ensure_ascii=True)[1:-1] for c in code)
    if any(len(s)>MAX_LINE for s in code.splitlines()):
        raise ValueError('Long JSX line detected')
    partial = target.with_suffix('.jsx.part')
    with partial.open('x', encoding='ascii', newline='\n') as out:
        out.write(code.rstrip() + '\n')
        if resources:
            out.write(MARKER+'\n')
            for key, _, size in resources:
                written = 0
                with blobs[key].open('rb') as f:
                    for block in iter(lambda: f.read(90*512), b''):
                        written += len(block)
                        encoded = b64encode(block).decode('ascii')
                        out.write('\n'.join(encoded[i:i+120] for i in range(0,len(encoded),120))+'\n')
                if written != size:
                    raise ValueError(f'Resource changed during compilation: {key}')
            out.write('*/\n')
    # Syntax only. Never evaluate user input or start Illustrator during preflight.
    node = shutil.which('node')
    if node:
        with partial.open('rb') as program:
            subprocess.run([node, '--check', '-'], stdin=program, check=True)
    else:
        print('REVIEW: Node not found. JSX syntax was not checked.')
    partial.rename(target)
