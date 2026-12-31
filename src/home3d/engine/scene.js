// Puts the stall on the page: scroll story, builder, dragging, tapping. One smoothed scroll value drives everything.
import { createStage, curve, scrollProgress } from './stage';
import { createStall } from './stall';

export async function startScene(THREE, addons, shop) {
  const { $, $$, STALL, SHORT, CLOTHS, money, priceOf, put, openCard } = shop;
  const S = createStall(THREE, addons), { by, parts } = S, story = $('.story'), stageEl = $('.stage'), canvas = $('#c'), tag = $('#tag');
  const seg = (p, a, b) => Math.min(1, Math.max(0, (p - a) / (b - a))), smooth = (t) => t * t * (3 - 2 * t);
  const land = (t) => { const u = t - 1; return 1 + 2.1 * u * u * u + 1.1 * u * u; };             // arrives with a small overshoot
  const ease = (from, to, dt, k) => from + (to - from) * (1 - Math.exp(-dt * k));

  // When each part leaves (start) and when it lands (start). Both moves are .035 to .05 of the scroll long.
  const OUT = 'lightbulb-camera pocket-camera ice-pack-sheets insulated-food-delivery-bag digital-signage-display adjustable-pedestal-stand chalk-markers mini-chalkboard-stands handmade-sealed-bags bakery-bags-with-window mini-loaf-tins-with-lids cupcake-baking-cups dome-containers wooden-display-risers table-cloth table popup-canopy-tent'.split(' ');
  const IN = { 'popup-canopy-tent': .2, table: .222, 'table-cloth': .25, 'wooden-display-risers': .345, 'dome-containers': .372, 'cupcake-baking-cups': .39, 'mini-loaf-tins-with-lids': .408, 'bakery-bags-with-window': .43, 'handmade-sealed-bags': .45, 'mini-chalkboard-stands': .535, 'chalk-markers': .555, 'adjustable-pedestal-stand': .57, 'digital-signage-display': .59, 'insulated-food-delivery-bag': .68, 'ice-pack-sheets': .7, 'pocket-camera': .775, 'lightbulb-camera': .79 };
  const outAt = Object.fromEntries(OUT.map((s, i) => [s, .05 + i * .0032]));

  const cam = Object.fromEntries(Object.entries({           //  hero         empty        shade        treats       signs        cold         night        builder
    h: [[0, 12.6], [.03, 12.6], [.15, 12.4], [.19, 12.4], [.27, 12.4], [.34, 12.4], [.41, 6.7], [.52, 6.7], [.6, 9.8], [.67, 9.8], [.72, 7.2], [.77, 7.2], [.83, 12], [.89, 12], [.95, 12.6], [1, 12.6]],
    x: [[0, .35], [.03, .35], [.15, 0], [.19, 0], [.27, 0], [.34, 0], [.41, .15], [.52, .15], [.6, -1], [.67, -1], [.72, 4.5], [.77, 4.5], [.83, .3], [.89, .3], [.95, .35], [1, .35]],
    y: [[0, 4.2], [.03, 4.2], [.15, 1.6], [.19, 1.6], [.27, 4.4], [.34, 4.4], [.41, 3.65], [.52, 3.65], [.6, 3.4], [.67, 3.4], [.72, 1.7], [.77, 1.7], [.83, 4.3], [.89, 4.3], [.95, 4.3], [1, 4.3]],
    a: [[0, -.36], [.03, -.36], [.15, .1], [.19, .16], [.27, .42], [.34, .3], [.41, -.2], [.52, .16], [.6, .34], [.67, .2], [.72, .3], [.77, .16], [.83, .3], [.89, .18], [.95, -.3], [1, -.3]],
    e: [[0, .14], [.03, .14], [.15, .36], [.19, .36], [.27, .12], [.34, .12], [.41, .24], [.52, .2], [.6, .1], [.67, .1], [.72, .2], [.77, .2], [.83, .08], [.89, .08], [.95, .15], [1, .15]],
  }).map(([k, v]) => [k, curve(v)]));

  // Background: lavender, cream, sky, pink, lime, ice, night, lavender.
  const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const BG = [[0, '#b8a9e8'], [.05, '#b8a9e8'], [.14, '#fbead0'], [.2, '#fbead0'], [.27, '#9fd8f0'], [.34, '#9fd8f0'], [.41, '#ffb0d0'], [.53, '#ffb0d0'], [.6, '#d6ef7a'], [.67, '#d6ef7a'], [.72, '#a9dcf3'], [.775, '#a9dcf3'], [.82, '#2b1a45'], [.89, '#2b1a45'], [.94, '#b8a9e8'], [1, '#b8a9e8']].map(([p, c]) => [p, hex(c)]);
  const bgAt = (p, n) => { let i = 0; while (i < BG.length - 2 && p > BG[i + 1][0]) i++; const t = seg(p, BG[i][0], BG[i + 1][0]), dark = hex('#2b1a45'); return BG[i][1].map((v, k) => { const c = v + (BG[i + 1][1][k] - v) * t; return Math.round(c + (dark[k] - c) * n); }); };

  const caps = $$('.cap').map((el) => ({ el, a: +el.dataset.in, b: +el.dataset.out }));
  const chips = [...$$('.chip'), ...$$('#bits button')];
  const progress = scrollProgress(story, 8), ray = new THREE.Raycaster(), mouse = new THREE.Vector2(9, 9), hitList = parts.flatMap((p) => p.proxies);
  const cloth = new THREE.Color(), clothNow = new THREE.Color(CLOTHS[0][1]), col = new THREE.Color(), wood = { now: 1 };
  let p = 0, yaw = 0, spin = 0, drag = null, moved = false, hover = null, listHover = null, wide = 0, portrait = false, fit = 1, cx = .66, cy = .54, sun, hemi, lamp, nightNow = 0, bearHop = 0, posed = -1, screenSize = { width: 1, height: 1 }, uiKey = '';
  const building = () => p > .925;
  for (const q of parts) { q.ink = 1; q.t = 1; }

  const stage = await createStage(THREE, {
    canvas, fov: 24, near: 1, far: 160, maxRatio: 2, startRatio: 1.5, sharpRatio: 1.5, minRatio: Math.min(1, devicePixelRatio || 1), toneMapping: THREE.NeutralToneMapping,
    setup({ scene, renderer }) {
      renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
      const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(new addons.RoomEnvironment(), .04).texture; pm.dispose();
      hemi = new THREE.HemisphereLight('#ffffff', '#d9c9ff', 1); sun = new THREE.DirectionalLight('#fff3dc', 2.4); sun.position.set(-7, 13, 10);
      sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.normalBias = .02; sun.shadow.bias = -.0003; sun.shadow.radius = 2.2; renderer.shadowMap.autoUpdate = false;
      Object.assign(sun.shadow.camera, { left: -11, right: 11, top: 11, bottom: -11, near: 1, far: 40 });
      lamp = new THREE.PointLight('#ffc36b', 0, 14, 1.6); lamp.position.set(.6, 5.3, 2.4);
      scene.add(hemi, sun, lamp, S.root);
    },
    resize({ width, height, portrait: tall }) {
      screenSize = { width, height }; portrait = tall || width <= 900 && width < height; S.res.value.set(width, height);
      cx = portrait ? .5 : .685; fit = Math.max(1, (portrait ? 6.5 / (.5 * 10.8) : 6.5 / ((1 - cx) * 10.8)) / (width / height));
    },
    frame({ dt, time, pointer, reduced, scene, camera, renderer }) {
      p = progress.update(dt, reduced);
      const build = smooth(seg(p, .905, .94)), inBuild = building();
      // night
      const nightWant = Math.max(smooth(seg(p, .775, .82)) * (1 - smooth(seg(p, .892, .925))), inBuild && STALL.night ? 1 : 0);
      const n = nightNow = reduced ? nightWant : ease(nightNow, nightWant, dt, 9); S.night.value = n;
      sun.intensity = 3.3 - 2.8 * n; sun.color.set('#fff3dc').lerp(col.set('#9f8cff'), n); hemi.intensity = .3 - .1 * n; scene.environmentIntensity = .5 - .28 * n;

      // parts
      const w10 = STALL.sel.has('popup-canopy-tent-10x30') && inBuild ? 1 : 0; wide = reduced ? w10 : ease(wide, w10, dt, 5);
      let riserT = 0;
      for (const q of parts) {
        const s = q.slug, big = s === 'popup-canopy-tent-10x30';
        let t = big ? wide : p < .13 ? 1 - seg(p, outAt[s], outAt[s] + .035) : seg(p, IN[s], IN[s] + .05);
        if (s === 'wooden-display-risers') riserT = t;
        const want = !inBuild || s === 'table' || big || STALL.sel.has(s) ? 1 : 0;
        q.ink = reduced ? want : Math.abs(want - q.ink) < .004 ? want : ease(q.ink, want, dt, want ? 4.2 : 6);
        q.hop = Math.max(0, q.hop - dt * 1.9); const isHot = q === hover || s === listHover; q.hot = ease(q.hot, isHot ? 1 : 0, dt, 14);
        q.t = t;
      }
      const lifted = smooth(riserT);
      for (const q of parts) {
        const t = q.t; q.root.visible = t > .002; if (!q.root.visible) continue;
        const e = land(t), k = 1 - e, jump = Math.sin(Math.PI * (1 - q.hop)) * (q.hop > 0 ? .42 : 0);
        q.root.position.set(q.home.x + q.from.x * k, q.home.y + q.lift * lifted + q.from.y * k + jump, q.home.z + q.from.z * k);
        q.root.rotation.set(q.spin[0] * k, q.spin[1] * k + (q.hop > 0 ? Math.sin(q.hop * 9) * .05 * q.hop : 0), q.spin[2] * k);
        const sc = Math.min(1, t * 3.2) * (1 + q.hot * .025); q.root.scale.setScalar(Math.max(.001, sc));
        if (q.fill) { const u = q.fill.material.userData.u; u.uInk.value = q.ink; u.uHot.value = q.hot; q.fill.castShadow = q.ink > .5; q.line.material.uniforms.uPx.value = Math.max(q.px * (1 - seg(q.ink, .8, 1)), q.hot * 3.4); q.line.visible = q.ink < .999 || q.hot > .01; q.line.material.uniforms.uColor.value.set('#1a1020').lerp(col.set('#ff2f86'), q.hot); }
        for (const m of q.extras) { if (m.userData.fades) m.material.opacity = smooth(seg(q.ink, .5, 1)); if (m.userData.screen) m.material.color.setScalar(1 + n * .5); else if (m.userData.fades) m.material.color.setScalar(1 - n * .35); if (m.userData.glow) m.material.color.set('#ffe9b0').lerp(col.set('#ffffff'), n * .3).multiplyScalar(1 + n * .15); }
        for (const c of q.clears) c.material.uniforms.uFade.value = .35 + .65 * q.ink;
      }
      // risers: burnt wood in the story, the visitor's choice in the builder
      const isWood = !inBuild || STALL.riser === 'wood'; S.risers.fill.visible = S.risers.line.visible = isWood; S.risers.acrylic.visible = !isWood; S.risers.acrylicGlass.material.uniforms.uFade.value = .3 + .7 * S.risers.ink;
      // cloth colour
      cloth.set(CLOTHS[STALL.cloth][1]); clothNow.lerp(cloth, reduced ? 1 : 1 - Math.exp(-dt * 8)); by['table-cloth'].fill.material.color.copy(clothNow);
      by['table-cloth'].line.material.uniforms.uColor.value.lerp(col.set('#8c7fa6'), STALL.cloth === 1 ? .55 * by['table-cloth'].ink : 0);
      // lights on the tent
      const tentOn = by['popup-canopy-tent'].ink > .5; S.lamps.visible = S.cords.visible = tentOn; S.halo.visible = tentOn && n > .02; S.halo.material.opacity = n * .5;
      S.lamps.material.color.set('#fff1c4').multiplyScalar(1 + n * .15); by['lightbulb-camera'].fill.material.color.setScalar(1 - n * .72); lamp.intensity = n * (40 * by['lightbulb-camera'].ink * by['lightbulb-camera'].t + 16 * tentOn);
      // bear: rises behind the table, leans to the pointer
      const bt = p < .13 ? 1 - seg(p, .055, .085) : seg(p, .83, .87); S.bear.visible = bt > .01; bearHop = Math.max(0, bearHop - dt * 1.5);
      S.bear.position.y = 2.05 - (1 - land(bt)) * 4.2 + Math.abs(Math.sin(bearHop * 9)) * bearHop * .7; S.bear.scale.setScalar(Math.max(.01, Math.min(1, bt * 2)));
      S.bear.rotation.z = (reduced ? 0 : Math.sin(time * 1.3) * .014) - pointer.x * .05; S.bearMat.color.setScalar(1 - n * .42);
      const chalk = smooth(seg(p, .09, .125)) * (1 - smooth(seg(p, .26, .3))); S.chalk.visible = chalk > .01; S.chalk.material.opacity = chalk;
      const gs = 7.2 + wide * 4.6; S.ground.scale.set(gs, 1, gs * (1 + wide * .02)); S.ground.position.z = -wide * 3.2;

      // shadows are redrawn only while something moves
      const pose = parts.reduce((a, q) => a * 1.37 + q.t * 3.1 + q.ink + q.hop * 7 + q.root.scale.x, 0) + lifted + isWood; if (Math.abs(pose - posed) > 1e-6) { posed = pose; renderer.shadowMap.needsUpdate = true; }

      // camera
      if (!drag) { yaw += spin * dt; spin *= Math.exp(-dt * 3.2); if (!inBuild) yaw = ease(yaw, 0, dt, 1.6); }
      yaw = Math.max(-1.15, Math.min(1.15, yaw));
      const a = cam.a(p) + yaw + pointer.x * .07 + (reduced ? 0 : Math.sin(time * .35) * .02), el = cam.e(p) - pointer.y * .025 + wide * .05;
      const H = cam.h(p) * fit * (1 + wide * .42), D = H / (2 * Math.tan(THREE.MathUtils.degToRad(12))), tx = cam.x(p), ty = cam.y(p) + wide * .2, tz = -wide * 1.6;
      camera.position.set(tx + Math.sin(a) * Math.cos(el) * D, ty + Math.sin(el) * D, tz + Math.cos(a) * Math.cos(el) * D); camera.lookAt(tx, ty, tz); camera.far = D + 60; camera.near = Math.max(1, D - 40);
      cy = portrait ? .36 - build * .09 : .54; camera.setViewOffset(screenSize.width, screenSize.height, (.5 - cx) * screenSize.width, (.5 - cy) * screenSize.height, screenSize.width, screenSize.height);
      camera.updateMatrixWorld();

      // pointer over a part
      if (!drag && mouse.x < 5) { ray.setFromCamera(mouse, camera); const h = ray.intersectObjects(hitList, false).find((x) => { const q = x.object.userData.part; return q.t > .9 && !(q.slug === 'popup-canopy-tent' && x.object.parent !== q.root); }); hover = h ? h.object.userData.part : null; } else if (mouse.x > 5) hover = null;
      page(n, inBuild);
    },
  });
  if (!stage) return;

  function page(n, inBuild) {
    for (const c of caps) {
      const o = Math.min(smooth(seg(p, c.a, c.a + .018)), 1 - smooth(seg(p, c.b, c.b + .018))), on = o > .01;
      if (c.o !== o) { c.o = o; c.el.style.opacity = o; c.el.classList.toggle('on', on); c.el.style.transform = `translateY(${portrait || screenSize.width <= 900 ? 0 : -50}%) translateY(${((1 - o) * (p < (c.a + c.b) / 2 ? 34 : -34)).toFixed(1)}px)`; }
    }
    const [r, g, b] = bgAt(p, inBuild ? n : 0), st = stageEl.style;
    st.setProperty('--bg', `rgb(${r} ${g} ${b})`); st.setProperty('--p', p.toFixed(4)); st.setProperty('--sunc', `rgb(${255 - 4 * n} ${215 + 32 * n} ${238 * n})`);
    st.setProperty('--suny', `${(5 + 50 * smooth(seg(p, .06, .15)) - 54 * smooth(seg(p, .2, .3)) + 4 * smooth(seg(p, .4, .7)) + 2 * n).toFixed(2)}vh`);
    const h = hover, key = (h?.slug || '') + (listHover || '') + inBuild + (h ? STALL.sel.has(h.slug) : '');
    if (key !== uiKey) { uiKey = key; canvas.classList.toggle('hot', !!h); tag.classList.toggle('on', !!h); const hs = h?.slug || listHover; chips.forEach((c) => c.classList.toggle('hot', !!hs && (c.dataset.part || c.dataset.bit) === hs)); if (h) tag.innerHTML = `${SHORT[h.slug]}<b>${inBuild && !STALL.sel.has(h.slug) ? 'Tap to add, ' : ''}${money(priceOf(h.slug))}</b>`; }
    if (h) { const x = (mouse.x + 1) / 2 * screenSize.width, y = (1 - mouse.y) / 2 * screenSize.height; tag.style.transform = `translate(${Math.min(x + 18, screenSize.width - 190)}px,${Math.max(8, y - 54)}px)`; }
  }

  // ---------- pointer ----------
  const at = (e) => { const r = canvas.getBoundingClientRect(); mouse.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2); };
  canvas.addEventListener('pointermove', (e) => {
    if (drag) { const dx = e.clientX - drag.x; if (Math.abs(e.clientX - drag.sx) + Math.abs(e.clientY - drag.sy) > 7) moved = true; if (moved) { yaw -= dx * .006; spin = -dx * .006 / Math.max(.008, (e.timeStamp - drag.t) / 1000) * .5; canvas.classList.add('drag'); hover = null; } drag.x = e.clientX; drag.t = e.timeStamp; stage.redraw(); }
    else if (e.pointerType !== 'touch') { at(e); stage.redraw(); }
  });
  canvas.addEventListener('pointerleave', () => { if (!drag) { mouse.set(9, 9); stage.redraw(); } });
  canvas.addEventListener('pointerdown', (e) => { drag = { x: e.clientX, sx: e.clientX, sy: e.clientY, t: e.timeStamp }; moved = false; spin = 0; try { canvas.setPointerCapture(e.pointerId); } catch {} });
  const up = (e) => {
    if (!drag) return; drag = null; canvas.classList.remove('drag'); if (moved || e.type === 'pointercancel') return;
    at(e); ray.setFromCamera(mouse, stage.camera); const q = ray.intersectObjects(hitList, false).map((x) => x.object.userData.part).find((x) => x.t > .9); if (e.pointerType === 'touch') mouse.set(9, 9);
    if (!q) return; q.hop = 1; if (building() && !STALL.sel.has(q.slug)) put(q.slug, true); else openCard(q.slug); stage.redraw();
  };
  canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
  addEventListener('scroll', () => stage.redraw(), { passive: true });

  Object.assign(STALL.on, {
    hop: (s) => { if (by[s]) by[s].hop = 1; bearHop = .6; stage.redraw(); },
    hover: (s) => { listHover = s || null; stage.redraw(); },
    kit: () => { bearHop = 1; let i = 0; for (const s of STALL.sel) { const q = by[s]; if (q) setTimeout(() => { q.hop = 1; }, 45 * i++); } stage.redraw(); },
    change: () => stage.redraw(),
  });
  S.changed = () => stage.redraw(); stage.redraw();
  // For checks and for making the poster: CC.stats(), CC.still()
  window.CC = { stage, S, progress: () => p, stats: () => ({ calls: stage.renderer.info.render.calls, triangles: stage.renderer.info.render.triangles, ratio: stage.ratio }), still: () => { stage.renderer.render(stage.scene, stage.camera); return canvas.toDataURL('image/webp', .9); } };
}
