function renderCalendar(activity, data) {
  if(data.calendar){const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 740 165');svg.setAttribute('role','img');svg.setAttribute('aria-label','Full-year contribution calendar');const colors=['#355047','#34774f','#46a56a','#8be6a2'];const path=(d,fill)=>{const p=document.createElementNS(ns,'path');p.setAttribute('d',d);p.setAttribute('fill',fill);return p};data.calendar.weeks.forEach((w,i)=>w.contributionDays.forEach((day,j)=>{const x=50+i*12-(day.weekday??j)*5,y=35+i*.8+(day.weekday??j)*8,h=Math.min(28,Math.sqrt(day.contributionCount)*5),g=document.createElementNS(ns,'g'),title=document.createElementNS(ns,'title');title.textContent=day.date+': '+day.contributionCount+' contributions';g.append(title,path(`M${x} ${y-h}l10 -2 5 4 -10 2z`,colors[day.contributionCount?Math.min(3,1+Math.floor(day.contributionCount/5)):0]),path(`M${x} ${y-h}l5 4v${h}l-5 -4z`,'#285b42'),path(`M${x+5} ${y-h+4}l10 -2v${h}l-10 2z`,'#397f55'));svg.append(g)}));activity.replaceChildren(svg,document.createTextNode(data.calendar.totalContributions+' contributions in the past year'));}else{activity.innerHTML='<a href="https://github.com/ChimeraGaming"><img src="/assets/images/calendar-snapshot.svg" alt="Contribution calendar from the saved GitHub profile">Saved profile snapshot · 964 contributions over 12 months</a>'}
}

(async () => {
  const activity = document.querySelector('#activity');
  const output = document.querySelector('#language-stats');
  const toggle = document.querySelector('#smali');
  if (!output || !toggle) return;

  const data = await window.chimeraGithubData || {};
  if (activity) renderCalendar(activity, data);
  const colors = {
    Java:'#b07219', Lua:'#6278df', Python:'#3572a5', JavaScript:'#f1e05a',
    Smali:'#dce4e9', Kotlin:'#a97bff', CSS:'#a46bd6', PowerShell:'#5391fe',
    HTML:'#e34c26', Ruby:'#cc342d', Shell:'#89e051', Batchfile:'#c1bbef'
  };
  const entries = Object.entries(data.languages || {})
    .filter(([,bytes]) => Number.isFinite(bytes) && bytes > 0)
    .sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  toggle.closest('label').hidden = !entries.some(([name]) => name === 'Smali');
  function render() {
    const shown = entries.filter(([name]) => toggle.checked || name !== 'Smali');
    const total = shown.reduce((sum,[,bytes]) => sum + bytes, 0);
    if (!total) {
      output.textContent = entries.length ? 'Select Show Smali to see the breakdown.' : 'Language data unavailable.';
      return;
    }
    const bar = document.createElement('div');
    const legend = document.createElement('div');
    bar.className = 'language-bar';
    bar.setAttribute('aria-hidden','true');
    legend.className = 'language-legend';
    for (const [name,bytes] of shown) {
      const pct = bytes / total * 100;
      const segment = document.createElement('span');
      const label = document.createElement('span');
      const dot = document.createElement('i');
      segment.style.width = pct + '%';
      segment.style.background = dot.style.background = colors[name] || '#89a6a0';
      segment.title = name + ' ' + (pct < 0.01 ? '<0.01' : pct.toFixed(2)) + '%';
      label.append(dot,document.createTextNode(segment.title));
      legend.append(label);
      bar.append(segment);
    }
    output.replaceChildren(bar,legend);
  }
  toggle.addEventListener('change',render);
  render();
})();
