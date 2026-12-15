const { chromium } = require('playwright');
const fs=require('fs');
(async () => {
  const b = await chromium.launch();
  const out=[];
  for (const w of [390,768,1024,1440,1920]) for (const p of ['','explore-salvador/','aprenda-a-pedalar/','clube-de-pedal/']) {
    const m=w<900;
    const pg = await b.newPage({viewport:{width:w,height:m?844:1000}, isMobile:m});
    await pg.goto('http://localhost:8765/'+p,{waitUntil:'networkidle'});
    const boxes = await pg.evaluate(()=>{
      const sel=['.hero__seal','.hero h1','.hero__lead','.hero__proof span','.hero__ctas .btn--white','.nav__links a','.nav__lang'];
      const res=[];
      for (const s of sel) for (const e of document.querySelectorAll(s)) {
        const w = document.createTreeWalker(e, NodeFilter.SHOW_TEXT);
        let n; while ((n = w.nextNode())) { if (!n.textContent.trim()) continue; const pe=n.parentElement; const cs=getComputedStyle(pe);
          const rg=document.createRange(); rg.selectNodeContents(n);
          for (const r of rg.getClientRects()) { if(!r.width) continue; res.push({s, x:r.x,y:r.y,w:r.width,h:r.height, color:cs.color, size:parseFloat(cs.fontSize), weight:cs.fontWeight}); } } }
      return res;
    });
    await pg.addStyleTag({content:'.hero__content *, .nav__inner *{color:transparent!important; text-shadow:none!important}'});
    const buf = await pg.screenshot();
    out.push({w,p,boxes,img:buf.toString('base64')});
    await pg.close();
  }
  fs.writeFileSync('/tmp/contrast.json', JSON.stringify(out));
  await b.close();
})();
