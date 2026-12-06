/* ═══════════════════════════════════════════════════════════════════
   TARUN SAINI — PORTFOLIO · SHARED INTERACTIONS
   ═══════════════════════════════════════════════════════════════════ */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── PAGE LOADER ── */
window.addEventListener('load', ()=>{
  const l = document.getElementById('loader');
  if(l) setTimeout(()=> l.classList.add('done'), 350);
});

/* ── THEME ── */
function applyTheme(t){
  document.documentElement.setAttribute('data-theme', t);
  try{ localStorage.setItem('tarun-mode', t); }catch(e){}
}
(function(){
  let t;
  try{ t = localStorage.getItem('tarun-mode'); }catch(e){}
  applyTheme(t || 'dark');
})();
function toggleTheme(){
  const cur = document.documentElement.getAttribute('data-theme');
  applyTheme(cur === 'dark' ? 'light' : 'dark');
}

/* ── THREE.JS BRONZE PARTICLE FIELDS ── */
function particleField(canvasId, opts){
  if(reduceMotion || typeof THREE === 'undefined') return;
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const host = canvas.parentElement;
  const COLS = [[.91,.81,.62],[.79,.64,.42],[.69,.47,.25],[.84,.7,.48],[.55,.36,.2]];
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true});
  const scene = new THREE.Scene();
  const cam = new THREE.PerspectiveCamera(55, 1, .1, 1000);
  cam.position.z = opts.z || 65;
  const N = window.innerWidth < 768 ? 40 : (opts.count || 85);
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(N*3), vel = new Float32Array(N*3), col = new Float32Array(N*3);
  const spread = opts.spread || {x:120, y:70};
  for(let i=0;i<N;i++){
    pos[i*3]   = (Math.random()-.5)*spread.x;
    pos[i*3+1] = (Math.random()-.5)*spread.y;
    pos[i*3+2] = (Math.random()-.5)*(opts.depth || 30);
    vel[i*3]   = (Math.random()-.5)*(opts.v || .05);
    vel[i*3+1] = (Math.random()-.5)*(opts.v || .04);
    const c = COLS[i % COLS.length | 0];
    col[i*3] = c[0]; col[i*3+1] = c[1]; col[i*3+2] = c[2];
  }
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const pts = new THREE.Points(geo, new THREE.PointsMaterial({
    size: opts.size || .72, vertexColors:true, transparent:true, opacity: opts.opacity || .55
  }));
  const group = new THREE.Group();
  group.add(pts);
  scene.add(group);
  const ML = 120, lp = new Float32Array(ML*6);
  const lg = new THREE.BufferGeometry();
  lg.setAttribute('position', new THREE.BufferAttribute(lp, 3));
  lg.setDrawRange(0, 0);
  scene.add(new THREE.LineSegments(lg, new THREE.LineBasicMaterial({
    color:0xC9A46C, transparent:true, opacity:.12
  })));
  let tx=0, ty=0, cx=0, cy=0;
  host.addEventListener('mousemove', e=>{
    const r = host.getBoundingClientRect();
    tx = ((e.clientX-r.left)/r.width-.5)*(opts.parallax||9);
    ty = -((e.clientY-r.top)/r.height-.5)*(opts.parallax||6);
  });
  function resize(){
    const w = host.clientWidth, h = host.clientHeight;
    renderer.setSize(w, h);
    cam.aspect = w/h; cam.updateProjectionMatrix();
  }
  resize();
  window.addEventListener('resize', resize);
  (function loop(){
    requestAnimationFrame(loop);
    const p = geo.attributes.position.array;
    for(let i=0;i<N;i++){
      p[i*3]   += vel[i*3];
      p[i*3+1] += vel[i*3+1];
      if(Math.abs(p[i*3]) > spread.x/2) vel[i*3]   *= -1;
      if(Math.abs(p[i*3+1]) > spread.y/2) vel[i*3+1] *= -1;
    }
    geo.attributes.position.needsUpdate = true;
    let li = 0;
    outer: for(let i=0;i<N;i++) for(let j=i+1;j<N;j++){
      const dx = p[i*3]-p[j*3], dy = p[i*3+1]-p[j*3+1];
      if(dx*dx+dy*dy < (opts.linkDist || 280)){
        lp[li*6] = p[i*3]; lp[li*6+1] = p[i*3+1]; lp[li*6+2] = 0;
        lp[li*6+3] = p[j*3]; lp[li*6+4] = p[j*3+1]; lp[li*6+5] = 0;
        if(++li >= ML) break outer;
      }
    }
    lg.attributes.position.needsUpdate = true;
    lg.setDrawRange(0, li*2);
    if(opts.spin) group.rotation.y += opts.spin;
    cx += (tx-cx)*.03; cy += (ty-cy)*.03;
    cam.position.x = cx; cam.position.y = cy;
    cam.lookAt(0, 0, 0);
    renderer.render(scene, cam);
  })();
}
particleField('hc', {spread:{x:130,y:75}, size:.8, opacity:.55});
particleField('cc', {spread:{x:95,y:85}, count:55, size:.5, opacity:.4, spin:.001, linkDist:210, parallax:6, v:.03});

/* ── 3D ABILITY CARD ── */
(function(){
  const stage = document.getElementById('cardStage');
  const card  = document.getElementById('card3d');
  const inner = document.getElementById('cardInner');
  const face  = document.querySelector('.face.front');
  if(!stage) return;
  if(reduceMotion){
    document.querySelectorAll('#bars .fill').forEach(f=> f.style.width = f.dataset.w + '%');
    return;
  }
  let rx = 0, ry = 0, trx = 0, try_ = 0;
  let dragging = false, sx = 0, sy = 0, bRx = 0, bRy = 0;
  function apply(){ card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`; }
  (function loop(){
    requestAnimationFrame(loop);
    if(!dragging){
      rx += (trx-rx)*.08;
      ry += (try_-ry)*.08;
      apply();
    }
  })();
  stage.addEventListener('mousemove', e=>{
    if(dragging) return;
    const r = stage.getBoundingClientRect();
    const px = (e.clientX-r.left)/r.width - .5;
    const py = (e.clientY-r.top)/r.height - .5;
    trx = -py*16; try_ = px*22;
    face.style.setProperty('--mx', (e.clientX-r.left)+'px');
    face.style.setProperty('--my', (e.clientY-r.top)+'px');
  });
  stage.addEventListener('mouseleave', ()=>{ trx = 0; try_ = 0; });
  stage.addEventListener('pointerdown', e=>{
    dragging = true; sx = e.clientX; sy = e.clientY;
    bRx = rx; bRy = ry;
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', e=>{
    if(!dragging) return;
    ry = bRy + (e.clientX-sx)*.42;
    rx = bRx - (e.clientY-sy)*.3;
    rx = Math.max(-25, Math.min(25, rx));
    apply();
  });
  stage.addEventListener('pointerup', ()=>{ dragging = false; });
  stage.addEventListener('pointercancel', ()=>{ dragging = false; });
  const flip = ()=> inner.classList.toggle('flipped');
  stage.addEventListener('dblclick', flip);
  window.addEventListener('keydown', e=>{ if(e.key.toLowerCase()==='f') flip(); });
  const io = new IntersectionObserver(es=>{
    es.forEach(en=>{
      if(en.isIntersecting){
        document.querySelectorAll('#bars .fill').forEach((f,i)=>{
          setTimeout(()=> f.style.width = f.dataset.w + '%', i*150);
        });
        io.disconnect();
      }
    });
  }, {threshold:.4});
  io.observe(stage);
})();

/* ── TYPEWRITER ── */
const words = ['Android Developer','Kotlin Expert','App Architect','Mobile Engineer'];
let wi = 0, ci = 0, del = false;
const tw = document.getElementById('tw');
if(tw){
  if(reduceMotion){ tw.textContent = words[0]; }
  else (function type(){
    const w = words[wi];
    tw.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
    if(!del && ci === w.length){ del = true; setTimeout(type, 1800); return; }
    if(del && ci === 0){ del = false; wi = (wi+1) % words.length; }
    setTimeout(type, del ? 55 : 85);
  })();
}

/* ── REVEAL + COUNTERS ── */
const io2 = new IntersectionObserver(
  es => es.forEach(e => {
    if(e.isIntersecting){ e.target.classList.add('on'); io2.unobserve(e.target); }
  }),
  {threshold:.12}
);
document.querySelectorAll('.fi').forEach(el => io2.observe(el));

(function(){
  const cio = new IntersectionObserver(es=>{
    es.forEach(en=>{
      if(!en.isIntersecting) return;
      const el = en.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, Math.ceil(target/45));
      const tick = ()=>{
        cur += step;
        if(cur >= target){ el.textContent = target + suffix; return; }
        el.textContent = cur + suffix;
        requestAnimationFrame(tick);
      };
      tick();
      cio.unobserve(el);
    });
  }, {threshold:.5});
  document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));
})();

/* ── CARD GLOW (project cards) ── */
document.querySelectorAll('.pc').forEach(card=>{
  const glr = card.querySelector('.glr');
  if(!glr || reduceMotion) return;
  card.addEventListener('mousemove', e=>{
    const r = card.getBoundingClientRect();
    glr.style.opacity = '1';
    glr.style.setProperty('--mx', (e.clientX-r.left)+'px');
    glr.style.setProperty('--my', (e.clientY-r.top)+'px');
  });
  card.addEventListener('mouseleave', ()=>{ glr.style.opacity = '0'; });
});

/* ── NAV: shrink, spy, hamburger, scroll-to-top ── */
window.addEventListener('scroll', ()=>{
  const y = window.scrollY;
  const nav = document.getElementById('navbar');
  if(nav) nav.classList.toggle('scrolled', y > 50);
  const stt = document.getElementById('stt');
  if(stt) stt.classList.toggle('on', y > 500);
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s=>{ if(y + 90 >= s.offsetTop) current = s.id; });
  document.querySelectorAll('.nvl a').forEach(a=>{
    const href = a.getAttribute('href');
    if(href && href.startsWith('#') && !href.startsWith('#/')){
      a.classList.toggle('active', href === '#' + current && current !== '');
    }
  });
}, {passive:true});

function toggleMenu(){
  document.getElementById('ham').classList.toggle('open');
  document.getElementById('navLinks').classList.toggle('open');
}
function closeMenu(){
  document.getElementById('ham').classList.remove('open');
  document.getElementById('navLinks').classList.remove('open');
}
document.querySelectorAll('.nvl a').forEach(a=>{
  a.addEventListener('click', closeMenu);
});

/* ── SMOOTH ANCHOR ── */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href === '#' || href.length < 2) return;
    const target = document.querySelector(href);
    if(target){
      e.preventDefault();
      window.scrollTo({top: target.offsetTop - 62, behavior: reduceMotion ? 'auto' : 'smooth'});
    }
  });
});

/* ── SCROLL TO TOP / TOAST ── */
function scrollTop(){ window.scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'}); }
function showToast(msg, type){
  const t = document.getElementById('toast');
  if(!t) return;
  t.textContent = msg;
  t.className = 'toast ' + (type === 'err' ? 'err' : 'ok');
  clearTimeout(t._tid);
  t._tid = setTimeout(()=> t.className = 'toast', 4500);
}

/* ── RESUME TOGGLE (resume page) ── */
function toggleResume(){
  const wrap   = document.getElementById('resFrame');
  const ph     = document.getElementById('resPlaceholder');
  const btn    = document.getElementById('previewBtn');
  const iframe = document.getElementById('resIframe');
  const embedURL = 'https://drive.google.com/file/d/1NBHRzhX8WbF6IHhTvTDF8MOpcTnyDWhe/preview';
  if(!wrap) return;
  if(wrap.classList.contains('on')){
    wrap.classList.remove('on');
    ph.style.display = 'block';
    btn.textContent  = '👁️ View Resume';
    iframe.src = '';
  } else {
    iframe.src = embedURL;
    wrap.classList.add('on');
    ph.style.display = 'none';
    btn.textContent  = '✕ Hide Resume';
    setTimeout(()=> wrap.scrollIntoView({behavior: reduceMotion ? 'auto' : 'smooth', block:'nearest'}), 300);
  }
}

/* ── CONTACT FORM (FormSubmit) ── */
function handleSubmit(e){
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const orig = btn.textContent;
  btn.textContent = '⏳ Sending...';
  btn.disabled = true;
  const payload = {
    name:     document.getElementById('fname').value,
    email:    document.getElementById('femail').value,
    _subject: 'Portfolio Contact: ' + document.getElementById('fsubject').value,
    message:  document.getElementById('fmessage').value
  };
  fetch('https://formsubmit.co/ajax/tarun1235saini@gmail.com', {
    method:'POST',
    headers:{'Content-Type':'application/json','Accept':'application/json'},
    body: JSON.stringify(payload)
  })
  .then(r=>r.json())
  .then(d=>{
    if(d.success === 'true' || d.success === true){
      showToast('✅ Message sent! I\'ll get back to you soon.');
      document.getElementById('contactForm').reset();
      btn.textContent = '✅ Sent!';
      btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    } else { throw new Error('failed'); }
  })
  .catch(()=>{
    showToast('❌ Something went wrong — please email me directly.','err');
    btn.textContent = '❌ Failed';
    btn.style.background = 'linear-gradient(135deg,#ef4444,#b91c1c)';
  })
  .finally(()=>{
    setTimeout(()=>{
      btn.textContent = orig;
      btn.style.background = '';
      btn.disabled = false;
    }, 4000);
  });
}

/* ── LIGHTBOX GALLERY ── */
(function(){
  const lb = document.getElementById('lb');
  if(!lb) return;
  const lbImg = lb.querySelector('img');
  const lbClose = lb.querySelector('.close');
  const lbPrev = lb.querySelector('.prev');
  const lbNext = lb.querySelector('.next');
  let shots = [], idx = 0;
  function open(i){
    shots = Array.from(document.querySelectorAll('.gshot img'));
    idx = i;
    lbImg.src = shots[idx].src;
    lb.classList.add('on');
    document.body.style.overflow = 'hidden';
  }
  function close(){ lb.classList.remove('on'); document.body.style.overflow = ''; }
  function step(d){ idx = (idx + d + shots.length) % shots.length; lbImg.src = shots[idx].src; }
  document.querySelectorAll('.gshot').forEach((el,i)=> el.addEventListener('click', ()=> open(i)));
  lbClose.addEventListener('click', close);
  lbPrev.addEventListener('click', e=>{ e.stopPropagation(); step(-1); });
  lbNext.addEventListener('click', e=>{ e.stopPropagation(); step(1); });
  lb.addEventListener('click', e=>{ if(e.target === lb) close(); });
  document.addEventListener('keydown', e=>{
    if(!lb.classList.contains('on')) return;
    if(e.key === 'Escape') close();
    if(e.key === 'ArrowLeft') step(-1);
    if(e.key === 'ArrowRight') step(1);
  });
})();

/* ── LIVE CLOCK ── */
(function(){
  const el = document.getElementById('clock');
  if(!el) return;
  const tick = ()=>{
    const d = new Date();
    el.textContent = String(d.getHours()).padStart(2,'0') + ':' + String(d.getMinutes()).padStart(2,'0');
  };
  tick();
  setInterval(tick, 1000);
})();
