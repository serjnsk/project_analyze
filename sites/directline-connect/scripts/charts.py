#!/usr/bin/env python3
"""Графики обзора «Коннекта». usage: python scripts/charts.py   (нужен matplotlib)"""
import csv
from datetime import datetime
from pathlib import Path
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.dates as mdates
from matplotlib import font_manager as fm

H = Path(__file__).resolve().parent.parent
for f in ('Arial.ttf', 'Arial Bold.ttf'):
    p = Path('/System/Library/Fonts/Supplemental') / f
    if p.exists():
        fm.fontManager.addfont(p)
BLUE, ORANGE, AQUA, VIOLET, CRIT = '#257de0', '#f47230', '#00b894', '#6a4ce2', '#dc3c3d'
INK, INK2, GRID, AXIS = '#191919', '#5b5f66', '#e7e7e7', '#c2c2c2'
plt.rcParams.update({'font.family': ['Arial', 'DejaVu Sans'], 'font.size': 12, 'text.color': INK, 'axes.edgecolor': AXIS,
                     'xtick.color': INK2, 'ytick.color': INK2, 'axes.spines.top': False, 'axes.spines.right': False,
                     'svg.fonttype': 'path', 'svg.hashsalt': 'connect'})
MON = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек']
D = lambda s: datetime.strptime(s, '%Y-%m-%d')


def save(fig, name):
    fig.savefig(H / 'assets' / name, bbox_inches='tight', pad_inches=.15, metadata={'Date': None})
    plt.close(fig)


# 1. публикации по месяцам
rows = list(csv.DictReader(open(H / 'data/publications.csv')))
rows = [r for r in rows if r['month'] >= '2025-10']
v = [int(r['articles_live_on_2026_12_25']) for r in rows]
fig, ax = plt.subplots(figsize=(7.8, 3.7))
cut = [r['month'] for r in rows].index('2026-08')
bars = ax.bar(range(len(v)), v, color=[BLUE if i < cut else AXIS if i == cut else ORANGE for i in range(len(v))], width=.72)
for i, x in enumerate(v):
    ax.text(i, x + 7, str(x), ha='center', fontsize=10)
ax.set_xticks(range(len(v)))
ax.set_xticklabels([MON[int(r['month'][5:]) - 1] + (f"\n{r['month'][:4]}" if i == 0 or r['month'].endswith('-01') else '') for i, r in enumerate(rows)])
ax.set_yticks([]); ax.spines['left'].set_visible(False); ax.set_ylim(0, 540)
ax.text(1.5, 497, 'перенос из блога,\nдаты сохранены', ha='left', va='center', fontsize=11, color=INK2)
ax.text(cut, v[cut] + 48, 'обвал\n21.08', ha='center', fontsize=11, color=CRIT, fontweight='bold')
save(fig, 'publications.svg')

# 2. визиты из Google
rows = list(csv.DictReader(open(H / 'data/google_visits.csv')))
fig, ax = plt.subplots(figsize=(5.2, 2.2))
y = range(len(rows))[::-1]
v = [int(r['google_visits_per_day']) for r in rows]
ax.barh(list(y), v, color=[BLUE, CRIT, CRIT, CRIT], height=.62)
for yy, x in zip(y, v):
    ax.text(x + 20, yy, f'≈{x}'.replace('2100', '2 100') + ('' if x == 2100 else f'  (−{round((1 - x / 2100) * 100)} %)'), va='center')
ax.set_yticks(list(y)); ax.set_yticklabels([r['period'] for r in rows]); ax.set_xticks([])
ax.spines['bottom'].set_visible(False); ax.set_xlim(0, 2700); ax.tick_params(axis='y', length=0)
save(fig, 'google.svg')

# 3. темы перед обвалом
fig, ax = plt.subplots(figsize=(5.4, 1.3))
x = 0
for n, s, c in (('18+ и ИИ-девушки', 52, CRIT), ('Аккаунты', 21, ORANGE), ('Накрутка', 18, VIOLET), ('Digital', 9, AQUA)):
    ax.barh(0, s - .4, left=x, color=c, height=.6)
    ax.text(x + s / 2, 0, f'{s} %', ha='center', va='center', color='white', fontweight='bold', fontsize=14)
    ax.text(x + s / 2, -.36, n, ha='center', va='top', fontsize=9.5)
    x += s
ax.axis('off'); ax.set_xlim(0, 100); ax.set_ylim(-.65, .4)
save(fig, 'topics.svg')

# 4. позиции в Google по данным CRAB
rows = [r for r in csv.DictReader(open(H / 'data/positions_crab_1682.csv')) if r['engine'] == 'Google']
fig, ax = plt.subplots(figsize=(12, 4.6))
for topic, c, dy in (('Статьи из блога', BLUE, 0), ('Накрутка', ORANGE, 0), ('Календарь событий', AQUA, -95)):
    pts = [(D(r['date']), int(r['same_top10'])) for r in rows if r['topic'] == topic]
    ax.plot(*zip(*pts), color=c, lw=2.2, marker='o', ms=5)
    ax.text(pts[0][0], pts[0][1] + 35, f'{topic}: {pts[0][1]}', color=c, fontweight='bold', ha='left')
    before = [p for p in pts if p[0] < D('2026-08-21')][-1]
    ax.text(before[0], before[1] + 30 + dy, str(before[1]), color=c, ha='right')
ax.axvline(D('2026-08-21'), color=CRIT, lw=1.2, ls='--')
ax.text(D('2026-08-25'), 1180, 'обвал\n18–21.08.2026', color=CRIT, fontweight='bold', va='top')
ax.set_ylim(0, 1400); ax.set_yticks([0, 400, 800, 1200]); ax.grid(axis='y', color=GRID); ax.set_axisbelow(True)
ax.set_xlim(D('2025-10-01'), D('2027-01-05'))
ax.xaxis.set_major_locator(mdates.MonthLocator())
ax.xaxis.set_major_formatter(plt.FuncFormatter(lambda x, p=None: MON[mdates.num2date(x).month - 1] + (f'\n{mdates.num2date(x).year}' if mdates.num2date(x).month == 1 else '')))
save(fig, 'positions.svg')

# 5. темы и форматы: Timeweb Community рядом с Коннектом
rows = list(csv.DictReader(open(H / 'data/timeweb_groups.csv', encoding='utf-8')))
tot = {k: sum(int(r[k]) for r in rows if r['group'] == 'top') for k in ('timeweb', 'connect')}
for grp, name in (('top', 'timeweb-topics.svg'), ('fmt', 'timeweb-formats.svg')):
    rs = [r for r in rows if r['group'] == grp]
    share = lambda r, k: 100 * int(r[k]) / tot[k]
    fig, ax = plt.subplots(figsize=(9.6, .52 * len(rs) + .7))
    for i, r in enumerate(rs):
        for k, c, dy in (('timeweb', BLUE, .19), ('connect', ORANGE, -.19)):
            s = share(r, k)
            ax.barh(-i + dy, s, height=.34, color=c)
            ax.text(s + .4, -i + dy, f'{s:.0f} %' if s >= .5 or not int(r[k]) else '<1 %', va='center', fontsize=10.5)
    ax.set_yticks([-i for i in range(len(rs))]); ax.set_yticklabels([r['name'] for r in rs]); ax.tick_params(axis='y', length=0)
    ax.set_xticks([]); ax.spines['bottom'].set_visible(False); ax.set_ylim(-len(rs) + .4, .6)
    ax.legend(handles=[plt.Rectangle((0, 0), 1, 1, color=c) for c in (BLUE, ORANGE)], labels=['Timeweb Community', 'Коннект'],
              loc='lower right', frameon=False, fontsize=11.5, handlelength=1, handleheight=1)
    save(fig, name)

# 6. статьи по месяцам в одном масштабе
rows = list(csv.DictReader(open(H / 'data/timeweb_months.csv')))
x = [D(r['month'] + '-15') for r in rows]
fig, axs = plt.subplots(2, 1, figsize=(9.6, 4.6), sharex=True, sharey=True, gridspec_kw={'hspace': .28})
top = max(int(r[k]) for r in rows for k in ('timeweb', 'connect'))
for ax, k, c, n in ((axs[0], 'timeweb', BLUE, 'Timeweb Community'), (axs[1], 'connect', ORANGE, 'Коннект')):
    v = [int(r[k]) for r in rows]
    ax.bar(x, v, width=26, color=c)
    i = v.index(max(v))
    ax.text(x[i], v[i] + top * .03, f"{v[i]}", ha='center', fontsize=11, fontweight='bold')
    if k == 'connect':
        ax.text(x[-1], v[-1] + top * .03, f"{v[-1]}", ha='center', fontsize=11, fontweight='bold')
    ax.set_title(f"{n}: {sum(v):,}".replace(',', ' ') + ' статей', loc='left', fontsize=12.5, fontweight='bold')
    ax.set_ylim(0, top * 1.16); ax.set_yticks([0, 200, 400]); ax.grid(axis='y', color=GRID); ax.set_axisbelow(True); ax.spines['left'].set_visible(False); ax.tick_params(axis='y', length=0)
axs[1].xaxis.set_major_locator(mdates.YearLocator()); axs[1].xaxis.set_major_formatter(mdates.DateFormatter('%Y')); axs[1].set_xlim(D('2016-01-01'), D('2027-01-01'))
save(fig, 'timeweb-months.svg')
