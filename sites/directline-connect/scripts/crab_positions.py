"""Позиции directline.pro из CSV-выгрузок CRAB (проект 1682).

usage: python3 -I crab_positions.py <папка с monitoring-*-run-*.csv> <out.csv>
"""
import csv, glob, os, re, sys
from collections import defaultdict
from multiprocessing import Pool
from urllib.parse import urlparse
csv.field_size_limit(10**8)
def one(f):
    mon, run = re.search(r'monitoring-(\d+)-run-(\d+)', f).groups()
    kws, serp, best, sv, date, depth = set(), set(), {}, {}, None, 0
    with open(f, encoding='utf-8', newline='') as fh:
        for r in csv.DictReader(fh):
            k = r['keyword']; kws.add(k); date = date or r['run_date'][:10]
            sv[k] = int(r['search_volume'] or 0)
            if not r['position']: continue
            p = int(r['position']); serp.add(k); depth = max(depth, p)
            u = urlparse(r['url']); h = u.netloc.lower().removeprefix('www.')
            if h == 'directline.pro' and (k not in best or p < best[k][0]):
                best[k] = [p, u.path]
    return dict(mon=int(mon), run=int(run), date=date, depth=depth, keywords=sorted(kws), serp=sorted(serp), best=best, sv=sv)


T = {
    1648:('Google','Статьи из блога'),
    1647:('Яндекс','Статьи из блога'),
    5648:('Google','Накрутка'),
    5647:('Яндекс','Накрутка'),
    3407:('Google','Календарь событий'),
    3406:('Яндекс','Календарь событий'),
    5650:('Google','Аккаунты, биржи и другие подборки'),
    5649:('Яндекс','Аккаунты, биржи и другие подборки'),
    5645:('Google','Нейросети'),
    5631:('Google','Хостинги'),
    5629:('Google','Конструкторы сайтов'),
    5641:('Google','CRM'),
    6313:('Google','Инфостатьи'),
    6239:('Google','Каталог ИИ'),
    6622:('Google','Каталог сервисов'),
    4759:('Google','Рейтинги агентств'),
}


def main():
    with Pool(4) as p:
        runs = p.map(one, sorted(glob.glob(os.path.join(sys.argv[1], 'monitoring-*.csv'))))
    g = defaultdict(list)
    for r in runs:
        g[r['mon']].append(r)
    with open(sys.argv[2], 'w', newline='') as fh:
        w = csv.writer(fh, lineterminator='\n')
        w.writerow('engine,topic,monitoring_id,run_id,date,serp_depth,keywords_with_serp,top3,top10,top20,same_keywords,same_top3,same_top10'.split(','))
        for m, (engine, topic) in T.items():
            rows = sorted(g[m], key=lambda r: r['date'])
            if not rows:
                continue
            same = set.intersection(*[set(r['serp']) for r in rows])  # ключи, снятые во всех срезах темы
            for r in rows:
                n = lambda lim, s=None: sum(1 for k, v in r['best'].items() if v[0] <= lim and (s is None or k in s))
                w.writerow([engine, topic, m, r['run'], r['date'], r['depth'], len(r['serp']), n(3), n(10), n(20), len(same), n(3, same), n(10, same)])


if __name__ == '__main__':
    main()
