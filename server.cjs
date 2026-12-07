/* The Manger & the Majesty — Sermon Remote (controller + display, polling). Zero dependencies. */
const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');

const PORT = 3737;
const DOC = 'C:/Users/raoul/Documents/Sermon-Dec9/';
const IMG = DOC + 'img/';
const DECK_SRC = DOC + 'Sermon-Dec9-Deck-src.html';

// ---- Short titles for the controller list (slide order) ----
const TITLES = [
  'Title', 'Spark — sized up wrong', 'Anatoly clip', 'Cold-open LAND',
  'THE PIN — how far down?', 'Isaiah 9:6', 'Whose shoulders?', 'REFRAIN (born)',
  'Recognition — knew Him?', 'Immanuel', 'OPT — Given / lowest spot', 'Isaiah 6:1–3 — the Throne',
  'Isaiah 6:5 — "I am ruined"', 'R1 — why "Woe to me"?', 'John 12:41 — saw Jesus', 'R2 — how small? (pinned)', 'REFRAIN (echo)',
  'R3 — what changed?', 'OPT — 9:7 / how does He rescue?', 'Is He on your throne too?', 'Commitment — fill the blank',
  'Romans 15:13', 'REFRAIN + close'
];

// ---- Leader notes per slide (what you read on your phone) ----
const NOTES = [
  `<p class="say">Welcome. Tonight, one question hiding inside Christmas: how big a King can fit inside a baby? Isaiah 9:6–7.</p>`,
  `<p class="ask">Ever sized someone up by how they looked — and been completely wrong?</p><p class="pause">[let 2–3 tell a quick story — keep it light, laugh with them]</p><p class="land">We size people up by the packaging — and the packaging lies. Hold that.</p>`,
  `<p class="say">▶ PLAY THE ANATOLY CLIP NOW (the small "janitor" who asks to move the weights to clean under them, then out-lifts the whole gym). ~60 sec, then come back here.</p><p class="say">Set it up first: "Picture the gym — the biggest guys in the room. In walks the cleaner. Small, quiet, mop in hand. Nobody looks twice."</p>`,
  `<p class="say">Everyone in that gym KNEW strong people exist. Knowledge wasn't the problem — the packaging was.</p><p class="land">The strength was real the whole time. It was just <b>wrapped</b> in a way they'd been trained to walk past. Hold onto that word — wrapped.</p>`,
  `<p class="say">Last week the Ten Commandments marched us all the way up to a Throne. Tonight I'm NOT going to ask who's sitting on it — you've known that since you were small.</p><p class="ask">The harder one — pin it to the back wall: how far would the One on that throne be willing to come down to reach you?</p><p class="pause">[don't resolve it — "down to earth" / "to the cross" / "all the way" — then: hold your answer]</p><p class="land">Don't answer yet. Pin it. We're coming back for it.</p>`,
  `<p class="say">Before there's a throne in this story, there's a trough. Isaiah saw it 700 years early — read it slow:</p><p class="say" style="color:#ffd27a">"For to us a child is born, to us a son is given, and the government will be on his shoulders."</p><p class="land">The government — the weight of running everything — on his shoulders.</p>`,
  `<p class="ask">Whose shoulders are those?</p><p class="pause">[a king's · God's · a strong man's — then turn it]</p><p class="land">An infant's. A newborn's — shoulders that can't yet hold up their own head.</p>`,
  `<p class="say">Say it with the room — have them repeat it:</p><p class="say" style="color:#ffd27a;font-size:1.3em"><b>Majesty in a manger.</b></p>`,
  `<p class="say">Make it as plain as the manger was. The God who spoke galaxies into place arrived needing to be fed. No halo you could see, no trumpet in the inn — just a poor couple and a borrowed feed-box.</p><p class="ask">If you'd walked into that stable that night — would you have recognized Him? Or walked past, the way the gym walked past the mop?</p><p class="pause">[let it sting a little — "walked past" / "wouldn't have known"]</p>`,
  `<p class="land">That's the first word of Advent — one name: Immanuel. GOD WITH US. Not watching from a safe distance. With us — close enough to hold, close enough to miss.</p>`,
  `<p class="say">OPTIONAL — skip if time is short. Hear the verb Isaiah uses: "to us a son is GIVEN." The frailty isn't God hiding His greatness — it's the wrapping on the gift.</p><p class="ask">Why the lowest spot in the room? Who does that put it within reach of?</p><p class="pause">[everyone · the poor · the overlooked · me]</p><p class="land">So that no one — no one — would be too low to reach it.</p>`,
  `<p class="say">Now pick up your pinned question — how far would the One on the throne come down? — and let's go SEE the throne. Isaiah gets a look at it:</p><p class="say" style="color:#ffd27a">"I saw the Lord, high and exalted, seated on a throne… Holy, holy, holy."</p>`,
  `<p class="say">And here's his reaction — read it slow:</p><p class="say" style="color:#ffd27a">"Woe to me! I am ruined! For I am a man of unclean lips… and my eyes have seen the King, the LORD Almighty." (Isaiah 6:5)</p><p class="say">A prophet — closer to God than most. One look at the Throne, and "I'm finished."</p>`,
  `<p class="ask">He's a prophet — closer to God than most. So why does he fall apart — why "Woe to me"?</p><p class="pause">[reason from the verse — "unclean lips" · perfect holiness shows up everything that isn't · the closer the light, the more the dirt shows · even a good man isn't clean]</p><p class="land">Not because he's the worst man in the room — because he's the closest. Holiness exposes what we actually are. And if the BEST man came apart just standing there — where does that leave the rest of us? Hold that, and watch what happens next.</p>`,
  `<p class="say">Now watch what the New Testament does with that exact vision. John, writing about Jesus, points straight back to Isaiah's throne:</p><p class="say" style="color:#ffd27a">"Isaiah said this because he saw JESUS' glory and spoke about him." (John 12:41)</p><p class="land">The One on the throne that undid Isaiah… was Jesus.</p>`,
  `<p class="say">Hold the two pictures side by side — that throne, and that manger.</p><p class="ask">That same One — holy enough to flatten a prophet — how small was He willing to become?</p><p class="pause">[a baby · helpless · all the way down — let the weight land]</p><p class="land">Small enough to be stepped over in a stable. The glory that undid Isaiah — asleep in a teenage girl's arms.</p>`,
  `<p class="say" style="color:#ffd27a;font-size:1.3em"><b>Majesty in a manger.</b></p><p class="say">(say it again — they're starting to feel it now)</p>`,
  `<p class="say">Three glimpses, one book: the throne that undid Isaiah (ch.6), "Isaiah saw Jesus' glory" (John 12), a child born to us (ch.9) — the same Person. They already know it's Jesus; don't stop on the obvious.</p><p class="ask">The One Isaiah couldn't bear to look at — now you could hold in your arms. So what actually changed?</p><p class="pause">[careful — NOT His holiness · NOT His greatness · the distance · He came near · nothing about Him, everything about how close He came]</p><p class="land">Not one degree of His holiness changed between the throne and the straw. What changed is the distance — He closed it. (He didn't just send word ahead either — prophets, a forerunner, a star; "love and faithfulness go before you," Ps 89:14 — then He came in Person.) The Throne came down. That's Immanuel: God, with us.</p>`,
  `<p class="say">OPTIONAL — the Law hinge. The Ten Commandments left a standard none of us could pay. And notice — this King doesn't relax it; He establishes and upholds justice and righteousness FOREVER. The bar stays.</p><p class="ask">He won't lower the bar — but we couldn't reach it. So how does He rescue people who fell short?</p><p class="pause">[let them work it out — He keeps it FOR us · He meets it in our place · He becomes the righteousness we lack]</p><p class="land">He didn't lower the standard — He became it, in our place. The frail package in the manger is the Substitute — righteousness kept perfectly, handed to us.</p>`,
  `<p class="say">We all know who sits on heaven's throne. Here's the question that actually costs something.</p><p class="ask">Is He sitting on yours too?</p><p class="pause">[let it be honest — or is it me · my fears · my plans · my phone · an old hurt? Is He the King here, or just a guest?]</p><p class="land">The King who came that low isn't after a corner of your life. He's after the throne of it.</p>`,
  `<p class="say">Knowing He's King isn't the same as recognizing Him — and recognizing Him isn't the same as bowing. Advent asks for a response.</p><p class="ask">If the Majesty really came all the way to your manger — what does He get back from you this week?</p><p class="land">"This week I will put my hope in Jesus by ______." Make it personal. Fill in the blank. Decide. (Let this one breathe — give them a quiet moment.)</p>`,
  `<p class="say">Close with Doug's verse — let it be the blessing over the room:</p><p class="say" style="color:#ffd27a">"May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit." (Romans 15:13)</p>`,
  `<p class="say" style="color:#ffd27a;font-size:1.3em"><b>Majesty in a manger.</b></p><p class="say">He is with us. Let's pray — and carry that home.</p>`
];

// ---- Build the display body from the deck source ----
let deck = fs.readFileSync(DECK_SRC, 'utf8');
deck = deck.replace(/\{\{img:([^|]+)\|([^}]*)\}\}/g,
  (m, f, cap) => `<img class="slideimg" src="/img/${f.trim()}" alt="${cap.replace(/"/g,'&quot;')}"/>`);
const TOTAL = (deck.match(/class="slide[ "]/g) || []).length;
// remove the standalone keyboard script; we drive via polling + keys
deck = deck.replace(/<script>[\s\S]*?<\/script>/, '');
// inject blank overlay + status + polling script before </body>
const displayScript = `
<div id="blankov" style="position:fixed;top:0;left:0;right:0;bottom:0;width:100%;height:100%;background:#000;display:none;z-index:60"></div>
<div id="dot" style="position:fixed;top:10px;left:12px;width:12px;height:12px;border-radius:50%;background:#555;z-index:70"></div>
<script>
  const slides=[...document.querySelectorAll('.slide')];
  function show(n){n=Math.max(0,Math.min(slides.length-1,n));slides.forEach((s,k)=>s.classList.toggle('active',k===n));
    document.getElementById('count').textContent=(n+1)+' / '+slides.length;
    document.getElementById('bar').style.width=(n/(slides.length-1)*100)+'%';}
  function setBlank(b){document.getElementById('blankov').style.display=b?'block':'none';}
  async function cmd(body){try{await fetch('/state',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});}catch(e){}}
  let rev=-1;
  async function poll(){
    try{const s=await (await fetch('/state')).json();
      document.getElementById('dot').style.background='#5fae73';
      if(s.rev!==rev){rev=s.rev;show(s.index);setBlank(s.blank);}
    }catch(e){document.getElementById('dot').style.background='#c0392b';}
    setTimeout(poll,600);
  }
  document.addEventListener('keydown',e=>{
    if(['ArrowRight','ArrowDown',' ','PageDown','Enter'].includes(e.key)){e.preventDefault();cmd({delta:1});}
    else if(['ArrowLeft','ArrowUp','PageUp','Backspace'].includes(e.key)){e.preventDefault();cmd({delta:-1});}
    else if(e.key==='b'||e.key==='B'){cmd({toggleBlank:true});}
    else if(e.key==='f'||e.key==='F'){if(!document.fullscreenElement)document.documentElement.requestFullscreen();else document.exitFullscreen();}
    else if(e.key==='Home'){cmd({index:0});} else if(e.key==='End'){cmd({index:slides.length-1});}
  });
  show(0);poll();
</script>`;
const DISPLAY_HTML = deck.replace('</body>', displayScript + '\n</body>');

// ---- Controller (phone) page ----
function remoteHTML() {
  const items = TITLES.map((t,i)=>`<button class="jump" data-i="${i}"><span class="n">${i+1}</span>${t}</button>`).join('');
  return `<!doctype html><html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no">
<title>Manger &amp; Majesty — Remote</title>
<style>
  *{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
  body{background:#0c0c0c;color:#f4f4f4;font-family:-apple-system,Segoe UI,Roboto,sans-serif;height:100dvh;display:flex;flex-direction:column}
  header{padding:12px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #222}
  #dot{width:12px;height:12px;border-radius:50%;background:#555;flex:none}
  #now{font-size:16px;font-weight:700;flex:1}
  #now small{display:block;color:#9fd0ff;font-weight:600;font-size:13px;margin-top:2px}
  .bigrow{display:flex;gap:10px;padding:10px 12px}
  .big{flex:1;font-size:23px;font-weight:800;padding:20px 0;border:none;border-radius:16px;color:#fff}
  #prev{background:#2a2a2a}#next{background:#1a4e8a}
  #notes{flex:1;overflow-y:auto;padding:6px 18px 10px;font-family:Georgia,serif;line-height:1.5;border-top:1px solid #1c1c1c}
  #notes p{margin:0 0 .7em;font-size:21px}
  #notes .ask{color:#9fd0ff;font-weight:bold}
  #notes .ask::before{content:"ASK  ";color:#6aa6e0;font-size:.8em;letter-spacing:.05em}
  #notes .land{color:#8fd19e}
  #notes .land::before{content:"LAND  ";color:#5fae73;font-size:.8em;letter-spacing:.05em}
  #notes .pause{color:#8a8a8a;font-style:italic;font-size:18px}
  #notes .say{color:#e8e2d6}
  .footer{display:flex;gap:10px;padding:10px 12px;border-top:1px solid #222}
  #blank{flex:1;padding:14px;font-size:16px;font-weight:700;border:none;border-radius:14px;background:#4a3b12;color:#ffd27a}
  #blank.on{background:#ffd27a;color:#1a1a1a}
  details{border-top:1px solid #222}
  summary{list-style:none;padding:12px 16px;color:#9fd0ff;font-weight:700;font-size:15px}
  summary::-webkit-details-marker{display:none}
  .list{max-height:42vh;overflow-y:auto;padding:0 14px 16px}
  .jump{display:block;width:100%;text-align:left;background:#161616;color:#ddd;border:1px solid #262626;border-radius:10px;padding:11px 12px;margin:6px 0;font-size:15px}
  .jump .n{display:inline-block;min-width:24px;color:#777;font-weight:700}
  .jump.cur{background:#1a4e8a;color:#fff;border-color:#2a6fc0}
  .jump.cur .n{color:#cfe3ff}
</style></head><body>
<header><div id="dot"></div><div id="now">— / ${TOTAL}<small>loading…</small></div></header>
<div class="bigrow"><button class="big" id="prev">‹ Prev</button><button class="big" id="next">Next ›</button></div>
<div id="notes"></div>
<div class="footer"><button id="blank">⬛ Blank screen</button></div>
<details><summary>⤒ Jump to a slide ▾</summary><div class="list">${items}</div></details>
<script>
  const TITLES=${JSON.stringify(TITLES)};
  const NOTES=${JSON.stringify(NOTES)};
  const jumps=[...document.querySelectorAll('.jump')];
  let lastIdx=-1;
  async function cmd(b){try{const r=await fetch('/state',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b)});paint(await r.json());}catch(e){dot(false);}}
  function dot(ok){document.getElementById('dot').style.background=ok?'#5fae73':'#c0392b';}
  function paint(s){dot(true);
    document.getElementById('now').innerHTML=(s.index+1)+' / '+s.total+'<small>'+TITLES[s.index]+'</small>';
    if(s.index!==lastIdx){lastIdx=s.index;const nt=document.getElementById('notes');nt.innerHTML=NOTES[s.index]||'';nt.scrollTop=0;}
    jumps.forEach((b,i)=>b.classList.toggle('cur',i===s.index));
    const blk=document.getElementById('blank');blk.classList.toggle('on',!!s.blank);blk.textContent=s.blank?'⬛ BLANK — tap to show':'⬛ Blank screen';
    const cur=jumps[s.index];if(cur)cur.scrollIntoView({block:'nearest'});
  }
  document.getElementById('prev').onclick=()=>cmd({delta:-1});
  document.getElementById('next').onclick=()=>cmd({delta:1});
  document.getElementById('blank').onclick=()=>cmd({toggleBlank:true});
  jumps.forEach(b=>b.onclick=()=>cmd({index:+b.dataset.i}));
  async function poll(){try{paint(await (await fetch('/state')).json());}catch(e){dot(false);}setTimeout(poll,1000);}
  poll();
</script></body></html>`;
}

// ---- State ----
let state = { index: 0, rev: 1, total: TOTAL, blank: false };

const MIME = {'.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp'};

const server = http.createServer((req, res) => {
  const u = req.url.split('?')[0];
  if (u === '/' || u === '/display') {
    res.writeHead(200, {'content-type':'text/html; charset=utf-8'}); return res.end(DISPLAY_HTML);
  }
  if (u === '/remote') {
    res.writeHead(200, {'content-type':'text/html; charset=utf-8'}); return res.end(remoteHTML());
  }
  if (u === '/state' && req.method === 'GET') {
    res.writeHead(200, {'content-type':'application/json','cache-control':'no-store'}); return res.end(JSON.stringify(state));
  }
  if (u === '/state' && req.method === 'POST') {
    let body=''; req.on('data',c=>body+=c); req.on('end',()=>{
      try{const d=JSON.parse(body||'{}');
        if(typeof d.index==='number') state.index=d.index;
        if(typeof d.delta==='number') state.index+=d.delta;
        if(d.toggleBlank) state.blank=!state.blank;
        if(typeof d.blank==='boolean') state.blank=d.blank;
        state.index=Math.max(0,Math.min(state.total-1,state.index));
        state.rev++;
      }catch(e){}
      res.writeHead(200, {'content-type':'application/json'}); res.end(JSON.stringify(state));
    });
    return;
  }
  if (u.startsWith('/img/')) {
    const f = path.basename(decodeURIComponent(u.slice(5)));
    const p = IMG + f;
    if (fs.existsSync(p)) { res.writeHead(200,{'content-type':MIME[path.extname(f).toLowerCase()]||'application/octet-stream','cache-control':'max-age=3600'}); return fs.createReadStream(p).pipe(res); }
    res.writeHead(404); return res.end('no img');
  }
  res.writeHead(404); res.end('not found');
});

function ips(){
  const out=[]; const n=os.networkInterfaces();
  for(const k in n) for(const a of n[k]) if(a.family==='IPv4'&&!a.internal) out.push(a.address);
  return out;
}
server.listen(PORT, '0.0.0.0', () => {
  const list=ips();
  const ts=list.find(x=>x.startsWith('100.'));
  const lan=list.find(x=>!x.startsWith('100.'))||list[0];
  console.log(`\n=== Manger & Majesty Remote running (${TOTAL} slides) ===`);
  console.log(`DISPLAY (projector, on this laptop):  http://localhost:${PORT}/display`);
  if(lan) console.log(`CONTROLLER (phone, same Wi-Fi):        http://${lan}:${PORT}/remote`);
  if(ts)  console.log(`CONTROLLER (phone, via Tailscale):     http://${ts}:${PORT}/remote`);
  console.log(`All IPs: ${list.join(', ')}`);
});
