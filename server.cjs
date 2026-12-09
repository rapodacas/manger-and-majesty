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
const TITLES = ["Title","OPEN — what are you waiting for?","Hope is tested","THE PIN — what do you hope in?","Spark — sized up wrong","Anatoly clip","Cold-open LAND","Isaiah 9:2 — light in the dark","Isaiah 9:6 — a child is born","Whose shoulders?","REFRAIN (born)","Luke 2:13–14 — the host proclaims","Immanuel — God with us","Recognition — knew Him?","Isaiah 6:1–3 — the Throne","Isaiah 6:5 — 'I am ruined'","R1 — why 'Woe to me'?","John 12:41 — saw Jesus","R2 — how small?","THE UNDOING — 'Woe to me, a sinner'","REFRAIN (echo)","Psalm 130 — watchmen wait","The watchman — can't force it","1 Peter 1:3 — living hope","R3 — the portrait","PIN returns — hope in what?","Commitment — fill the blank","Romans 15:13","REFRAIN + close"];

// ---- Leader notes per slide (what you read on your phone) ----
const NOTES = ["<p class=\"say\">Welcome. It's Advent — the season of waiting. Tonight: what do you do with hope when the waiting drags on? Isaiah 9 — and a baby who is far bigger than He looks.</p>","<p class=\"say\">Let's be honest before we open a Bible. Advent means \"the coming\" — waiting for something to arrive.</p><p class=\"ask\">What are you waiting for this Christmas? Not the fun stuff — the real stuff.</p><p class=\"pause\">[let 3–4 name it — a job, healing, a wayward kid to come home, peace, an answered prayer, depression to lift]</p><p class=\"land\">Every one of those is hope under strain. Hold yours.</p>","<p class=\"say\">Here's what actually makes waiting hard — it isn't the waiting itself.</p><p class=\"land\">Hope is tested when we don't know how long it will take. The not-knowing is the test. (Doug said it plain: hope is tested.)</p>","<p class=\"say\">So before we go anywhere — one question. Pin it to the back wall.</p><p class=\"ask\">What do you put your hope in?</p><p class=\"pause\">[don't resolve it — let them sit with it; we come back to it at the very end]</p><p class=\"land\">Don't answer out loud yet. Pin it. We're coming back for it.</p>","<p class=\"ask\">Ever sized someone up by how they looked — and been completely wrong?</p><p class=\"pause\">[let 2–3 tell a quick story — keep it light, laugh with them]</p><p class=\"land\">We read the packaging — and the packaging lies. Hold that.</p>","<p class=\"say\">▶ PLAY THE ANATOLY CLIP NOW (the small \"janitor\" who asks to move the weights to clean under them — then out-lifts the whole gym). ~60 sec, then come back.</p><p class=\"say\">Set it up first: \"Picture the gym — the biggest guys in the room. In walks the cleaner. Small, quiet, mop in hand. Nobody looks twice.\"</p>","<p class=\"say\">Everyone in that gym KNEW strong people exist. Knowledge wasn't the problem — the packaging was.</p><p class=\"land\">The strength was real the whole time. It was just wearing the wrong clothes. Hold that — because God's rescue shows up looking like the weakest thing in the room.</p>","<p class=\"say\">Isaiah is writing to people in the dark — fear, exile, a long wait. Read it slow:</p><p class=\"say\" style=\"color:#ffd27a\">\"The people walking in darkness have seen a great light.\" (Isaiah 9:2)</p><p class=\"land\">Hope doesn't pretend the dark isn't real. It just refuses to let the dark have the last word. Light breaks in — even on people still standing in it. (Doug: darkness is real — but so is light. Let the light in.)</p>","<p class=\"say\">Here's HOW the light comes — not an army. A baby. Read it slow:</p><p class=\"say\" style=\"color:#ffd27a\">\"For to us a child is born, to us a son is given, and the government will be on his shoulders.\" (Isaiah 9:6)</p><p class=\"ask\">When you hear \"the government on His shoulders\" — what comes up? What is \"government\" to you?</p><p class=\"pause\">[politics · parties · Washington · who's in charge]</p><p class=\"say\">Hold that — because the Hebrew isn't any of it. The word is <b>misrah</b>; it shows up only HERE in the whole Bible, and its root just means \"to rule, to prevail.\"</p><p class=\"ask\">So drop Washington. The weight is on a <b>shoulder</b> — what is a shoulder actually FOR?</p><p class=\"pause\">[carrying · a load · a yoke · hoisting a burden]</p><p class=\"land\">A weight. The right to run everything — carried on a back like a pack. Not a platform to argue. A load He picks up.</p>","<p class=\"ask\">Whose shoulders are those?</p><p class=\"pause\">[a king's · God's · a strong man's — then turn it]</p><p class=\"land\">An infant's. Can't hold up their own head — and the weight of everything rests there.</p><p class=\"ask\">Where have we already seen this tonight — enormous strength hiding in the wrong-looking package?</p><p class=\"pause\">[the janitor · the gym · Anatoly — let THEM say it]</p><p class=\"land\">Same move, cosmic scale. We'd have walked right past Him. Majesty in a manger.</p>","<p class=\"say\">Say it with the room — have them repeat it:</p><p class=\"say\" style=\"color:#ffd27a;font-size:1.3em\"><b>Majesty in a manger.</b></p>","<p class=\"say\">One question about that first night. The inn, the town, the powerful — everyone walked past.</p><p class=\"ask\">So who actually recognized the baby for Who He was?</p><p class=\"pause\">[shepherds · angels · heaven · nobody important]</p><p class=\"say\">Heaven did. Read it:</p><p class=\"say\" style=\"color:#ffd27a\">\"Suddenly a great company of the heavenly host appeared, praising God: 'Glory to God in the highest!'\" (Luke 2:13–14)</p><p class=\"ask\">Heaven didn't send a card — it mustered an army to sing over a feed-trough. If that's how heaven answered, what's the right response from us?</p><p class=\"pause\">[worship · awe · kneel · reverence — not a shrug]</p><p class=\"land\">We don't applaud the unlikely package. We kneel before it.</p>","<p class=\"land\">That's the first word of Advent — one name: Immanuel. GOD WITH US. Not watching from a safe distance — with us. Close enough to hold, close enough to miss. (Doug's cry answered: \"somebody take us home\" — and God says, I'm already here.)</p>","<p class=\"say\">Make it as plain as the manger was. The God who spoke galaxies into place arrived needing to be fed. No halo, no trumpet in the inn — a poor couple and a borrowed feed-box.</p><p class=\"ask\">If you'd walked in that night — would you have recognized Him? Or walked past, the way the gym walked past the mop?</p><p class=\"pause\">[let it sting — \"walked past\" / \"wouldn't have known\"]</p>","<p class=\"say\">Now — why is this baby a hope you can actually stand on? Go SEE who He is. Isaiah gets a look at the throne:</p><p class=\"say\" style=\"color:#ffd27a\">\"I saw the Lord, high and exalted, seated on a throne… Holy, holy, holy.\" (Isaiah 6:1–3)</p>","<p class=\"say\">And here's his reaction — read it slow:</p><p class=\"say\" style=\"color:#ffd27a\">\"Woe to me! I am ruined!… my eyes have seen the King, the LORD Almighty.\" (Isaiah 6:5)</p>","<p class=\"ask\">He's a prophet — closer to God than most. So why does he fall apart?</p><p class=\"pause\">[reason from the verse — \"unclean lips\" · holiness exposes everything that isn't · the closer the light, the more the dirt shows]</p><p class=\"land\">Not because he's the worst in the room — because he's the closest. Holiness shows us what we actually are.</p>","<p class=\"say\">Now watch what the New Testament does with that exact throne-vision:</p><p class=\"say\" style=\"color:#ffd27a\">\"Isaiah said this because he saw JESUS' glory and spoke about him.\" (John 12:41)</p><p class=\"land\">The One on the throne that undid Isaiah… was Jesus.</p>","<p class=\"say\">Hold the two pictures side by side — that throne, and that manger.</p><p class=\"ask\">That same One — holy enough to flatten a prophet — how small was He willing to become?</p><p class=\"pause\">[a baby · helpless · all the way down — let the weight land]</p><p class=\"land\">Small enough to be stepped over in a stable. Don't resolve it yet — just let the room SEE Who that is.</p>","<p class=\"say\">Isaiah stood closer to God than anyone in his day — and one look undid him: \"Woe to me, I am ruined.\" And we just learned Who he was looking at.</p><p class=\"ask\">If that same holiness is in the manger — and we really saw it — what's the honest thing that would rise in us?</p><p class=\"pause\">[let it go quiet — do NOT rush this; this is the tear · \"woe to me\" · \"I'm a sinner\"]</p><p class=\"land\">\"Woe to me — I am a sinner.\"</p><p class=\"ask\">Now the turn: He knew that about us before He came. So what does it mean that He came THAT close anyway?</p><p class=\"pause\">[He's not scared of it · He came for exactly this · grace · mercy]</p><p class=\"land\">The undoing and the mercy are the same Person. That's why we weep — and why the hope holds.</p>","<p class=\"say\" style=\"color:#ffd27a;font-size:1.3em\"><b>Majesty in a manger.</b></p><p class=\"say\">(say it again — now it lands with tears)</p>","<p class=\"say\">So how do we wait when the morning is slow? David knew the feeling:</p><p class=\"say\" style=\"color:#ffd27a\">\"I wait for the LORD, my whole being waits… more than watchmen wait for the morning.\" (Psalm 130:5–6)</p><p class=\"say\">Hebrew yakhal and qavah — to wait, to hope, with tension. \"More than watchmen wait for the morning\" is said twice — not a typo; Hebrew leaning in hard.</p>","<p class=\"say\">Picture the watchman — exhausted, relentless on the wall. He cannot make the sun come up one minute sooner.</p><p class=\"ask\">What are you trying to force right now that you can only wait for?</p><p class=\"pause\">[let them name it — an outcome · a person · a timeline]</p><p class=\"land\">His confidence isn't in his effort — it's in the sunrise's reliability. \"That's how I wait for God — only more.\" The dawn is coming because God is faithful, not because you pushed.</p>","<p class=\"say\">And this isn't crossed-fingers optimism:</p><p class=\"say\" style=\"color:#ffd27a\">\"…he has given us new birth into a living hope…\" (1 Peter 1:3)</p><p class=\"land\">A LIVING hope — not wishful thinking. Anchored to a Person who walked out of a tomb.</p>","<p class=\"say\">Three brushstrokes, one book: the throne that undid Isaiah (ch.6), \"Isaiah saw Jesus' glory\" (John 12), a child born to us (ch.9).</p><p class=\"ask\">Step back from the three — what portrait are they painting together?</p><p class=\"pause\">[the Holy One enthroned · wrapped in a baby · God come near · majesty in a manger]</p><p class=\"land\">Nothing of His holiness shrank between the throne and the straw — not one degree. What changed is the distance — He closed it. That's Immanuel: God, with us.</p>","<p class=\"say\">Now take your pin off the wall.</p><p class=\"ask\">When the morning's slow — what do you actually put your hope in?</p><p class=\"pause\">[be honest — Him? or the job, the fix, the person, the plan, the phone?]</p><p class=\"land\">Biblical hope has a name, and He's already in the room. Put your hope THERE.</p>","<p class=\"say\">Advent asks for a response. Make it concrete — Doug's challenge:</p><p class=\"ask\">\"This week I will put my hope in Jesus by ______.\"</p><p class=\"pause\">[give them a quiet moment — pray honestly · forgive · reach out to someone lonely · take one real step toward Jesus]</p><p class=\"land\">Fill in the blank. Personal, specific, this-week. (And: who do you know that needs hope this Christmas — could you carry it to them?)</p>","<p class=\"say\">Close with Doug's verse — let it be the blessing over the room:</p><p class=\"say\" style=\"color:#ffd27a\">\"May the God of hope fill you with all joy and peace as you trust in him, so that you may overflow with hope by the power of the Holy Spirit.\" (Romans 15:13)</p>","<p class=\"say\" style=\"color:#ffd27a;font-size:1.3em\"><b>Majesty in a manger.</b></p><p class=\"say\">He is with us — that's the Advent of Hope. Let's pray, and carry it home.</p>"];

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
