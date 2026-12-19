"""Generate project pages and sidebars from the same filtered inventory."""
import json,html,re
from pathlib import Path
from mkdocs.structure.files import File
def on_config(config):
    cfg=json.loads(Path('projects.json').read_text(encoding='utf8'))
    data=json.loads(Path('snapshot.json').read_text(encoding='utf8'))
    items=[]
    for row in data['repos']:
        n=row['name']
        if n in cfg['exclude'] or row.get('archived') or row.get('private') or row.get('fork'):continue
        custom=cfg['projects'].get(n,{})
        path=custom.get('path','projects/'+n.lower())
        assert re.fullmatch(r'[a-zA-Z0-9_.-]+(/[a-zA-Z0-9_.-]+)*',path) and not set(path.split('/'))&{'.','..'}
        row.update(custom)
        row.update(path=path+'/',title=custom.get('title',n),category='guides' if path=='ez-flash' else path.split('/')[0],source='https://github.com/ChimeraGaming/'+n,icon=custom.get('icon','folder-outline'))
        items.append(row)
    items.sort(key=lambda x:(-x.get('stars',-1),x['title'].lower()))
    events=[]
    for x in items:
        if x.get('published'):events.append((x['published'],x['title']+' '+x['version'],x['release']))
        if x.get('updated'):events.append((x['updated'],x['title']+' · Source updated',x['source']+'/commits'))
    config.extra.update(items_list=items,events=sorted(events,reverse=True)[:5],synced=data.get('synced'),stats=data['stats'],groups={'guides':'Guides/Docs','apps':'Apps/Tools','extensions':'Extensions/Scripts','projects':'Other'})
    config.extra['guide_links']=[('','Guide overview'),('getting-started/','Getting started'),('firmware/','Firmware'),('models/','Models'),('models/omega-de/','Omega DE'),('models/omega/','Omega'),('models/junior/','Junior'),('saves-cheats/','Saves & cheats'),('tutorials/','Tutorials'),('troubleshooting/','Troubleshooting'),('faq/','FAQ')]
    config.extra['metrics']=json.dumps({k:data.get(k) for k in ['languages','calendar']})
    return config
def on_files(files,config):
    extra=config.extra
    paths={x['path'] for x in extra['items_list']}
    for f in list(files):
        if (f.src_uri.startswith('ez-flash/') and 'ez-flash/' not in paths) or (f.src_uri.startswith('guides/ayn-ota/') and 'guides/ayn-ota/' not in paths):files.remove(f)
    files.append(File.generated(config,'assets/data/github.json',content=extra.pop('metrics')))
    for x in extra['items_list']:
        src=x['path']+'index.md'
        if files.get_file_from_path(src):continue
        desc=html.escape(x.get('description') or '').replace('[','&#91;').replace('!','&#33;')
        content='# '+x['title']+'\n\n'+desc+'\n\n'+x.get('body','')
        files.append(File.generated(config,src,content=content))
    return files

def on_page_markdown(markdown,page,config,files):
    if page.is_homepage:
        for k,v in config.extra['stats'].items():
            markdown=markdown.replace('id="'+k+'">…','id="'+k+'">'+format(v,','))
    if page.url=='about/' or page.url=='apps/fanmake-pokemon-maps/':
        for slug in ['pixelnavigator','fanmake-pokemon-maps']:
            if not files.get_file_from_path('apps/'+slug+'/index.md'):
                markdown=re.sub(r'\[([^\]]+)\]\(\.\./(?:apps/)?'+slug+r'/index.md\)',r'\1',markdown)
    return markdown
