import json, os, urllib.request, datetime
from collections import Counter
from pathlib import Path
TOKEN=os.environ['METRICS_TOKEN']
def request(url, data=None):
    req=urllib.request.Request(url, data=json.dumps(data).encode() if data else None, headers={'Authorization':'Bearer '+TOKEN,'User-Agent':'ChimeraGaming-site','Accept':'application/vnd.github+json','Content-Type':'application/json'})
    with urllib.request.urlopen(req, timeout=60) as r: return json.load(r)
repos=[]
for page in range(1,100):
    batch=request(f'https://api.github.com/users/ChimeraGaming/repos?per_page=100&page={page}')
    repos.extend(batch)
    if len(batch)<100: break
langs=Counter()
for r in repos:
    if not r['archived'] and not r['fork']: langs.update(request(r['languages_url']))
query='query { user(login:"ChimeraGaming") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }'
r=request('https://api.github.com/graphql',{'query':query})
if r.get('errors'): raise RuntimeError(r['errors'])
calendar=r['data']['user']['contributionsCollection']['contributionCalendar']
Path('assets/data').mkdir(parents=True,exist_ok=True)
Path('assets/data/github.json').write_text(json.dumps({'languages':dict(langs),'calendar':calendar},separators=(',',':')))
