"""Read public project data. A failed inventory stops deployment to protect existing pages."""
import json,os,urllib.request,urllib.error
from pathlib import Path
from collections import Counter
from datetime import datetime,timezone
token=os.getenv("METRICS_TOKEN") or os.getenv("GITHUB_TOKEN")
def get(path,query=None):
    headers={"User-Agent":"ChimeraGaming-Pages","Accept":"application/vnd.github+json"}
    if token: headers["Authorization"]="Bearer "+token
    req=urllib.request.Request("https://api.github.com/"+path,headers=headers,data=json.dumps({"query":query}).encode() if query else None)
    with urllib.request.urlopen(req,timeout=25) as response:return json.load(response)
def optional(*args):
    try:return get(*args)
    except (OSError,ValueError) as err:
        print("Optional request:",args[0],str(err))
        return {}
cfg=json.loads(Path("projects.json").read_text())
blocked={x.lower() for x in cfg["exclude"]}
allrepos=[]
for page in range(1,101):
    batch=get(f"users/ChimeraGaming/repos?type=owner&per_page=100&page={page}")
    allrepos.extend(r for r in batch if not r['private'])
    if len(batch)<100:break
if not allrepos:raise RuntimeError("No public inventory received")
stats=dict(stars=sum(r['stargazers_count'] for r in allrepos),repos=len(allrepos),followers=get("users/ChimeraGaming")["followers"])
langs=Counter()
rows=[]
for r in allrepos:
    n=r['name']
    if r['archived'] or r['disabled'] or n.lower() in blocked or r['fork']:continue
    path='repos/ChimeraGaming/'+n
    lang=optional(path+'/languages')
    langs.update(lang)
    license_id=(r.get('license') or {}).get('spdx_id')
    item=dict(name=n,description=r['description'],stars=r['stargazers_count'],updated=r['pushed_at'],language=r.get('language'),license='Custom License' if license_id=='NOASSERTION' else license_id,issues=r['has_issues'])
    release=optional(path+'/releases/latest')
    if release.get('html_url'):
        item.update(version=release['tag_name'],release=release['html_url'],published=release.get('published_at'),assets=[dict(name=a['name'],url=a['browser_download_url']) for a in release['assets'] if a['state']=='uploaded'])
    rows.append(item)
data=dict(stats=stats,repos=rows,languages=langs,synced=datetime.now(timezone.utc).strftime('%Y-%m-%d %H:%M UTC'))
result=optional('graphql','{user(login:"ChimeraGaming"){contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount weekday}}}}}}')
try:data['calendar']=result['data']['user']['contributionsCollection']['contributionCalendar']
except (KeyError,TypeError):print("Calendar unavailable. Check METRICS_TOKEN access.")
Path('snapshot.json').write_text(json.dumps(data))
