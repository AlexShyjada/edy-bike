// Teste de responsividade: sirva a raiz em :8765 (python3 -m http.server 8765) e rode `node tests/responsividade.js`.
// Procura rolagem horizontal, elementos fora da tela ou da margem, texto vazando, botões quebrando linha,
// sobreposição e alvos de toque < 44 px, em 18 larguras de 320 a 1920 px. Saída esperada: TOTAL 0.
const { chromium } = require('playwright');
const W = (process.argv[2]||'320,360,375,390,414,430,480,600,768,820,900,1024,1100,1280,1366,1440,1680,1920').split(',').map(Number);
const pages = (process.argv[3]||'index,explore-salvador,aprenda-a-pedalar,comunidade').split(',');
(async () => {
  const b = await chromium.launch();
  let total = 0;
  for (const w of W) {
    const mobile = w < 900;
    const ctx = await b.newContext({ viewport: {width:w, height: mobile?844:900}, isMobile: mobile, hasTouch: mobile });
    for (const p of pages) {
      const pg = await ctx.newPage();
      await pg.goto('http://localhost:8765/' + (p==='index'?'':p+'/'), { waitUntil: 'networkidle' });
      const issues = await pg.evaluate(() => {
        const out = []; const vw = innerWidth;
        const name = e => (e.id?'#'+e.id:'') + (e.className && typeof e.className==='string' ? '.'+e.className.trim().split(/\s+/).join('.') : '') || e.tagName.toLowerCase();
        const path = e => { const a=[]; for(let x=e;x&&x!==document.body&&a.length<3;x=x.parentElement) a.unshift(x.tagName.toLowerCase()+(x.className&&typeof x.className==='string'?'.'+x.className.trim().split(/\s+/)[0]:'')); return a.join('>'); };
        const txt = e => (e.innerText||'').trim().slice(0,40).replace(/\s+/g,' ');
        if (document.documentElement.scrollWidth > vw) out.push(`PAGE scrollWidth ${document.documentElement.scrollWidth}`);
        const clipped = e => { for (let x=e.parentElement; x; x=x.parentElement) { const s=getComputedStyle(x); if (s.overflowX!=='visible') return true; } return false; };
        for (const e of document.querySelectorAll('body *')) {
          const s = getComputedStyle(e); if (s.display==='none'||s.visibility==='hidden') continue;
          const r = e.getBoundingClientRect(); if (!r.width||!r.height) continue;
          if (e.closest('.skip-link')) continue;
          // off-viewport not inside a scroller/clipper
          if ((r.right > vw+1 || r.left < -1) && !clipped(e)) out.push(`OFFSCREEN ${path(e)} [${Math.round(r.left)},${Math.round(r.right)}] "${txt(e)}"`);
          // content overflowing own box (text overflow)
          if (s.overflowX==='visible' && e.scrollWidth > e.clientWidth + 2 && e.clientWidth>0 && !['svg','path','img','picture'].includes(e.tagName.toLowerCase())) {
            // only report if a text child overflows
            if ([...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())) out.push(`TEXT-OVERFLOW ${path(e)} sw${e.scrollWidth}>cw${e.clientWidth} "${txt(e)}"`);
          }
          // clipped content in hidden overflow (text cut)
          if ((s.overflowX==='hidden'||s.textOverflow==='ellipsis') && e.scrollWidth > e.clientWidth+2 && !e.querySelector('img') && e.tagName!=='IMG' && [...e.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())) out.push(`TEXT-CLIPPED ${path(e)} "${txt(e)}"`);
        }
        const g = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--gutter'))||20;
        for (const e of document.querySelectorAll('.btn, h1, h2, h3, p, li, blockquote')) {
          const r=e.getBoundingClientRect(); if(!r.width||clipped(e)||e.closest('.nav')||e.closest('.hero__media')) continue;
          if (r.right > vw - g + 1 || r.left < g - 1) out.push(`GUTTER ${path(e)} [${Math.round(r.left)},${Math.round(r.right)}] "${txt(e)}"`);
        }
        // button labels wrapping to 2+ lines
        for (const e of document.querySelectorAll('.btn, .chip')) {
          const r = e.getBoundingClientRect(); if (!r.width) continue;
          const lh = parseFloat(getComputedStyle(e).lineHeight) || 20;
          const span = [...e.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
          if (span) { const rg=document.createRange(); rg.selectNodeContents(span); const rs=[...rg.getClientRects()]; const tops=new Set(rs.map(x=>Math.round(x.top))); if (tops.size>1) out.push(`WRAP-BTN ${path(e)} "${txt(e)}"`); }
        }
        // sibling overlap in flex/grid containers
        for (const c of document.querySelectorAll('body *')) { if (c.matches('.avatars')) continue;
          const s = getComputedStyle(c); if (!/flex|grid/.test(s.display)) continue;
          const kids = [...c.children].filter(k => { const ks=getComputedStyle(k); return ks.position!=='absolute' && ks.position!=='fixed' && ks.display!=='none' && k.getBoundingClientRect().width>0; });
          for (let i=0;i<kids.length;i++) for (let j=i+1;j<kids.length;j++) {
            const a=kids[i].getBoundingClientRect(), bb=kids[j].getBoundingClientRect();
            const ox=Math.min(a.right,bb.right)-Math.max(a.left,bb.left), oy=Math.min(a.bottom,bb.bottom)-Math.max(a.top,bb.top);
            if (ox>2 && oy>2) out.push(`OVERLAP ${path(c)} :: ${name(kids[i])} x ${name(kids[j])} (${Math.round(ox)}x${Math.round(oy)})`);
          }
        }
        // small tap targets (mobile)
        if (vw<900) for (const e of document.querySelectorAll('a, button, summary')) {
          const r=e.getBoundingClientRect(); if (!r.width) continue;
          if (r.height < 44 && !e.closest('p') && !e.closest('.footer')) out.push(`TAP<44 ${path(e)} h${Math.round(r.height)} "${txt(e)}"`);
        }
        return [...new Set(out)];
      });
      total += issues.length;
      if (issues.length) console.log(`== ${p} @${w}\n  ` + issues.join('\n  '));
      await pg.close();
    }
    await ctx.close();
  }
  console.log('TOTAL', total);
  await b.close();
})();
