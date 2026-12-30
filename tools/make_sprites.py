"""캐릭터 스프라이트 생성기.

주인공 시트(char_player.png)의 몸과 색을 바탕으로 머리 모양, 옷, 소품을 바꿔
다른 캐릭터의 시트를 만든다. 주인공 시트는 읽기만 하고 바꾸지 않는다.
사용법: python tools/make_sprites.py            (Pillow 필요)
시트 구성은 주인공과 같음: 가로 4칸(정지, 걷기1~3) x 세로 4줄(하, 상, 좌, 우)
"""
from pathlib import Path
from PIL import Image, ImageOps

SPRITES = Path(__file__).resolve().parent.parent / 'assets' / 'sprites'
W, H, X0 = 32, 48, 6   # 프레임 크기, 그림이 시작되는 x
HD_HEADS = {'friend_seongju': 'seongju_head.png', 'friend_minchae': 'minchae_head.png'}   # 머리만 고해상도로 그리는 캐릭터
TOP = 8                # 높은 모자를 위한 위쪽 여유 (쓰지 않으면 잘라 냄)

# 주인공 시트에 쓰인 색 -> 부위 글자
KEYS = dict(zip(
    '211a26 3a3340 5a4e62 1b1520 29232e f3cba6 2a2130 f0a094 b0625c 62504a 352628 24181d 2d1f23 5b433f '
    'dfa886 735346 432d27 5a4037 f4efe8 cc4a3e eab94a b8895f 625c61 9a6d4a 575055 d3ccc5 2a222a 54484a '
    '332a2b 1f171f 19121a 221b1d 542225 5f492a 4d3831 432f2a'.split(),
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJ'))
ORIGINAL = {v: tuple(int(k[i:i + 2], 16) for i in (0, 2, 4)) for k, v in KEYS.items()}


def rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def mix(a, b, t):
    return tuple(round(a[i] + (b[i] - a[i]) * t) for i in range(3))


INK = rgb('1c1420')


def ramp(color):
    """밝은 면, 바탕, 그늘, 외곽선"""
    c = rgb(color)
    return mix(c, (255, 255, 255), .16), c, mix(c, INK, .3), mix(c, INK, .74)


# ===== 머리 모양 (a 외곽선, b 머리색, c 윤기, d/e 그늘, f 얼굴, 공백은 원래 그림 유지) =====
FACE = ['   abffffffffffba   ', '   abfffgffgfffba   ', '   abfffgffgfffba   ', '    afhffiiffhfa    ', '     jffffffffj     ']
SIDE_FACE = ['    jffbbbbbbbbba   ', '    jfgffbbbbbbba   ', '    jfgfffbbbbbba   ', '    jffifffebbba    ', '     jfffodeeed     ']
BACK = ['      aaaaaaaa      ', '     abbbbbbbba     ', '    abbccbbbbbba    ', '   abbcbbbbbbbbba   '] + ['   abbbbbbbbbbbba   '] * 4 + ['    abbbbbbbbbba    ', '     deeeeeeeed     ', '      dddddddd      ']
SIDE_TOP = ['       aaaaaaa      ', '      abbbbbbba     ', '     abbbbbccbba    ', '    abbbbbbbbcbba   ', '    abbbbbbbbbbba   ']

# (첫 줄 번호, 앞, 뒤, 옆[왼쪽 보기])
STYLES = {
    'spiky': (0,
        ['     a  aa  a       ', '    abaabbaaba a    ', '    abbbbbbbbbaba   ', '   abbccbbbbbbbba   ', '   abbcbbbbbbbbea   ', '   abfbbffbbfbbba   '] + FACE,
        ['     a  aa  a       ', '    abaabbaaba a    ', '    abbbbbbbbbaba   ', '   abbccbbbbbbbba   ', '   abbcbbbbbbbbba   '] + ['   abbbbbbbbbbbba   '] * 3 + ['   abebbebbebbeba   ', '    aeaeebeeaeaa    ', '     d deed d d     '],
        ['      a  aa  a      ', '     abaabbaabaa    ', '    abbbbbbbbbbba   ', '    abbbbbbccbbbba  ', '    abbbbbbbbcbba   ', '    abfbbbbbbbbbba  '] + SIDE_FACE[:3] + ['    jffifffebbeba   ', '     jfffodeaed     ']),
    'part': (1,  # 5:5 가르마
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbabbbbbba   ', '   abcbbbffbbbbba   ', '  abbbbffffffbbbba  ', '  abbfffffffffbbba  ', '  abbfffgffgfffbba  ', '   abfffgffgfffba   ', '    afhffiiffhfa    ', '     jffffffffj     '],
        BACK,
        ['       aaaaaaa      ', '     aabbbbbbba     ', '    abbbbbbccbba    ', '   abbbbbbbbbcbba   ', '   abffbbbbbbbbba   ', '   abfffbbbbbbbba   '] + SIDE_FACE[1:]),
    'buzz': (1,  # 스포츠머리
        ['                    ', '      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbcbbbbbbbbba   ', '   abffffffffffba   ', '   aeffffffffffea   '] + ['    ffffgffgffff    ', '    offfgffgfffo    ', '     fhffiiffhf     ', '     jffffffffj     '],
        ['                    ', '      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   '] + ['   abbbbbbbbbbbba   '] * 2 + ['   aebbbbbbbbbbea   ', '    oeeeeeeeeeeo    ', '     offffffffo     ', '     jooooooooj     '],
        ['                    ', '       aaaaaaa      ', '     aabbbbbbbaa    ', '    abbbbbbbccbba   ', '    affbbbbbbbbba   ', '    jfffffbbbbbea   ', '    jfgfffofebea    ', '    jfgfffoffeea    ', '    jffifffffoa     ', '     jfffoooooj     ']),
    'bowl': (1,  # 바가지머리
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbbccbbbbbbba   ', '  abbcbbbbbbbbbbea  ', '  abbbbbbbbbbbbbba  ', '  abefffffffffffba  ', '  abefffgffgfffeba  ', '   aefffgffgfffea   ', '    afhffiiffhfa    ', '     jffffffffj     '],
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abbcbbbbbbbbbbba  '] + ['  abbbbbbbbbbbbbba  '] * 3 + ['   aeeeeeeeeeeeea   ', '    affffffffffa    ', '     jooooooooj     '],
        ['       aaaaaaa      ', '     aabbbbbbbaa    ', '    abbbbbbccbbba   ', '   abbbbbbbbbcbbba  ', '   abbbbbbbbbbbbba  ', '   aebbbbbbbbbbbba  ', '    jfgffbbbbbbba   ', '    jfgfffeeeeeea   ', '    jffifffffooa    ', '     jfffoooooj     ']),
    'messy': (0,  # 자다 일어난 머리
        ['        a   aa      ', '    aa abaaaba      ', '   abbabbbbbbbaaa   ', '    abbccbbbbbbba   ', '  aabbcbbbbbbbbbaa  ', '   abbbfbbbbbfbbba  '] + FACE,
        ['        a   aa      ', '    aa abaaaba      ', '   abbabbbbbbbaaa   ', '    abbccbbbbbbba   ', '  aabbcbbbbbbbbbaa  ', '   abbbbbbbbbbbbba  '] + ['   abbbbbbbbbbbba   '] * 3 + ['    abebbbbebbea    ', '     dedeededed     '],
        ['        aa   a      ', '      aabbaaaba aa  ', '     abbbbbbbbbabba ', '    abbbbbbccbbba   ', '   aabbbbbbbbcbbaa  ', '    abbbbbbbbbbbba  '] + SIDE_FACE[:3] + ['    jffifffebbbea   ', '     jfffodeeaed    ']),
    'slick': (1,  # 넘긴 머리
        ['      aaaaaaaa      ', '     abbcbbbbba     ', '    abbcbbcbbbbba   ', '   abbcbbcbbbbbba   ', '   abbffffffffbba   ', '   aefffffffffffa   ', '   aefffgffgfffea   ', '    offfgffgfffo    ', '     fhffiiffhf     ', '     jffffffffj     '],
        BACK[:7] + ['    eeeeeeeeeeee    ', '     offffffffo     ', '     jooooooooj     '],
        ['      aaaaaaaa      ', '    aabbbbbbbba     ', '    abbbbbcccbbba   ', '    affbbbbbbcbba   ', '    jfffbbbbbbbba   ', '    jffffebbbbbea   ', '    jfgfffeebbba    ', '    jfgfffofeeea    ', '    jffifffffoa     ', '     jfffoooooj     ']),
    'long': (1,  # 긴 생머리
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abbcbbbbbbbbbbea  ', '  abbbbfbbbbbbbbba  ', '  abbffffbbffffbba  ', '  abbfffgffgfffbba  ', '  abbfffgffgfffbba  ', '  abbfhffiiffhfbba  ', '  abbjffffffffjbba  '] + ['  abba        abba  '] * 6 + ['  aeea        aeea  ', '   aa          aa   '],
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abbcbbbbbbbbbbba  '] + ['  abbbbbbbbbbbbbba  '] * 9 + ['  abbbebbbbebbbbba  '] * 5 + ['  aebebebbebebebea  ', '   aaeaeaeaeaeaa    ', '     a a a a a      '],
        ['       aaaaaaa      ', '     aabbbbbbbaa    ', '    abbbbbbccbbba   ', '   abbbbbbbbbcbbba  ', '   abbbbbbbbbbbbba  ', '   abffbbbbbbbbbba  ', '    jfgffbbbbbbbba  ', '    jfgfffbbbbbbba  ', '    jffifffbbbbbba  ', '     jfffoebbbbbba  '] + ['          abbbbba   '] * 6 + ['          aebebea   ', '           aaaaa    ']),
    'bob': (1,  # 단발
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbbccbbbbbbba   ', '  abbbcbbbbbbbbbea  ', '  abbbbbbbbbbbbbba  ', '  abbfbbffbbfbbbba  ', '  abbfffgffgfffbba  ', '  abbfffgffgfffbba  ', '  abbfhffiiffhfbba  ', '  aebbffffffffbbea  ', '   aeea      aeea   ', '    aa        aa    '],
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abbcbbbbbbbbbbba  '] + ['  abbbbbbbbbbbbbba  '] * 5 + ['  aebbbbbbbbbbbbea  ', '   aeebeebbeebeea   ', '    aaaaaaaaaaaa    '],
        ['       aaaaaaa      ', '     aabbbbbbbaa    ', '    abbbbbbccbbba   ', '   abbbbbbbbbcbbba  ', '   abbbbbbbbbbbbba  ', '   abffbbbbbbbbbba  ', '    jfgffbbbbbbbba  ', '    jfgffbbbbbbbba  ', '    jffifebbbbbbba  ', '     jfffaebbbbbea  ', '          aeeeeea   ', '           aaaaa    ']),
    'shortbob': (1,  # 귀가 보일 듯 짧은 단발
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abbcbbbbbbbbbbea  ', '  abbbbbbfbbbbbbba  ', '  abbbbfffffbbbbba  ', '  abbfffgffgfttbba  ', '  aebfffgffgffbbea  ', '   aefhffiiffhea    ', '    ajffffffffj     '],
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abbcbbbbbbbbbbba  '] + ['  abbbbbbbbbbbbbba  '] * 3 + ['  aebbbbbbbbbbbbea  ', '   aeebeebbeebeea   ', '    aaffffffffaa    '],
        ['       aaaaaaa      ', '     aabbbbbbbaa    ', '    abbbbbbccbbba   ', '   abbbbbbbbbcbbba  ', '   abbbbbbbbbbbbba  ', '   abffbbbbbbbbbba  ', '    jfgffttbbbbbba  ', '    jfgffbbbbbbbea  ', '    jffifebbbbeea   ', '     jfffaeeeeaa    ']),
    'shoulder': (1,  # 어깨까지 오는 머리와 머리띠
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abttttttttttttba  ', '  abbbbbbbbbbbbbba  ', '  abbbfbbffbbfbbba  ', '  abbfffgffgfffbba  ', '  abbfffgffgfffbba  ', '  abbfhffiiffhfbba  ', '  abbjffffffffjbba  ', '  abbba      abbba  ', '  abbba      abbba  ', '  aebea      aebea  ', '   aaa        aaa   '],
        ['      aaaaaaaa      ', '    aabbbbbbbbaa    ', '   abbccbbbbbbbba   ', '  abttttttttttttba  '] + ['  abbbbbbbbbbbbbba  '] * 8 + ['  aebebbebbebbebea  ', '   aaaaaaaaaaaaaa   '],
        ['       aaaaaaa      ', '     aabbbbbbbaa    ', '    abbbbttccbbba   ', '   abbbbbbttcbbbba  ', '   abbbbbbbttbbbba  ', '   abffbbbbbtbbbba  ', '    jfgffbbbbbbbba  ', '    jfgffbbbbbbbba  ', '    jffifebbbbbbba  ', '     jfffabbbbbbba  ', '          abbbbba   ', '          abbbbba   ', '          aebebea   ', '           aaaaa    ']),
    'ponytail': (1,  # 묶은 머리
        ['      aaaaaaaa      ', '     abbbbbbbba     ', '    abbccbbbbbbaa   ', '   abbcbbbbbbbbeba  ', '   abbbffbbbbbbbbba ', '   abfffffffffbbaba ', '   abfffgffgfffbaba ', '   abfffgffgfffbaba ', '    afhffiiffhfa ba ', '     jffffffffj  a  '],
        BACK[:3] + ['   abbcbbttbbbbba   ', '   abbbbabbabbbba   '] + ['   abbbabbbbabbba   '] * 3 + ['    abbabbbbabba    ', '     deabbbbaed     ', '      dabbbbad      '] + ['       abbbba       '] * 3 + ['        aeea        ', '         aa         '],
        ['       aaaaaaa      ', '      abbbbbbba     ', '     abbbbbccbba    ', '    abbbbbbbbcbtaa  ', '    abbbbbbbbbbtbba ', '    jffbbbbbbbbabbba', '    jfgffbbbbbbaabba', '    jfgfffbbbbba bba', '    jffifffebbba bba', '     jfffodeeed  aa ']),
    'short': (1, None, None, None),  # 주인공과 같은 머리
}

# ===== 모자 / 머리띠 (머리 위에 겹쳐 그림: K 외곽선, M 바탕, N 그늘, L 강조색) =====
HATS = {
    'toque': (-6, *[[
        '     KKKKKKKKKK     ', '    KMMMMMMMMMMK    ', '   KMMMMMMMMMMMNK   ', '   KMMNMMMNMMMNNK   ', '   KMMNMMMNMMMNNK   ',
        '    KMNMMMNMMMNK    ', '    KMNMMMNMMMNK    ', '    KMMMMMMMMNNK    ', '    KLLLLLLLLLLK    ', '    KMMMMMMMMMNK    ']] * 3),
    'cap': (0, *[[  # 조리모
        '      KKKKKKKK      ', '    KKMMMMMMMMKK    ', '   KMMMMMMMMMMMNK   ', '   KMMMMMMMMMMNNK   ', '   KLLLLLLLLLLLLK   ']] * 3),
    'headband': (4, ['   KMMMMMLLMMMMNK   '], ['   KMMMMMMMMMMMNKK  ', '            KNKKMK  ', '             KK KK  '],
                 ['    KLMMMMMMMMMNKK  ', '               KNK  ', '                K   ']),
}

# ===== 캐릭터 =====
# accent: 머리핀, 머리띠 색 (생략하면 넥타이 색)
# hair: (모양, 색), skin: 얼굴색, top/vest/shirt/tie/bottom: 옷 색, sleeve: 소매만 다른 색(조끼 차림)
UNIFORM = dict(top='5a4037', vest='b8895f', shirt='f4efe8', tie=('cc4a3e', 'eab94a'), bottom='5a4037')
WHITE = 'ece8e4'
CHARACTERS = {
    'friend_taehun': dict(hair=('spiky', '6b4226'), vest='e3a92f', tie=('f0c050', 'f0c050')),
    'friend_chanhwan': dict(hair=('buzz', '2f2a33'), skin='e2b088', top='7d9b46', vest='7d9b46', sleeve='eee9e2'),
    'friend_boseong': dict(hair=('part', 'a8622f'), vest='f4efe8', tie=('d9702e', 'd9702e')),
    'friend_seongju': dict(hair=('bowl', '2c2f45'), glasses='5b6480', vest='a27fb8'),
    'friend_minji': dict(hair=('shortbob', '7a4630'), tie=('e8607f', 'f5a3b5'), accent='f2a33c', skirt=True),
    'friend_minseo': dict(hair=('shoulder', '2e2b3a'), tie=('3fa7b5', '8fdbe2'), accent='6fd0d8', skirt=True),
    'friend_minchae': dict(hair=('short', '25222c'), skin='fde0d2', skirt=True),
    'friend_juyong': dict(hair=('slick', '4a4450'), top='7f6fae', vest='7f6fae', sleeve='eee9e2'),
    'friend_gwangbin': dict(hair=('messy', '58402f'), top='c9793f', vest='d98d50', shirt='e8a874', tie=('f4efe8', 'd98d50'), eyes='closed'),
    'teacher_kim': dict(hair=('slick', '3d3b3f'), glasses='4b4f5c', top='3b4a63', bottom='3b4a63', vest='f1ede6', tie=('2f8f68', '2f8f68')),
    'judge_ahn': dict(hair=('part', '29262d'), top='6a6d78', bottom='6a6d78', vest='2e2e35', shirt='2e2e35', tie=('2e2e35', '2e2e35')),
    'student_a': dict(hair=('short', '4d3a2e'), vest='56688f', tie=('56688f', '56688f')),
    'student_b': dict(hair=('ponytail', '5b3b2a'), tie=('4f86c6', '9cc3ee'), skirt=True),
    'student_c': dict(hair=('bob', '7a4a30'), tie=('cc4a3e', 'eab94a'), skirt=True),
    'student_d': dict(hair=('bowl', '3b322e'), top='b8895f', sleeve='eee9e2'),
    'club_hanryuae_leader': dict(hair=('short', '2b2529'), hat=('cap', WHITE, 'c23a36'), top=WHITE, vest='c23a36', shirt=WHITE, tie=(WHITE, WHITE), bottom='4a3a3a', apron='c23a36'),
    'club_escoffier_leader': dict(hair=('part', '8a5a34'), hat=('toque', 'f5f2ee', '7f63b8'), top=WHITE, vest=WHITE, shirt='8d6fc8', tie=('8d6fc8', '6f54a6'), bottom='3c3a48', buttons='5a4a80'),
    'club_neulpum_leader': dict(hair=('bun', '26242b'), hat=('headband', 'f5f2ee', '3d6fb0'), top='34558c', vest='34558c', shirt=WHITE, tie=(WHITE, WHITE), bottom='34558c', apron='e6e4e0', skirt=False),
}
STYLES['bun'] = (-2,  # 올림머리
    ['        aaaa        ', '       abbbba       ', '       aebbea       ', '      aaeeeeaa      ', '     abbbbbbbba     ', '    abbccbbbbbba    ', '   abbcbbbbbbbbba   ', '   abbbffbbffbbba   '] + FACE,
    ['        aaaa        ', '       abbbba       ', '       aebbea       ', '      aaeeeeaa      '] + BACK[1:8] + ['    aeeeeeeeeeea    ', '     jooooooooj     '],
    ['          aaaa      ', '         abbbba     ', '         aebbea     ', '       aaaeeea      '] + SIDE_TOP[1:] + SIDE_FACE[:3] + ['    jffifffeeea     ', '     jfffoooooj     '])


class Frame:
    def __init__(self):
        self.p = {}

    def set(self, x, y, color):
        if 0 <= x < 20:
            self.p[x, y] = color

    def clear(self, x, y):
        self.p.pop((x, y), None)


def read_base(sheet, col, row):
    """주인공 프레임을 부위 글자로 읽고, 걷기 2번째 칸의 1px 들림(bob)을 되돌려 줄 번호를 맞춤"""
    grid = {}
    for y in range(H):
        for x in range(20):
            r, g, b, a = sheet.getpixel((col * W + X0 + x, row * H + y))
            if a:
                grid[x, y] = KEYS['%02x%02x%02x' % (r, g, b)]
    return grid


def build(sheet, spec, col, row):
    spec = {**UNIFORM, **spec}
    base = read_base(sheet, col, row)
    bob = 1 if col == 2 else 0   # 이 칸은 상체가 1px 올라감
    side = row == 2
    out = Frame()

    skin = rgb(spec.get('skin', 'f3cba6'))
    skin_shade, skin_line = mix(skin, rgb('b0625c'), .22), mix(skin, INK, .66)
    top, bottom, vest = ramp(spec['top']), ramp(spec['bottom']), ramp(spec['vest'])
    sleeve = ramp(spec.get('sleeve', spec['top']))
    shirt = rgb(spec['shirt'])
    tie1, tie2 = map(rgb, spec['tie'])
    hair = rgb(spec['hair'][1])
    hairs = dict(a=mix(hair, INK, .72), b=hair, c=mix(hair, (255, 255, 255), .22), d=mix(hair, INK, .8), e=mix(hair, INK, .34), t=rgb(spec['accent']) if 'accent' in spec else tie1)
    heads = dict(hairs, f=skin, g=ORIGINAL['g'], h=mix(skin, rgb('ee6f6f'), .5), i=mix(skin, rgb('8a2f35'), .65), j=skin_line, o=skin_shade)

    # 1) 몸: 부위별로 색만 바꿈
    for (x, y), k in base.items():
        line = y + bob if y < 40 else y
        is_head = line <= 10 or (line == 11 and row == 1 and k == 'd')
        if is_head:
            if spec['hair'][0] == 'short':
                out.set(x, y, heads.get(k, ORIGINAL[k]))
            continue
        legs = line >= 29
        arm = (x >= 9 if side else x <= 4 or x >= 14)
        cloth = bottom if legs else (sleeve if arm and line < 25 else top)
        color = {
            'p': cloth[0], 'r': cloth[1], 'q': cloth[2], 'k': cloth[3], 'l': cloth[3], 'm': cloth[3],
            's': shirt, 't': tie1, 'u': tie2, 'v': vest[1], 'x': vest[2], 'I': vest[3], 'J': vest[3],
            'G': mix(tie1, INK, .6), 'H': mix(tie2, INK, .6), 'w': mix(shirt, INK, .6),
            'f': skin, 'o': skin_shade, 'j': skin_line, 'n': skin_line, 'h': skin_shade,
        }.get(k, ORIGINAL[k])
        out.set(x, y, color)

    if spec.get('sleeve') and not side:   # 조끼와 소매의 경계선
        for y in range(13 - bob, 24 - bob):
            for x in (4, 14):
                if base.get((x, y)) in ('q', 'r'):
                    out.set(x, y, top[3] if x == 4 else top[2])

    if spec.get('buttons') and row == 0:
        for y in (15, 18, 21):
            for x in (8, 11):
                out.set(x, y - bob, rgb(spec['buttons']))

    if spec.get('skirt'):
        draw_skirt(out, base, spec, bottom, skin, skin_shade, skin_line, side, bob, col)
    if spec.get('apron'):
        draw_apron(out, ramp(spec['apron']), row, bob)

    # 2) 머리
    start, *views = STYLES[spec['hair'][0]]
    template = views[row]
    if template:
        for i, text in enumerate(template):
            for x, k in enumerate(text):
                if k != ' ':
                    out.set(x, start + i - bob, heads[k])
    draw_face_details(out, spec, row, bob, heads)

    # 3) 모자
    if spec.get('hat'):
        name, color, accent = spec['hat']
        light, main, dark, line = ramp(color)
        colors = dict(K=mix(rgb(color), INK, .7), M=main, N=mix(main, INK, .16), L=rgb(accent))
        hstart, *hviews = HATS[name]
        rows = hviews[row]
        if name != 'headband':   # 모자 위로 삐져나온 머리카락 지우기
            for (x, y) in list(out.p):
                if y < hstart + len(rows) - bob:
                    out.clear(x, y)
        shift = 1 if side and name != 'headband' else 0
        for i, text in enumerate(rows):
            for x, k in enumerate(text):
                if k != ' ':
                    out.set(x + shift, hstart + i - bob, colors[k])
    return out


def draw_face_details(out, spec, row, bob, heads):
    if row == 1:
        return
    front_only = row == 0
    # 머리 모양마다 눈 위치가 달라도 g 색으로 찾아 맞춤
    found = sorted({x for (x, y), c in out.p.items() if c == heads['g'] and 5 <= y + bob <= 9})
    ys = sorted({y for (x, y), c in out.p.items() if c == heads['g'] and 5 <= y + bob <= 9})
    if spec.get('eyes') == 'closed':
        for x in found:
            for y in ys:
                out.set(x, y, heads['f'])
            out.set(x, ys[-1], heads['g'])
            out.set(x - 1, ys[-1], heads['g'])
            if front_only is False:
                out.set(x - 1, ys[-1], heads['f'])
                out.set(x + 1, ys[-1], heads['g'])
    if spec.get('glasses'):
        g = rgb(spec['glasses'])
        for x in found:
            outer = -1 if x == found[0] else 1
            for y in ys:
                out.set(x + outer, y, g)
            out.set(x - outer, ys[0], g)   # 안경다리와 코받침
            out.set(x, ys[-1] + 1, g)
        if row == 2:
            for x in (8, 9):
                out.set(x, ys[0], g)


def draw_skirt(out, base, spec, cloth, skin, shade, line, side, bob, col):
    light, main, dark, edge = cloth
    # 다리: 바지 색을 살색/양말로
    for (x, y), k in base.items():
        n = y + bob if y < 40 else y
        if n < 29 or k not in 'kprqlm':
            continue
        sock = y >= 37
        inner = not side and x in (9, 10)
        if inner:
            if n >= 34:
                out.clear(x, y)
            continue
        far = side and k == 'q'
        fill = rgb('3b3540') if sock else (shade if far or k == 'q' else skin)
        if sock and far:
            fill = rgb('2d2832')
        out.set(x, y, (rgb('211a26') if sock else line) if k in 'klm' else fill)
    if not side:   # 가랑이 쪽 다리 외곽선
        for y in range(34 - bob, 42):
            for x in (9, 10):
                if (x - 1 if x == 9 else x + 1, y) in out.p and base.get((x, y)) in ('l', 'q'):
                    out.set(x, y, rgb('211a26') if y >= 37 else line)
    # 치마
    left, right = (5, 13) if side else (4, 15)
    for n in range(25, 35):
        grow = (n - 25) // 4
        x0, x1 = left - (grow if not side else min(grow, 1)), right + (grow if not side else min(grow, 1))
        if side and col in (1, 3):
            x1 += 1 if n > 29 else 0
        x0, x1 = max(x0, 2), min(x1, 17)
        for x in range(x0, x1 + 1):
            if n == 34 or x in (x0, x1):
                c = edge
            elif n == 25:
                c = dark
            else:
                c = dark if (x - x0) % 3 == 0 else (light if (x - x0) % 3 == 1 and n < 32 else main)
            if n <= 25 and (x, n - bob) in base and base[x, n - bob] in 'fojn':
                continue
            out.set(x, n - bob, c)


def draw_apron(out, cloth, row, bob):
    light, main, dark, edge = cloth
    if row == 1:   # 뒤: 끈만
        for x in range(5, 15):
            out.set(x, 24 - bob, main)
        for x, y in ((9, 25), (10, 25), (8, 26), (11, 26), (8, 27), (11, 27)):
            out.set(x, y - bob, main)
        return
    x0, x1 = (5, 8) if row == 2 else (5, 14)
    for n in range(24, 35):
        for x in range(x0, x1 + 1):
            c = edge if n == 34 or (row == 2 and x == 5) else dark if n == 24 or x == x1 else light if x == x0 + 1 else main
            out.set(x, n - bob, c)
    if row == 2:
        for x in range(9, 14):
            if (x, 24 - bob) in out.p:
                out.set(x, 24 - bob, main)


def make(sheet, spec):
    full = Image.new('RGBA', (W * 4, (H + TOP) * 4))
    used_top = False
    for row in range(3):
        for col in range(4):
            frame = build(sheet, spec, col, row)
            img = Image.new('RGBA', (W, H + TOP))
            for (x, y), c in frame.p.items():
                img.putpixel((X0 + x, y + TOP), (*c, 255))
                used_top |= y < 0
            full.paste(img, (col * W, row * (H + TOP)))
            if row == 2:   # 오른쪽은 왼쪽을 뒤집은 것 (주인공 시트와 같은 방식)
                full.paste(ImageOps.mirror(img), (col * W, 3 * (H + TOP)))
    if used_top:
        return full
    cut = Image.new('RGBA', (W * 4, H * 4))
    for row in range(4):
        cut.paste(full.crop((0, row * (H + TOP) + TOP, W * 4, (row + 1) * (H + TOP))), (0, row * H))
    return cut


HD = 8                 # 고해상도 머리를 얹는 시트의 확대 배수
HD_EXTRA = 12          # 머리카락이 올라갈 위쪽 여유 (원본 px)


def add_hd_head(sheet, heads_file):
    """몸은 도트 그대로 두고 머리만 고해상도 그림으로 바꾼 시트를 만든다.

    heads_file: 정면, 뒷면, 왼쪽 옆면이 가로로 놓인 그림 (같은 이름의 svg를 투명 배경 PNG로 저장한 것)
    """
    heads = Image.open(Path(__file__).resolve().parent / heads_file).convert('RGBA')
    width = heads.width // 3
    views = [heads.crop((i * width, 0, (i + 1) * width, heads.height)).resize((24 * HD, 24 * HD * heads.height // width), Image.LANCZOS)
             for i in range(3)]
    views.append(ImageOps.mirror(views[2]))
    necks = [(13, 19), (13, 19), (13, 18), (14, 19)]   # 방향별 목의 좌우 x
    height = H + HD_EXTRA
    out = Image.new('RGBA', (W * 4 * HD, height * 4 * HD))
    for row in range(4):
        for col in range(4):
            bob = 1 if col == 2 else 0
            body = sheet.crop((col * W, row * H, (col + 1) * W, (row + 1) * H))
            body.paste((0, 0, 0, 0), (0, 0, W, 11 - bob))   # 원래 머리를 지움
            frame = Image.new('RGBA', (W * HD, height * HD))
            left, right = necks[row]
            top = HD_EXTRA - bob
            frame.paste((*rgb('6b3d35'), 255), (left * HD - 2, (top + 7) * HD, right * HD + 2, (top + 13) * HD))
            frame.paste((*rgb('dfa886'), 255), (left * HD, (top + 7) * HD, right * HD, (top + 13) * HD))
            frame.alpha_composite(body.resize((W * HD, H * HD), Image.NEAREST), (0, HD_EXTRA * HD))
            frame.alpha_composite(views[row], (4 * HD, int((top - 10.5) * HD)))
            out.paste(frame, (col * W * HD, row * height * HD))
    return out


def main():
    for name, (_, *views) in {**STYLES, **HATS}.items():   # 한 줄은 항상 20칸
        assert all(len(t) == 20 for v in views for t in (v or [])), name
    sheet = Image.open(SPRITES / 'char_player.png').convert('RGBA')
    for name, spec in CHARACTERS.items():
        result = make(sheet, spec)
        if name in HD_HEADS:
            result = add_hd_head(result, HD_HEADS[name])
        result.save(SPRITES / f'char_{name}.png', optimize=True)
        print(f'char_{name}.png')


if __name__ == '__main__':
    main()
