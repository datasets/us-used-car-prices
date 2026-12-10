"""Independent calculations from raw FRED CSV using Python Decimal, not build output."""
import csv, json
from decimal import Decimal as D
from pathlib import Path
root = Path(__file__).resolve().parents[1]
rows = list(csv.DictReader((root/'archive/fred-both.csv').open()))
by_date = {r['observation_date']: r for r in rows}
sa = [r for r in rows if r['CUSR0000SETA02']]
peak = max(sa, key=lambda r: D(r['CUSR0000SETA02']))
latest = rows[-1]
yoys = []
for row in rows:
    date = row['observation_date']
    previous = by_date.get(str(int(date[:4])-1)+date[4:])
    if row['CUUR0000SETA02'] and previous and previous['CUUR0000SETA02']:
        yoys.append((date, (D(row['CUUR0000SETA02'])/D(previous['CUUR0000SETA02'])-1)*100))
yoy_peak = max(yoys,key=lambda v:v[1])
result = {'source': 'archive/fred-both.csv', 'method': 'Python csv.DictReader and decimal.Decimal, independent of Node build', 'peak_sa_date':peak['observation_date'],'peak_sa':peak['CUSR0000SETA02'],'latest_date':latest['observation_date'],'latest_sa':latest['CUSR0000SETA02'],'latest_change_from_sa_peak_percent':str((D(latest['CUSR0000SETA02'])/D(peak['CUSR0000SETA02'])-1)*100),'peak_nsa_yoy_date':yoy_peak[0],'peak_nsa_yoy_percent':str(yoy_peak[1]),'latest_nsa_yoy_percent':str(yoys[-1][1])}
(root/'evidence').mkdir(exist_ok=True)
(root/'evidence/headline-calculations.json').write_text(json.dumps(result,indent=2)+'\n')
print(json.dumps(result,indent=2))
