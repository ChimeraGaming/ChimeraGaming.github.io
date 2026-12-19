import json, os, urllib.request
from collections import Counter
from pathlib import Path
TOKEN=os.environ.get('METRICS_TOKEN') or os.environ.get('GITHUB_TOKEN')
def request(url, data=None):
    headers={'User-Agent':'ChimeraGaming-site','Accept':'application/vnd.github+json','Content-Type':'application/json'}
    if TOKEN: headers['Authorization']='Bearer '+TOKEN
    req=urllib.request.Request(url,data=json.dumps(data).encode() if data else None,headers=headers)
    with urllib.request.urlopen(req,timeout=30) as r: return json.load(r)
repos=[]; langs=Counter(); data={}
try:
    for page in range(1,100):
        batch=request(f'https://api.github.com/users/ChimeraGaming/repos?per_page=100&page={page}'); repos.extend(batch)
        if len(batch)<100: break
    data['repos']=[{k:r.get(k) for k in ('name','archived','stargazers_count','license')} for r in repos]
    data['stats']={'stars':sum(r['stargazers_count'] for r in repos),'repos':len(repos)}
    data['stats']['followers']=request('https://api.github.com/users/ChimeraGaming')['followers']
except Exception as e: print('Repository data:',e)
try:
    for r in repos:
        if not r['archived'] and not r['fork']: langs.update(request(r['languages_url']))
    if langs: data['languages']=dict(langs)
except Exception as e: print('Language data:',e)
try:
    query='query { user(login:"ChimeraGaming") { contributionsCollection { contributionCalendar { totalContributions weeks { contributionDays { date contributionCount } } } } } }'
    result=request('https://api.github.com/graphql',{'query':query})
    data['calendar']=result['data']['user']['contributionsCollection']['contributionCalendar']
except Exception as e: print('Contribution data:',e)
Path('docs/assets/data').mkdir(parents=True,exist_ok=True)
Path('docs/assets/data/github.json').write_text(json.dumps(data,separators=(',',':')))
