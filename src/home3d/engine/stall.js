// The Crown Crumb stall, modelled in code. One unit is roughly one foot; small goods are drawn larger so they read.
// createStall(THREE, { RoundedBoxGeometry, mergeGeometries }) returns the parts; index.html decides where they are.
export function createStall(THREE, { RoundedBoxGeometry, mergeGeometries }) {
  // The site's display font, under the name the page loaded it with.
  const DISPLAY = `${getComputedStyle(document.documentElement).getPropertyValue('--font-archivo-black').trim() || '"Archivo Black"'}, Arial Black, sans-serif`;
  const INK = '#1a1020', TOP = 2.72;
  const res = { value: new THREE.Vector2(1, 1) }, night = { value: 0 };
  const v3 = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);

  // ---------- materials ----------
  // Every vertex carries a surface number; one shader turns it into grain, weave, foil, crumb and so on.
  const SURF = { plastic: 0, wood: 1, post: 2, cloth: 3, foil: 4, kraft: 5, cake: 6, cream: 7, steel: 8, gel: 9, stone: 10, frost: 11, dark: 12, gloss: 13 };
  const SURFACE = `
    varying vec3 vLocal, vLN; varying float vS; uniform float uInk, uHot, uNight; uniform vec2 uSpan; uniform mat3 normalMatrix;
    float ccHash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
    vec4 ccNoise(vec3 x) {                     // value in x, slope in yzw
      vec3 i = floor(x), w = fract(x), u = w * w * w * (w * (w * 6. - 15.) + 10.), du = 30. * w * w * (w * (w - 2.) + 1.);
      float a = ccHash(i), b = ccHash(i + vec3(1,0,0)), c = ccHash(i + vec3(0,1,0)), d = ccHash(i + vec3(1,1,0)), e = ccHash(i + vec3(0,0,1)), f = ccHash(i + vec3(1,0,1)), g = ccHash(i + vec3(0,1,1)), h = ccHash(i + 1.);
      float k0 = a, k1 = b - a, k2 = c - a, k3 = e - a, k4 = a - b - c + d, k5 = a - c - e + g, k6 = a - b - e + f, k7 = -a + b + c - d + e - f - g + h;
      return vec4(-1. + 2. * (k0 + k1 * u.x + k2 * u.y + k3 * u.z + k4 * u.x * u.y + k5 * u.y * u.z + k6 * u.z * u.x + k7 * u.x * u.y * u.z),
        2. * du * vec3(k1 + k4 * u.y + k6 * u.z + k7 * u.y * u.z, k2 + k5 * u.z + k4 * u.x + k7 * u.z * u.x, k3 + k6 * u.x + k5 * u.y + k7 * u.x * u.y));
    }`;
  const SURFACE_MAIN = `#include <color_fragment>
    float sRough = .42, sMetal = 0., sGlow = 0., sBump = 0.; vec3 sF = vec3(4.), sSlope = vec3(0.), sP = vLocal, sBase = diffuseColor.rgb; int sid = int(vS + .5);
    if (sid == 1) { sF = vec3(1.5, 15., 15.); sBump = .012; } else if (sid == 2) { sF = vec3(15., 1.5, 15.); sBump = .012; }
    else if (sid == 3) { sF = vec3(1.1); sBump = .011; } else if (sid == 4) { sF = vec3(9.); sBump = .003; } else if (sid == 5) { sF = vec3(4.); sBump = .007; }
    else if (sid == 6) { sF = vec3(24.); sBump = .02; } else if (sid == 7) { sF = vec3(9.); sBump = .006; } else if (sid == 9) { sF = vec3(8.); sBump = .016; }
    else if (sid == 10) { sF = vec3(5.); sBump = .008; } else if (sid == 11) { sF = vec3(4.); sBump = .006; }
    float sW = length(fwidth(sP)) * max(sF.x, max(sF.y, sF.z)), sV = 0.;                    // fine detail fades out before it can shimmer
    vec4 sN = ccNoise(sP * sF + 3.7); float sK = 1. - smoothstep(.35, .9, sW); sV += sN.x * .6 * sK; sSlope += sN.yzw * sF * .6 * sK;
    sK = 1. - smoothstep(.35, .9, sW * 2.7); if (sK > 0.) { sN = ccNoise(sP * sF * 2.7 + 11.3); sV += sN.x * .3 * sK; sSlope += sN.yzw * sF * .81 * sK; }
    sK = 1. - smoothstep(.35, .9, sW * 7.1); if (sK > 0.) { sN = ccNoise(sP * sF * 7.1 + 5.1); sV += sN.x * .16 * sK; sSlope += sN.yzw * sF * 1.1 * sK; }
    if (sid == 1 || sid == 2) { sRough = .46 - sV * .16; diffuseColor.rgb *= mix(.5, 1.34, smoothstep(-.5, .55, sV)); }
    else if (sid == 3) { float q = 118., f = 1. - smoothstep(.5, 1.6, length(fwidth(sP)) * q); vec2 c = vec2(sP.x + sP.z, sP.y + sP.z * .37) * q; sRough = .86; diffuseColor.rgb *= 1. + sV * .05 + sin(c.x) * sin(c.y) * .06 * f; }
    else if (sid == 4) { sRough = .3 + sV * .06; sMetal = .72; sGlow = .2; }
    else if (sid == 5) { sRough = .8; diffuseColor.rgb *= 1. + sV * .16; }
    else if (sid == 6) { sRough = .62; diffuseColor.rgb *= mix(.66, 1.16, smoothstep(-.42, .3, sV)); sGlow = .1; }
    else if (sid == 7) { sRough = .38; sGlow = .13; }
    else if (sid == 8) { sRough = .3; sMetal = .82; }
    else if (sid == 9) { sRough = .14; sGlow = .1; }
    else if (sid == 10) { sRough = .9; vec2 g = abs(fract(sP.xz * vec2(5.5, 5.5)) - .5); diffuseColor.rgb *= 1. + sV * .07; }
    else if (sid == 11) { sRough = .34; sGlow = .16; float d = length(fract(sP.xy * 17. + vec2(step(.5, fract(sP.y * 8.5)) * .5, 0.)) - .5), f = 1. - smoothstep(.3, .9, length(fwidth(sP)) * 17.); if (sP.y > .5) diffuseColor.rgb *= 1. - .28 * f * (1. - smoothstep(.13, .2, d)); }
    else if (sid == 12) sRough = .5; else if (sid == 13) sRough = .12;
    diffuseColor.rgb *= mix(.62, 1., smoothstep(-.02, .2, vLocal.y));                      // items sit in their own soft shade`;
  function fillMaterial() {
    const m = new THREE.MeshStandardMaterial({ vertexColors: true });
    const u = m.userData.u = { uInk: { value: 1 }, uHot: { value: 0 }, uSpan: { value: new THREE.Vector2(0, 1) }, uNight: night };
    m.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, u);
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float aS; varying vec3 vLocal, vLN; varying float vS;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvLocal = position; vLN = normal; vS = aS;');
      s.fragmentShader = s.fragmentShader
        .replace('#include <common>', '#include <common>' + SURFACE)
        .replace('#include <color_fragment>', SURFACE_MAIN)
        .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = clamp(sRough, .05, 1.);')
        .replace('#include <metalnessmap_fragment>', 'float metalnessFactor = sMetal;')
        .replace('#include <normal_fragment_maps>', `if (sBump > 0.) { vec3 o = normalize(vLN), g = sSlope * sBump; normal = normalize(normalMatrix * (o - (g - dot(g, o) * o))) * faceDirection; }`)
        .replace('#include <emissivemap_fragment>', 'totalEmissiveRadiance += diffuseColor.rgb * sGlow * (1. - .7 * uNight);')
        .replace('#include <dithering_fragment>', `#include <dithering_fragment>
          // uInk 0 = blank paper, 1 = full colour. The colour rises from the bottom like paint.
          float h = (vLocal.y - uSpan.x) / max(.001, uSpan.y - uSpan.x);
          float wave = .05 * sin(vLocal.x * 7. + vLocal.z * 5.) + .03 * sin(vLocal.x * 17.);
          float edge = uInk * 1.24 - .12 + wave - h;
          vec3 paper = mix(vec3(.984, .969, .933), vec3(.45, .41, .56), uNight);
          vec3 lime = vec3(.8, 1., 0.);
          gl_FragColor.rgb = edge > 0. ? mix(gl_FragColor.rgb, lime, (1. - smoothstep(0., .05, edge)) * step(uInk, .995)) : paper;
          gl_FragColor.rgb += uHot * .07;`);
    };
    m.customProgramCacheKey = () => 'cc-fill-2';
    return m;
  }
  const outlineMaterial = (px) => new THREE.ShaderMaterial({
    side: THREE.BackSide,
    uniforms: { uPx: { value: px }, uRes: res, uColor: { value: new THREE.Color(INK) } },
    vertexShader: `uniform float uPx; uniform vec2 uRes;
      void main() { vec4 c = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        vec2 n = (projectionMatrix * vec4(normalMatrix * normal, 0.)).xy; float l = length(n);
        c.xy += (l > 1e-4 ? n / l : vec2(0.)) * uPx * 2. / uRes * c.w; gl_Position = c; }`,
    fragmentShader: `uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 1.);
#include <colorspace_fragment>
      }`,
  });
  // Clear plastic: almost nothing face on, bright at the edges, with the reflection of a soft light box and the sky.
  const clearMaterial = (tint = '#ffffff', body = 0.05) => new THREE.ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uTint: { value: new THREE.Color(tint) }, uBody: { value: body }, uFade: { value: 1 }, uNight: night },
    vertexShader: `varying vec3 vN, vV; void main() { vec4 p = modelViewMatrix * vec4(position, 1.); vN = normalMatrix * normal; vV = -p.xyz; gl_Position = projectionMatrix * p; }`,
    fragmentShader: `varying vec3 vN, vV; uniform vec3 uTint; uniform float uBody, uFade, uNight;
      float boxAt(vec2 p, vec2 c, vec2 s) { vec2 d = abs(p - c) - s; return 1. - smoothstep(-.02, .035, max(d.x, d.y)); }
      void main() { vec3 n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n; float d = clamp(dot(n, v), 0., 1.);
        vec3 r = reflect(-v, n); float rim = pow(1. - d, 3.), spark = pow(clamp(dot(r, normalize(vec3(-.45, .75, .55))), 0., 1.), 160.);
        float pane = boxAt(r.xy, vec2(-.52, .42), vec2(.13, .2)) * .5 + boxAt(r.xy, vec2(.62, .3), vec2(.05, .26)) * .26;
        float sky = smoothstep(.1, 1., r.y) * .1, a = uBody + rim * .6 + sky + pane + spark;
        gl_FragColor = vec4(mix(uTint, vec3(1.), clamp(spark + pane, 0., 1.)), clamp(a, 0., .94) * uFade * mix(1., .62, uNight));
#include <colorspace_fragment>
      }`,
  });

  // ---------- geometry helpers ----------
  const M = new THREE.Matrix4(), Q = new THREE.Quaternion(), EU = new THREE.Euler();
  const place = (g, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s = 1) => g.applyMatrix4(M.compose(v3(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), typeof s === 'number' ? v3(s, s, s) : s));
  const box = (w, h, d, r = 0.04, seg = 2) => new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
  const cyl = (a, b, h, n = 20) => new THREE.CylinderGeometry(a, b, h, n);
  const lathe = (pts, n = 24) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
  const tube = (pts, r, n = 24) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => v3(...p))), n, r, 8);
  function tinted(g, color, o = {}) {
    g = g.index ? g.toNonIndexed() : g.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.morphAttributes = {};
    if (o.flat) g.computeVertexNormals();
    const c = new THREE.Color(color), n = g.attributes.position.count, a = new Float32Array(n * 3), p = g.attributes.position, base = c.clone();
    for (let i = 0; i < n; i++) { if (o.paint) o.paint(c.copy(base), p.getX(i), p.getY(i), p.getZ(i)); c.toArray(a, i * 3); }
    g.setAttribute('color', new THREE.BufferAttribute(a, 3));
    g.setAttribute('aS', new THREE.BufferAttribute(new Float32Array(n).fill(SURF[o.s] ?? 0), 1));
    return g;
  }
  // A smooth skin through rows of points, bottom row first. Every row goes round once, from the front to the right.
  function skin(rows, open) {
    const n = rows[0].length, pos = rows.flat(2), idx = [];
    for (let j = 0; j < rows.length - 1; j++) for (let i = 0; i < (open ? n - 1 : n); i++) { const a = j * n + i, b = j * n + (i + 1) % n; idx.push(a, b, b + n, a, b + n, a + n); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
  }
  const round = (n, f) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, [r, y] = f(a); return [Math.sin(a) * r, y, Math.cos(a) * r]; });
  // Points evenly spaced round a rounded rectangle, with the outward direction: [x, z, nx, nz].
  function rectangle(n, w, d, r) {
    const a = w - 2 * r, b = d - 2 * r, q = Math.PI * r / 2, runs = [a, q, b, q, a, q, b, q], all = runs.reduce((x, y) => x + y), X = w / 2 - r, Z = d / 2 - r;
    const mid = [[X, Z, 0], [X, -Z, 1], [-X, -Z, 2], [-X, Z, 3]], from = [[-X, d / 2, 0, 1], [w / 2, Z, 1, 0], [X, -d / 2, 0, -1], [-w / 2, -Z, -1, 0]];
    return Array.from({ length: n }, (_, i) => {
      let s = i / n * all, k = 0; while (s > runs[k]) s -= runs[k++];
      if (k % 2 === 0) { const [x, z, nx, nz] = from[k / 2]; return [x + nz * s, z - nx * s, nx, nz]; }
      const [x, z, t] = mid[(k - 1) / 2], u = Math.PI / 2 * t + s / r, nx = Math.sin(u), nz = Math.cos(u); return [x + nx * r, z + nz * r, nx, nz];
    });
  }
  let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * (seed / 2147483647); };
  const mix = (c, to, t) => c.lerp(new THREE.Color(to), Math.max(0, Math.min(1, t)));

  // ---------- parts ----------
  const parts = [];
  function part(slug, { at = [0, 0, 0], from = [0, 7, 0], spin = [0, 0, 0], px = 2.2, build }) {
    const solid = [], hull = [], clear = [];
    const root = new THREE.Group(), extras = [], proxies = [];
    const kit = {
      add(g, color, o = {}) { solid.push(tinted(g, color, o)); if (!o.noLine) hull.push(tinted(g, INK)); return kit; },
      raw(g) { solid.push(g); hull.push(tinted(g, INK)); return kit; },                          // already coloured
      clear(g) { clear.push(tinted(g, '#fff')); return kit; },
      extra(mesh) { extras.push(mesh); root.add(mesh); return mesh; },
      hit(w, h, d, x = 0, y = h / 2, z = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d)); m.position.set(x, y, z); m.visible = false; proxies.push(m); root.add(m); return kit; },
    };
    build(kit);
    const p = { slug, root, extras, proxies, home: v3(...at), from: v3(...from), spin, lift: 0, ink: 1, show: 1, hop: 0, hot: 0, clears: [] };
    if (solid.length) {
      const g = mergeGeometries(solid); g.computeBoundingBox();
      p.fill = new THREE.Mesh(g, fillMaterial());
      p.fill.material.userData.u.uSpan.value.set(g.boundingBox.min.y, g.boundingBox.max.y);
      p.fill.castShadow = p.fill.receiveShadow = true;
      p.line = new THREE.Mesh(mergeGeometries(hull), outlineMaterial(px));
      p.px = px;
      root.add(p.fill, p.line);
    }
    if (clear.length) { const m = new THREE.Mesh(mergeGeometries(clear), clearMaterial()); m.renderOrder = 3; root.add(m); p.clears.push(m); }
    for (const h of proxies) h.userData.part = p;
    root.position.copy(p.home);
    parts.push(p);
    return p;
  }

  function picture(w, h, W, H, draw, basic = {}) {
    const c = document.createElement('canvas'); c.width = W; c.height = H; draw(c.getContext('2d'), W, H);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16;
    return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: t, transparent: true, toneMapped: false, ...basic }));
  }
  const words = (g, lines, x, y, size, gap, font, color) => { g.fillStyle = color; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${size}px ${font}`; lines.forEach((l, i) => g.fillText(l, x, y + (i - (lines.length - 1) / 2) * gap)); };

  // A four-sided fabric roof. Each side is its own panel, so the seams stay crisp while the cloth sags between them.
  function roof(w, d, rise, ridge = 0, sag = .09) {
    const at = (q, u, t) => {
      const y = rise * Math.pow(t, 1.18), hx = (w / 2) * (1 - t) + ridge * t, hz = (d / 2) * (1 - t), k = u * 2 - 1, dip = sag * Math.sin(Math.PI * u) * Math.sin(Math.PI * Math.min(1, t * 1.05));
      return [[k * hx, y - dip, hz], [hx, y - dip, -k * hz], [-k * hx, y - dip, -hz], [-hx, y - dip, k * hz]][q];
    };
    const panels = [0, 1, 2, 3].map((q) => skin(Array.from({ length: 13 }, (_, j) => Array.from({ length: 25 }, (_, i) => at(q, i / 24, j / 12))), true));
    const outer = mergeGeometries(panels), inner = outer.clone(), a = inner.index.array; for (let i = 0; i < a.length; i += 3) { const s = a[i]; a[i] = a[i + 1]; a[i + 1] = s; }
    inner.translate(0, -.07, 0); inner.computeVertexNormals();
    const seams = [0, 1, 2, 3].map((q) => tube(Array.from({ length: 9 }, (_, j) => at(q, 0, j / 8 * .985)), .028, 20));
    return { outer, inner, seams };
  }

  // ---------- baked goods ----------
  // A pleated foil cup with a rolled rim, 0.4 high at size 1.
  const foilCup = (k, x, y, z, s, color, rim) => {
    k.add(place(skin([0, .02, .2, .37, .4].map((h) => round(168, (a) => [.3 + h * .27 + (h > .01 && h < .39 ? .011 * Math.cos(a * 28) : 0), h]))), x, y, z, 0, 0, 0, s), color, { s: 'foil' });
    k.add(place(new THREE.TorusGeometry(.415, .02, 8, 48).rotateX(Math.PI / 2), x, y + .4 * s, z, 0, 0, 0, s), rim, { s: 'foil' });
  };
  const crumbTop = (k, x, y, z, s, color, high = .16) => k.add(place(skin([0, .25, .5, .72, .88, .97, 1].map((v) => round(40, (a) => [.4 * Math.cos(v * Math.PI / 2) * (1 + .03 * Math.sin(a * 5 + x * 9)), .39 + high * Math.sin(v * Math.PI / 2)]))), x, y, z, 0, 0, 0, s), color, { s: 'cake', noLine: true });
  // Piped frosting: a star nozzle wound round three times.
  const swirl = (k, x, y, z, s, color, tip = '#ffffff') => {
    const turns = 3.1, H = .56, rows = [];
    for (let j = 0; j <= 46; j++) {
      const v = j / 46;
      rows.push(round(72, (a) => {
        const t = v * turns - a / (Math.PI * 2), roll = Math.pow(Math.abs(Math.sin(Math.PI * (t - Math.floor(t)))), .62), R = .375 * Math.pow(1 - v, .78);
        return [R * (.8 + .22 * roll) * (1 + .055 * Math.cos(9 * a + v * 17)) + .002, .44 + H * v + .02 * Math.sin(a + v * 19) * (1 - v)];
      }));
    }
    const top = y + (.44 + H) * s;
    k.add(place(skin(rows), x, y, z, 0, 0, 0, s), color, { s: 'cream', paint: (c, px, py) => mix(c, tip, (py - y) / (top - y) * .5 - .12) });
  };
  const SPRINKLE = ['#ff3d7f', '#ffd23d', '#3cc3e8', '#58b947', '#ffffff', '#ff8a2b'];
  const sprinkles = (k, x, y, z, s, n, colors = SPRINKLE) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.08, .68), r = .37 * Math.pow(1 - v, .78) * 1.0; k.add(place(new THREE.CapsuleGeometry(.013, .05, 2, 6), x + Math.sin(a) * r * s, y + (.46 + v * .56) * s, z + Math.cos(a) * r * s, rnd(0, 3), rnd(0, 3), rnd(0, 3), s * 1.1), colors[i % colors.length], { s: 'gloss', noLine: true }); } };
  const cherry = (k, x, y, z, s, color = '#c4122f') => { k.add(place(new THREE.SphereGeometry(.1, 20, 14), x, y + 1.03 * s, z, 0, 0, 0, s), color, { s: 'gloss' }); k.add(tube([[x, y + 1.1 * s, z], [x + .02 * s, y + 1.2 * s, z], [x + .07 * s, y + 1.28 * s, z]], .011 * s, 8), '#4c6b1f', { noLine: true }); };
  const flakes = (k, x, y, z, s, n, color) => { for (let i = 0; i < n; i++) { const a = rnd(0, 6.28), v = rnd(.02, .6), r = .38 * Math.pow(1 - v, .78); k.add(place(box(.09, .018, .035, .006, 1), x + Math.sin(a) * r * s, y + (.46 + v * .56) * s, z + Math.cos(a) * r * s, rnd(0, 3), rnd(0, 3), rnd(0, 3), s), color, { s: 'cake', noLine: true }); } };
  const TOPS = { cherry, sprinkles: (k, x, y, z, s) => sprinkles(k, x, y, z, s, 16), coconut: (k, x, y, z, s) => flakes(k, x, y, z, s, 26, '#fff8ea'), choc: (k, x, y, z, s) => { flakes(k, x, y, z, s, 16, '#4a2413'); cherry(k, x, y - .03, z, s * .96, '#3d1a0e'); }, gold: (k, x, y, z, s) => { sprinkles(k, x, y, z, s, 12, ['#ffcf4d', '#fff2c2']); cherry(k, x, y, z, s * .98, '#ffc832'); } };
  const cupcake = (k, x, y, z, s, { cup, rim = '#f0bf55', cake = '#b9722f', ice, tip, top }) => { foilCup(k, x, y, z, s, cup, rim); crumbTop(k, x, y, z, s, cake); swirl(k, x, y, z, s, ice, tip); TOPS[top]?.(k, x, y, z, s); };
  const domeLid = (k, x, y, z, r, h) => {
    k.clear(place(lathe([[r * 1.09, 0], [r * 1.09, .012], [r, .016], ...Array.from({ length: 15 }, (_, i) => { const a = i / 14 * Math.PI / 2; return [r * Math.cos(a), h * (.42 + .58 * Math.sin(a))]; })], 48), x, y, z));
    k.clear(place(new THREE.TorusGeometry(r * 1.08, .012, 6, 48).rotateX(Math.PI / 2), x, y + .01, z));
  };
  const cookie = (k, put, r, color) => {
    k.add(put(skin([[.96, -.2], [1, 0], [.95, .16], [.7, .26], [.35, .3], [0, .31]].map(([q, h]) => round(28, (a) => [r * q * (1 + .035 * Math.sin(a * 3 + r * 40)), h * r])).map((row) => row)).rotateX(Math.PI / 2), 0, 0, 0), color, { s: 'cake', noLine: true });
    for (let i = 0; i < 6; i++) { const a = i * 1.05 + r * 20, q = i ? .62 : .1; k.add(put(new THREE.SphereGeometry(r * .15, 8, 6), Math.sin(a) * r * q, Math.cos(a) * r * q, r * .27), '#3a1b10', { s: 'gloss', noLine: true }); }
  };

  // Table under the cloth. For show: it is not a Crown Crumb product.
  part('table', { from: [0, 5, -2], spin: [0, .5, 0], build(k) {
    k.add(place(box(6, .16, 2.3, .06), 0, TOP - .14, 0), '#efeae0');
    for (const x of [-2.6, 2.6]) for (const z of [-.9, .9]) { k.add(place(cyl(.06, .06, 2.5, 20), x, 1.25, z), '#b4b0bd', { s: 'steel' }); k.add(place(cyl(.085, .09, .1, 20), x, .05, z), '#26212c', { s: 'dark' }); }
    for (const x of [-2.6, 2.6]) k.add(place(cyl(.045, .045, 1.8, 16), x, .5, 0, Math.PI / 2), '#b4b0bd', { s: 'steel' });
  } });

  part('table-cloth', { from: [0, 5.5, 0], build(k) {
    const W = 6.2, D = 2.5, H = TOP - .02, N = 256, R = 26, L = N / 4, rows = [], hem = [];
    for (let j = 0; j <= R; j++) { const row = []; for (let i = 0; i < N; i++) {
      const q = Math.floor(i / L), f = (i % L) / L, a = [[-1, 1], [1, 1], [1, -1], [-1, -1]][q], b = [[1, 1], [1, -1], [-1, -1], [-1, 1]][q];
      const x = a[0] + (b[0] - a[0]) * f, z = a[1] + (b[1] - a[1]) * f;
      const arch = Math.pow(Math.sin(Math.PI * f), .75), t = 1 - j / R, long = q % 2 === 0, low = arch * H * (long ? .52 : .4) + .02;
      let pull = 1 - .07 * Math.sin(Math.PI * t) * arch - .035 * t * arch;           // the stretch pulls the sides in
      const corner = Math.pow(Math.abs(f * 2 - 1), 5), far = Math.min(f, 1 - f) * L;  // tension folds fan out from each foot
      pull -= .012 * corner * Math.sin(far * 1.05 - t * 5) * Math.sin(Math.PI * Math.min(1, t * 1.1));
      const y = H - (H - low) * t; row.push([x * W / 2 * (long ? 1 : pull), y, z * D / 2 * (long ? pull : 1)]);
    } rows.push(row); if (!j) hem.push(...row); }
    k.add(skin(rows), '#ffffff', { s: 'cloth' }); k.add(place(box(W + .02, .1, D + .02, .05, 5), 0, H - .03, 0), '#ffffff', { s: 'cloth' });
    for (let q = 0; q < 4; q++) k.add(tube([...hem.slice(q * L, (q + 1) * L), hem[((q + 1) * L) % N]].filter((_, i) => i % 4 === 0), .02, 64), '#e4e0ea', { s: 'cloth', noLine: true });
    k.hit(W, H, D);
  } });

  // A hanging strip of tent cloth with a stitched hem.
  const valance = (len, h, wave = .02) => skin([[0, 0], [.02, 0], [.5, 0], [.96, 0], [1, -.03]].map(([v, o]) => Array.from({ length: 97 }, (_, i) => { const u = i / 96; return [(u - .5) * len, v * h, o + wave * (1 - v) * Math.sin(u * len * 5.2)]; })), true);
  part('popup-canopy-tent', { from: [0, 8, 0], spin: [0, .35, 0], px: 2.6, build(k) {
    const blue = '#2350e6', W = 8.6, D = 5.6, H = 6.9, steel = '#a9a5b6';
    for (const x of [-1, 1]) for (const z of [-1, 1]) {
      const X = x * W / 2 * .97, Z = z * D / 2 * .97;
      k.add(place(box(.17, H * .56, .17, .025, 3), X, H * .72, Z), steel, { s: 'steel' }); k.add(place(box(.125, H * .5, .125, .02, 3), X, H * .25, Z), '#c3bfce', { s: 'steel' });
      k.add(place(box(.22, .2, .22, .03, 3), X, H * .455, Z), '#26212c', { s: 'dark' }); k.add(place(cyl(.035, .035, .28, 14), X, H * .455, Z, Math.PI / 2), '#c3bfce', { s: 'steel', noLine: true });
      k.add(place(box(.4, .05, .4, .02), X, .025, Z), steel, { s: 'steel' });
      k.add(place(box(.27, .3, .27, .05, 3), X, H - .42, Z), '#26212c', { s: 'dark' });
      for (const s of [-1, 1]) {                                                                          // the two halves of a sandbag
        k.add(place(skin([[0, .8], [.03, .97], [.2, 1.03], [.42, .98], [.56, .82], [.6, .6], [.61, .02]].map(([y, q]) => rectangle(44, .24 * q + .02, .46 * q, .1 * q).map(([a, b]) => [a, y, b]))), X + s * .16, .05, Z), '#2b2533', { s: 'cloth' });
        k.add(place(box(.05, .62, .48, .015), X + s * .16, .34, Z), '#3f3849', { s: 'cloth', noLine: true });
      }
      k.add(place(box(.4, .05, .1, .02), X, .6, Z), '#3f3849', { s: 'cloth' });
    }
    // folding truss under the edge
    for (const z of [-1, 1]) for (let i = 0; i < 4; i++) for (const s of [-1, 1]) k.add(place(box(W * .97 / 4 + .04, .05, .035, .01), -W * .485 + (i + .5) * W * .97 / 4, H - .42, z * D / 2 * .955 + s * .025, 0, 0, s * .15), '#c3bfce', { s: 'steel', noLine: true });
    for (const x of [-1, 1]) for (let i = 0; i < 3; i++) for (const s of [-1, 1]) k.add(place(box(.035, .05, D * .97 / 3 + .04, .01), x * W / 2 * .955 + s * .025, H - .42, -D * .485 + (i + .5) * D * .97 / 3, s * .17), '#c3bfce', { s: 'steel', noLine: true });
    const r = roof(W + .2, D + .2, 2.3);
    k.add(place(r.outer, 0, H + .1, 0), blue, { s: 'cloth' }); k.add(place(r.inner, 0, H + .1, 0), '#1d3fb8', { s: 'cloth', noLine: true });
    for (const s of r.seams) k.add(place(s, 0, H + .1, 0), '#1a3cc0', { s: 'cloth', noLine: true });
    k.add(place(new THREE.SphereGeometry(.09, 20, 14), 0, H + 2.4, 0), '#26212c', { s: 'dark' });
    for (const z of [-1, 1]) { k.add(place(box(W + .24, .62, .05, .024, 3), 0, H - .18, z * (D + .2) / 2), blue, { s: 'cloth' }); k.add(place(valance(W + .2, .6), 0, H - .485, z * ((D + .2) / 2 + .052), 0, z < 0 ? Math.PI : 0), '#2c5bf2', { s: 'cloth', noLine: true }); }
    for (const x of [-1, 1]) { k.add(place(box(.05, .62, D + .2, .024, 3), x * (W + .2) / 2, H - .18, 0), '#2048d4', { s: 'cloth' }); k.add(place(valance(D + .16, .6), x * ((W + .2) / 2 + .052), H - .485, 0, 0, x * Math.PI / 2), '#2450e0', { s: 'cloth', noLine: true }); }
    for (const z of [-1, 1]) for (const y of [-.42, .06]) k.add(place(box(W + .26, .014, .012, .005, 1), 0, H - .02 + y, z * ((D + .2) / 2 + .078)), '#5d83ff', { s: 'cloth', noLine: true });
    k.hit(W, 2.6, D, 0, H + .9, 0);
  } });

  part('popup-canopy-tent-10x30', { at: [0, 0, -7.4], from: [0, 9, -4], px: 2.2, build(k) {
    const W = 17, D = 4.4, H = 5.6, r = roof(W + .3, D + .3, 2, W / 2 - 2.6, .07);
    k.add(place(r.outer, 0, H, 0), '#ffffff', { s: 'cloth' }); k.add(place(r.inner, 0, H, 0), '#d8d3e4', { s: 'cloth', noLine: true });
    for (const s of r.seams) k.add(place(s, 0, H, 0), '#dcd7e8', { s: 'cloth', noLine: true });
    for (const z of [-1, 1]) k.add(place(box(W + .3, .5, .08, .03), 0, H - .2, z * (D + .3) / 2), '#f6f3fb', { s: 'cloth' });
    k.add(place(box(W, H - .2, .1, .03), 0, H / 2, -D / 2), '#efeaf7', { s: 'cloth' });
    for (let i = 0; i < 6; i++) {
      const arch = (a, top) => { const s = new THREE.Shape(); s.moveTo(-a, 0); s.lineTo(a, 0); s.lineTo(a, top); s.absarc(0, top, a, 0, Math.PI); s.closePath(); return s; }, x = -W / 2 + 1.42 + i * 2.83;
      k.add(place(new THREE.ExtrudeGeometry(arch(.8, 1.7), { depth: .05, bevelEnabled: false, curveSegments: 24 }), x, 1.72, -D / 2 + .05), '#ffffff');
      k.add(place(new THREE.ExtrudeGeometry(arch(.7, 1.7), { depth: .06, bevelEnabled: false, curveSegments: 24 }), x, 1.8, -D / 2 + .06), '#8cc9ec', { s: 'gloss' });
      k.add(place(box(1.4, .04, .02, .008), x, 2.7, -D / 2 + .125), '#ffffff', { noLine: true }); k.add(place(box(.04, 2.38, .02, .008), x, 2.98, -D / 2 + .125), '#ffffff', { noLine: true });
    }
    for (let i = 0; i <= 6; i++) { k.add(place(box(.13, H, .13, .03), -W / 2 + i * W / 6, H / 2, D / 2), '#e9e6f0', { s: 'steel' }); k.add(place(box(.3, .04, .3, .015), -W / 2 + i * W / 6, .02, D / 2), '#c3bfce', { s: 'steel' }); }
    k.hit(W, H + 2, D);
  } });

  // ---------- display and treats ----------
  const RX = .25, TIERS = [[.52, .36], [-.06, .78], [-.64, 1.2]];
  const risers = part('wooden-display-risers', { at: [RX, TOP, 0], from: [0, 5, 2], spin: [.6, 0, 0], build(k) {
    TIERS.forEach(([z, h], i) => {
      const w = 3.1 + i * .12;
      for (const s of [-1, 0, 1]) k.add(place(box(w, .09, .182, .014, 3), 0, h - .045, z + s * .187), ['#8a4d27', '#7d4422', '#935430'][s + 1], { s: 'wood' });      // three planks
      for (const x of [-1, 1]) { k.add(place(box(.09, h - .09, .5, .016, 3), x * (w / 2 - .07), (h - .09) / 2, z), '#74401f', { s: 'post' }); for (const s of [-1, 1]) k.add(place(cyl(.014, .014, .01, 12), x * (w / 2 - .07), h + .002, z + s * .187), '#c9a15a', { s: 'steel', noLine: true }); }
      k.add(place(box(w - .22, .1, .03, .01, 2), 0, h - .15, z + .22), '#6b3a1c', { s: 'wood' });
    });
    k.hit(3.4, .5, 1.8, 0, .25, .1);
  } });
  { // The clear acrylic set shares the same slug: index.html swaps the two.
    const g = [], l = [];
    TIERS.forEach(([z, h], i) => { const w = 3.1 + i * .12; for (const b of [place(box(w, .08, .56, .03), 0, h - .04, z), place(box(.07, h, .56, .03), -w / 2, h / 2, z), place(box(.07, h, .56, .03), w / 2, h / 2, z)]) { g.push(tinted(b, '#fff')); l.push(tinted(b, INK)); } });
    const glass = new THREE.Mesh(mergeGeometries(g), clearMaterial('#e6f3ff', .3)); glass.renderOrder = 2;
    const line = new THREE.Mesh(mergeGeometries(l), outlineMaterial(1.5));
    risers.acrylic = new THREE.Group(); risers.acrylic.add(line, glass); risers.acrylic.visible = false; risers.acrylicGlass = glass; risers.root.add(risers.acrylic);
  }
  const onTier = (i, slug, o) => { const p = part(slug, { ...o, at: [RX, TOP, TIERS[i][0]] }); p.lift = TIERS[i][1]; return p; };

  onTier(2, 'dome-containers', { from: [0, 5, 0], spin: [0, 2, 0], px: 1.8, build(k) {
    [['#fff0cf', 'gold'], ['#ff93bf', 'sprinkles'], ['#cfe86a', 'coconut'], ['#fff6ec', 'cherry'], ['#bfaef0', 'sprinkles']].forEach(([ice, top], i) => {
      const x = -1.24 + i * .62;
      k.add(place(lathe([[0, 0], [.25, 0], [.27, .012], [.285, .07], [.302, .078], [.302, .092], [.27, .092], [.262, .075], [0, .075]], 56), x, 0, 0), '#f0b94a', { s: 'foil' });
      cupcake(k, x, .08, 0, .46, { cup: '#fff1f4', rim: '#f3d9c9', ice, top }); domeLid(k, x, .08, 0, .265, .68);
    });
    k.hit(3.2, .8, .6);
  } });
  onTier(1, 'cupcake-baking-cups', { from: [0, 5, 1], spin: [0, -2, 0], px: 1.8, build(k) {
    [['#2b2430', '#cdeeb8', 'coconut'], ['#e9b448', '#ff93bf', 'sprinkles'], ['#2b2430', '#d9ccff', 'choc'], ['#c5202f', '#fff3e0', 'cherry'], ['#e9b448', '#ffe9a8', 'choc']].forEach(([cup, ice, top], i) => cupcake(k, -1.2 + i * .6, 0, 0, .56, { cup, ice, top }));
    k.hit(3.1, .5, .56);
  } });
  onTier(0, 'mini-loaf-tins-with-lids', { from: [0, 5, 2], px: 1.8, build(k) {
    [['#2a2430', '#a31d2b', 'drip'], ['#e6b045', '#a9642b', 'nuts'], ['#2a2430', '#c98a3f', 'coconut']].forEach(([tin, cake, top], i) => {
      const x = -1.02 + i * 1.02, wall = (h, w, d, r, rib) => rectangle(224, w, d, r).map(([a, b, nx, nz], j) => { const q = rib * Math.cos(j / 224 * Math.PI * 2 * 56); return [a + nx * q, h, b + nz * q]; });
      k.add(place(skin([wall(0, .7, .28, .07, 0), wall(.015, .74, .32, .08, .004), wall(.1, .78, .36, .09, .006), wall(.185, .81, .39, .1, .005), wall(.2, .87, .45, .11, 0), wall(.215, .87, .45, .11, 0), wall(.215, .81, .39, .1, 0), wall(.17, .79, .37, .1, 0)]), x, 0, 0), tin, { s: 'foil' });
      k.add(place(skin([[.17, 1], [.24, .985], [.275, .9], [.3, .7], [.312, .4], [.315, 0]].map(([h, q]) => rectangle(64, .78 * Math.max(q, .02), .36 * Math.max(q, .02), .1 * Math.max(q, .02)).map(([a, b]) => [a, h + .008 * Math.sin(a * 21) * Math.cos(b * 17) * q, b]))), x, 0, 0), cake, { s: 'cake', noLine: true, paint: (c, px, py) => mix(c, '#5c2a10', i ? (py - .26) * 5 : 0) });
      if (top === 'drip') { const line = []; for (let j = 0; j <= 22; j++) line.push([x - .34 + j * .031, .312 - Math.pow(j / 11 - 1, 2) * .02, j % 2 ? .12 : -.12]); k.add(tube(line, .015, 110), '#fff8ee', { s: 'cream', noLine: true }); for (const j of [-1, 0, 1]) k.add(place(new THREE.SphereGeometry(.045, 14, 10), x + j * .2, .335, 0), '#c4122f', { s: 'gloss', noLine: true }); }
      if (top === 'nuts') for (let j = 0; j < 9; j++) k.add(place(new THREE.SphereGeometry(.045, 10, 8), x - .3 + j * .075, .315, (j % 3 - 1) * .08, 0, j, 0, v3(1.25, .55, .8)), j % 2 ? '#7a431c' : '#94572a', { s: 'cake', noLine: true });
      if (top === 'coconut') for (let j = 0; j < 40; j++) k.add(place(box(.05, .009, .016, .004, 1), x + rnd(-.32, .32), .318, rnd(-.12, .12), rnd(-.5, .5), rnd(0, 3), rnd(-.5, .5)), '#fff6e4', { s: 'cake', noLine: true });
      const lid = (h, w, d, r) => rectangle(64, w, d, r).map(([a, b]) => [a, h, b]); k.clear(place(skin([lid(.215, .885, .465, .11), lid(.235, .885, .465, .11), lid(.24, .84, .42, .1), lid(.37, .8, .38, .1), lid(.395, .74, .32, .09), lid(.4, .3, .1, .04), lid(.4, .01, .01, .004)]), x, 0, 0));
      k.add(place(box(.075, .2, .012, .004), x, .3, .222, -.1), '#221c28', { noLine: true }); k.add(place(cyl(.065, .065, .014, 28), x, .31, .23, Math.PI / 2 - .1), '#e6b045', { s: 'foil', noLine: true });
    });
    k.hit(3, .5, .5);
  } });

  // A paper bag: square at the base, side folds drawn in, flat at the top. face(y) is how far forward its front is.
  const bagSkin = (w, h, d, pinch, fold = .05) => {
    const deep = (t) => d * (1 - pinch * smoothTo(t)), rows = [];
    for (let j = 0; j <= 24; j++) { const t = j / 24, D = deep(t); rows.push(rectangle(112, w * (1 - .02 * t), D, Math.min(.03, D / 3)).map(([x, z, nx, nz]) => { const side = Math.pow(Math.abs(nx), 6) * Math.max(0, 1 - Math.abs(z) / (D / 2)); return [x - nx * side * fold * 2.2 * t + nx * .006 * Math.sin(t * 19 + z * 9), t * h, z + nz * (.012 * Math.sin(x * 9 + t * 7) * t + .008 * Math.sin(t * 23 + x * 5))]; })); }
    rows.push(rows[24].map(([x, y]) => [x * .98, y, 0])); return { g: skin(rows), face: (y) => deep(y / h) / 2 };
  };
  const smoothTo = (t) => { const q = Math.min(1, Math.max(0, t * 1.12 - .06)); return q * q * (3 - 2 * q); };
  part('bakery-bags-with-window', { at: [-2.28, TOP, -.35], from: [-4, 4, 0], spin: [0, 1.5, .4], px: 1.9, build(k) {
    [[-.38, -.2, 1.18, .74, .15, 'loaf'], [.36, -.28, 1, .66, -.12, 'cookies'], [-.05, .36, .78, .56, .05, 'cookies']].forEach(([x, z, h, w, ry, what]) => {
      const put = (g, dx, dy, dz) => { place(g, dx, dy, dz); return place(g, x, 0, z, 0, ry); }, b = bagSkin(w, h, w * .58, .74), kraft = '#d3a162';
      k.add(put(b.g, 0, 0, 0), kraft, { s: 'kraft' });
      for (const [y, d] of [[.015, .1], [-.075, .075]]) k.add(put(box(w * 1.01, .1, d, .025, 4), 0, h + y, 0), y > 0 ? '#c8955a' : '#bd8a4f', { s: 'kraft' });                    // rolled top
      for (const s of [-1, 1]) k.add(put(box(.05, .035, .12, .01), s * w * .5, h + .01, 0), '#b98d3e', { s: 'steel', noLine: true });
      // the window leans with the front of the bag
      const wy = h * .36, wh = h * .56, ww = w * .66, lean = -Math.atan2(b.face(wy - wh / 2) - b.face(wy + wh / 2), wh), front = (g, dx, dy, dz) => { place(g, dx, dy, dz); place(g, 0, wy, b.face(wy) + .004, lean); return put(g, 0, 0, 0); };
      k.add(front(box(ww + .05, wh + .05, .02, .009, 3), 0, 0, 0), '#e2b67c', { s: 'kraft' }); k.add(front(box(ww, wh, .02, .009, 3), 0, 0, .006), '#5b3216', { s: 'kraft', noLine: true });
      if (what === 'loaf') {
        const s = new THREE.Shape(), a = ww * .43, c = wh * .4; s.moveTo(-a * .86, -c); s.lineTo(a * .86, -c); s.quadraticCurveTo(a * .92, 0, a * .9, c * .3); s.bezierCurveTo(a * 1.25, c * .8, a * .6, c * 1.12, 0, c * 1.08); s.bezierCurveTo(-a * .6, c * 1.12, -a * 1.25, c * .8, -a * .9, c * .3); s.quadraticCurveTo(-a * .92, 0, -a * .86, -c);
        k.add(front(new THREE.ExtrudeGeometry(s, { depth: .02, bevelSize: .012, bevelThickness: .012, bevelSegments: 3, curveSegments: 16 }), 0, -.01, .01), '#9c5a22', { s: 'cake', noLine: true });
        k.add(front(new THREE.ExtrudeGeometry(s, { depth: .02, bevelSize: .004, bevelThickness: .006, bevelSegments: 2, curveSegments: 16 }).scale(.87, .88, 1), 0, -.012, .032), '#f1d29a', { s: 'cake', noLine: true });
      } else { const r = ww * .23; [[-.5, -.68], [.5, -.62], [-.46, .02], [.52, .1], [0, .72]].forEach(([a, c], i) => cookie(k, (g, dx, dy, dz) => front(g, a * ww * .48 + dx, c * wh * .42 + dy, .016 + (i % 2) * .012 + dz), r, i % 2 ? '#c98743' : '#d79a55')); }
      k.clear(front(box(ww, wh, .012, .005, 3), 0, 0, .085));
    });
    k.hit(1.5, 1.3, 1.2);
  } });
  part('handmade-sealed-bags', { at: [2.42, TOP, .62], from: [4, 4, 1], spin: [0, -1.5, -.3], px: 1.9, build(k) {
    [[-.36, .12, -.1], [.3, .16, .12], [0, -.34, 0]].forEach(([x, z, ry], i) => {
      const put = (g, dx, dy, dz) => { place(g, dx, dy, dz); return place(g, x, 0, z, 0, ry); }, h = .8, b = bagSkin(.56, h, .42, .84), ice = ['#ff8a2b', '#58b6e8', '#ff6fa8'][i];
      // frosted plastic: the treat inside shows through as a soft blur
      const blur = (c, px, py) => { const dx = px / .2, lo = Math.exp(-dx * dx * 1.6 - Math.pow((py - .13) / .12, 4)), hi = Math.exp(-dx * dx * 2 - Math.pow((py - .32) / .13, 2)); mix(c, '#b8763a', lo * .55); mix(c, ice, hi * .72); };
      const body = tinted(b.g, '#f7f4fb', { s: 'frost', paint: blur }); k.raw(place(body, x, 0, z, 0, ry));
      k.add(put(box(.57, .15, .045, .02, 3), 0, h - .02, .012), '#ece8f3', { s: 'frost' });
      const label = (gg, dx, dy, dz) => { place(gg, dx, dy, dz); return put(gg, 0, 0, 0); }, fy = b.face(.6) + .022;
      k.add(label(cyl(.125, .125, .014, 40).rotateX(Math.PI / 2).scale(1, .78, 1), 0, .66, fy), '#1c1722', { s: 'dark', noLine: true }); k.add(label(new THREE.TorusGeometry(.105, .004, 6, 40).scale(1, .75, 1), 0, .66, fy + .009), '#ffffff', { noLine: true });
      k.add(label(box(.11, .012, .006, .002, 1), 0, .678, fy + .008), '#ffffff', { noLine: true }); k.add(label(box(.075, .012, .006, .002, 1), 0, .645, fy + .008), '#ffffff', { noLine: true });
      const strap = tube([[0, .6, b.face(.6) + .02], [0, .45, b.face(.45) + .014], [0, .3, b.face(.3) + .014], [0, .22, b.face(.22) + .012]].map(([a, c, d]) => [a, c, d]), .016, 20).scale(1.5, 1, 1);
      k.add(put(strap, 0, 0, 0), '#1c1722', { s: 'dark', noLine: true }); k.add(label(cyl(.045, .045, .014, 28).rotateX(Math.PI / 2), 0, .2, b.face(.2) + .012), '#1c1722', { s: 'dark', noLine: true });
    });
    k.hit(1.3, .95, .9);
  } });

  // ---------- signs ----------
  const plaque = (w, h) => { const s = new THREE.Shape(), a = w / 2, b = h / 2, c = .11 * w; s.moveTo(-a + c, -b); s.lineTo(a - c, -b); s.quadraticCurveTo(a - c, -b + c, a, -b + c); s.lineTo(a, b - c); s.quadraticCurveTo(a - c, b - c, a - c, b); s.lineTo(-a + c, b); s.quadraticCurveTo(-a + c, b - c, -a, b - c); s.lineTo(-a, -b + c); s.quadraticCurveTo(-a + c, -b + c, -a + c, -b); return s; };
  part('mini-chalkboard-stands', { at: [0, TOP, 0], from: [0, 4, 3], px: 1.8, build(k) {
    [['RUM CAKE', -1.55, .98, .95, .12], ['GIZZADA', -.3, 1.02, .72, -.08], ['BANANA', 1.22, 1, .88, -.1, 'BREAD'], ['COCO', 2.95, -.02, 1.3, -.25, 'BREAD']].forEach(([a, x, z, h, ry, b]) => {
      k.add(place(lathe([[0, 0], [.16, 0], [.165, .02], [.15, .05], [.11, .065], [.04, .075], [0, .075]], 40), x, 0, z), '#d8ab74', { s: 'wood' }); k.add(place(cyl(.024, .024, h, 16), x, h / 2, z), '#dcb27c', { s: 'post' });
      k.add(place(new THREE.ExtrudeGeometry(plaque(.84, .56), { depth: .03, bevelSize: .008, bevelThickness: .008, bevelSegments: 3, curveSegments: 12 }), x, h + .16, z, 0, ry), '#deb27a', { s: 'wood' });
      const t = k.extra(picture(.76, .48, 1024, 648, (g, W, H) => {
        const e = W / .76, w = .74 * e, q = .46 * e, c = .11 * w, X = (W - w) / 2, Y = (H - q) / 2;                       // the black board, same outline as the frame
        g.beginPath(); g.moveTo(X + c, Y); g.lineTo(X + w - c, Y); g.quadraticCurveTo(X + w - c, Y + c, X + w, Y + c); g.lineTo(X + w, Y + q - c); g.quadraticCurveTo(X + w - c, Y + q - c, X + w - c, Y + q); g.lineTo(X + c, Y + q); g.quadraticCurveTo(X + c, Y + q - c, X, Y + q - c); g.lineTo(X, Y + c); g.quadraticCurveTo(X + c, Y + c, X + c, Y); g.closePath(); g.fillStyle = '#1b1a1e'; g.fill(); g.save(); g.clip();
        for (let i = 0; i < 26; i++) { g.save(); g.translate(rnd(0, W), rnd(0, H)); g.rotate(rnd(-.5, .2)); g.fillStyle = `rgba(255,255,255,${rnd(.008, .03)})`; g.fillRect(-220, -26, 440, rnd(12, 60)); g.restore(); }      // wiped chalk
        g.strokeStyle = 'rgba(204,255,0,.75)'; g.lineWidth = 5; g.lineCap = 'round'; g.beginPath(); g.moveTo(W * .3, H * .8); g.quadraticCurveTo(W * .5, H * .86, W * .7, H * .79); g.stroke();
        const l = document.createElement('canvas'); l.width = W; l.height = H; const q2 = l.getContext('2d'); words(q2, b ? [a, b] : [a], W / 2, H * (b ? .47 : .5), b ? 178 : a.length > 7 ? 160 : 172, 176, DISPLAY, '#fffaf0');
        q2.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 5200; i++) { q2.fillStyle = `rgba(0,0,0,${rnd(.1, .5)})`; q2.fillRect(rnd(0, W), rnd(0, H), rnd(1, 5), rnd(1, 3)); } g.drawImage(l, 0, 0); g.restore();
      }));
      t.position.set(x + Math.sin(ry) * .042, h + .16, z + Math.cos(ry) * .042); t.rotation.y = ry; t.userData.fades = true;
    });
    k.hit(3.6, 1.1, .3, -.1, .55, 1); k.hit(.8, 1.7, .3, 2.95, .85, -.02);
  } });
  part('chalk-markers', { at: [-2.45, TOP, .82], from: [-4, 3, 3], spin: [0, 3, 0], px: 1.6, build(k) {
    '#ffffff #ffd23d #ff9b3d #ff5da2 #e0263c #a5602c #9a86d9 #4b2e83 #2a55e8 #3cc3e8 #58b947 #ccff00'.split(' ').forEach((c, i) => {
      const x = -.52 + i * .095, y = .046, pen = (pts, z) => place(lathe(pts, 24), x, y, z, Math.PI / 2);
      k.add(pen([[0, 0], [.034, 0], [.043, .012], [.045, .04], [.045, .6], [.04, .62], [0, .62]], -.31), '#fbf9ff', { s: 'gloss' }); k.add(pen([[.0455, .5], [.0462, .5], [.0462, .56], [.0455, .56]], -.31), c, { s: 'gloss', noLine: true });
      k.add(pen([[0, 0], [.047, 0], [.05, .01], [.05, .17], [.046, .21], [.036, .235], [0, .24]], .13), c, { s: 'gloss' }); k.add(place(box(.018, .02, .2, .006), x, y + .052, .22), c, { s: 'gloss', noLine: true });
      k.add(place(box(.03, .004, .2, .001, 1), x, y + .0445, -.1), c, { noLine: true });
    });
    k.hit(1.2, .35, .8);
  } });
  part('adjustable-pedestal-stand', { at: [-4.95, 0, 2.2], from: [-6, 3, 2], spin: [0, 2, 0], build(k) {
    k.add(place(lathe([[0, 0], [.6, 0], [.61, .03], [.58, .09], [.5, .12], [.12, .14], [.1, .2], [0, .2]], 72), 0, 0, 0), '#2a2530', { s: 'steel' });
    k.add(place(cyl(.075, .075, 2.1, 28), 0, 1.2, 0), '#2a2530', { s: 'steel' }); k.add(place(cyl(.055, .055, 1.3, 28), 0, 2.75, 0), '#4a4453', { s: 'steel' }); k.add(place(cyl(.1, .1, .26, 28), 0, 2.2, 0), '#17131b', { s: 'dark' }); k.add(place(cyl(.05, .05, .16, 20), .13, 2.2, 0, 0, 0, Math.PI / 2), '#17131b', { s: 'dark' });
    k.add(place(box(1.5, 2, .09, .05, 5), 0, 4.1, -.01, -.12), '#2a2530', { s: 'steel' });
    for (const [w, h, x, y] of [[1.5, .1, 0, .95], [1.5, .1, 0, -.95], [.1, 2, .7, 0], [.1, 2, -.7, 0]]) k.add(place(place(box(w, h, .06, .025, 4), x, y, .05), 0, 4.1, 0, -.12), '#38323f', { s: 'steel', noLine: true });       // snap frame
    const s = k.extra(picture(1.32, 1.82, 1056, 1456, (g, W, H) => {
      const bg = g.createLinearGradient(0, 0, W, H); bg.addColorStop(0, '#ff6fb0'); bg.addColorStop(1, '#f0428c'); g.fillStyle = bg; g.fillRect(0, 0, W, H);
      g.save(); g.translate(W / 2, 985); for (let i = 0; i < 24; i++) { g.rotate(Math.PI / 12); g.fillStyle = 'rgba(255,255,255,.09)'; g.beginPath(); g.moveTo(0, 0); g.lineTo(-90, -1400); g.lineTo(90, -1400); g.fill(); } g.restore();
      g.fillStyle = 'rgba(80,0,40,.25)'; g.beginPath(); g.arc(W / 2 + 12, 1002, 322, 0, 7); g.fill(); g.fillStyle = '#ccff00'; g.beginPath(); for (let i = 0; i < 72; i++) { const a = i / 72 * 6.2832, r = i % 2 ? 322 : 300; g.lineTo(W / 2 + Math.cos(a) * r, 985 + Math.sin(a) * r); } g.fill();
      g.strokeStyle = INK; g.lineWidth = 7; g.beginPath(); g.arc(W / 2, 985, 272, 0, 7); g.stroke();
      const F = DISPLAY; words(g, ['FRESH', 'BAKED'], W / 2 + 8, 358, 250, 246, F, 'rgba(80,0,40,.3)'); words(g, ['FRESH', 'BAKED'], W / 2, 350, 250, 246, F, '#ffffff'); words(g, ['OPEN', 'NOW'], W / 2, 990, 162, 160, F, INK);
    }));
    s.position.set(0, 4.1 + .008, .052); s.rotation.x = -.12; s.userData.fades = true;
    k.clear(place(box(1.36, 1.86, .006, .002, 1), 0, 4.11, .064, -.12));
    k.hit(1.5, 5.1, .9);
  } });
  part('digital-signage-display', { at: [2.45, TOP, -.45], from: [4, 5, 0], spin: [0, 1.4, 0], build(k) {
    k.add(place(box(.92, .1, .6, .045, 5), 0, .05, 0), '#2a2530', { s: 'steel' }); k.add(place(box(.5, .06, .34, .025, 4), 0, .12, -.02), '#17131b', { s: 'dark' });
    k.add(place(box(.88, 1.52, .12, .05, 6), 0, .86, -.01, -.14), '#1f1a24', { s: 'dark' }); k.add(place(box(.8, 1.44, .02, .009, 3), 0, .868, .054, -.14), '#0c0a0f', { s: 'gloss', noLine: true });
    const s = k.extra(picture(.72, 1.28, 864, 1536, (g, W, H) => {
      const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#2c1a44'); q.addColorStop(.6, '#7a3a9e'); q.addColorStop(1, '#c2478f'); g.fillStyle = q; g.fillRect(0, 0, W, H);
      const cx = W / 2, cy = 905, glow = g.createRadialGradient(cx, cy, 60, cx, cy, 520); glow.addColorStop(0, 'rgba(255,214,120,.75)'); glow.addColorStop(1, 'rgba(255,214,120,0)'); g.fillStyle = glow; g.fillRect(0, 300, W, 1236);
      // a chocolate chip cookie, drawn with light from the top left
      g.fillStyle = 'rgba(20,5,30,.35)'; g.beginPath(); g.ellipse(cx + 14, cy + 34, 292, 286, 0, 0, 7); g.fill();
      const edge = (r) => { g.beginPath(); for (let i = 0; i <= 90; i++) { const a = i / 90 * 6.2832, v = r * (1 + .018 * Math.sin(a * 5) + .012 * Math.sin(a * 11 + 1)); g.lineTo(cx + Math.cos(a) * v, cy + Math.sin(a) * v); } g.closePath(); };
      const d = g.createRadialGradient(cx - 90, cy - 110, 30, cx, cy, 300); d.addColorStop(0, '#f3c27a'); d.addColorStop(.62, '#d6934a'); d.addColorStop(1, '#935321'); g.fillStyle = d; edge(286); g.fill(); g.save(); g.clip();
      for (let i = 0; i < 900; i++) { const a = rnd(0, 6.28), r = Math.sqrt(rnd()) * 284, z = rnd(2, 9); g.fillStyle = rnd() > .5 ? `rgba(120,64,22,${rnd(.06, .22)})` : `rgba(255,232,180,${rnd(.06, .24)})`; g.beginPath(); g.arc(cx + Math.cos(a) * r, cy + Math.sin(a) * r, z, 0, 7); g.fill(); }
      g.strokeStyle = 'rgba(110,56,18,.4)'; g.lineWidth = 6; for (let i = 0; i < 11; i++) { let x = cx + rnd(-220, 220), y = cy + rnd(-220, 220); g.beginPath(); g.moveTo(x, y); for (let j = 0; j < 5; j++) g.lineTo(x += rnd(-34, 44), y += rnd(-34, 40)); g.stroke(); }
      for (const [x, y, r] of [[-120, -120, 40], [40, -170, 34], [150, -60, 42], [-190, 30, 32], [-40, -20, 44], [90, 70, 38], [-110, 140, 42], [30, 190, 34], [190, 130, 30]]) { const X = cx + x, Y = cy + y; g.fillStyle = 'rgba(70,30,8,.4)'; g.beginPath(); g.arc(X + 4, Y + 8, r + 3, 0, 7); g.fill(); const c = g.createRadialGradient(X - r * .4, Y - r * .5, 2, X, Y, r); c.addColorStop(0, '#9a6342'); c.addColorStop(.35, '#512613'); c.addColorStop(1, '#2a1008'); g.fillStyle = c; g.beginPath(); g.arc(X, Y, r, 0, 7); g.fill(); }
      g.restore(); const F = DISPLAY; words(g, ["TODAY'S", 'BAKE'], cx, 330, 168, 180, F, '#ccff00');
      g.fillStyle = '#ccff00'; g.beginPath(); g.roundRect(92, 1306, W - 184, 134, 67); g.fill(); words(g, ['ORDER HERE'], cx, 1376, 84, 90, F, INK);
    }));
    s.position.set(0, .868, .068); s.rotation.x = -.14; s.userData.fades = true; s.userData.screen = true;
    k.hit(1, 1.6, .7);
  } });

  // ---------- floor and gadgets ----------
  part('insulated-food-delivery-bag', { at: [5.6, 0, 1.55], from: [6, 4, 2], spin: [0, -1.2, 0], build(k) {
    const red = '#d81f36', pad = (y, w, d) => rectangle(120, w, d, .13).map(([x, z, nx, nz]) => [x + nx * .012 * Math.sin(z * 7 + y * 6), y, z + nz * .018 * Math.sin(x * 5.2 + y * 4.4)]);
    k.add(skin([pad(.02, 1.8, 1.2), pad(.05, 1.88, 1.28), ...[.3, .6, .9, 1.2].map((y) => pad(y, 1.92, 1.32)), pad(1.42, 1.9, 1.3), pad(1.44, 1.7, 1.1)]), red, { s: 'cloth' });
    k.add(place(box(1.97, .15, 1.37, .07, 6), 0, 1.52, 0), '#c0182e', { s: 'cloth' });
    for (const [y, c, r] of [[.05, '#17131b', .022], [1.445, '#17131b', .02], [1.42, '#d9d6e2', .012]]) { const e = rectangle(80, 1.93, 1.33, .13).map(([x, z]) => [x, y, z]); k.add(tube([...e, e[0]], r, 160), c, { s: y === 1.42 ? 'steel' : 'dark', noLine: true }); }                      // piping and zip
    k.add(place(box(.09, .035, .03, .01), .93, 1.42, .6), '#d9d6e2', { s: 'steel', noLine: true }); k.add(place(box(1.24, .72, .035, .016, 4), 0, .5, .675), '#c91b32', { s: 'cloth' }); k.add(place(box(1.2, .02, .02, .008), 0, .85, .695), '#17131b', { s: 'dark', noLine: true });
    for (const x of [-.45, .45]) { k.add(place(box(.15, 1.34, .03, .012, 3), x, .73, .7), '#1f1a24', { s: 'cloth' }); for (const s of [-1, 1]) k.add(place(box(.006, 1.3, .006, .002, 1), x + s * .055, .73, .716), '#6d6579', { noLine: true }); }
    for (const z of [.72, -.72]) k.add(tube([[-.45, 1.3, z], [-.42, 1.62, z * 1.04], [-.3, 1.92, z * .98], [0, 2.02, z * .94], [.3, 1.92, z * .98], [.42, 1.62, z * 1.04], [.45, 1.3, z]], .05, 48).scale(1, 1, 1), '#1f1a24', { s: 'cloth' });
    k.add(place(cyl(.075, .075, .44, 24), 0, 2.02, .68, 0, 0, Math.PI / 2), '#17131b', { s: 'dark' });
    k.hit(2, 2, 1.4);
  } });
  part('ice-pack-sheets', { at: [5.3, 0, 2.75], from: [6, 3, 4], spin: [1, 0, 0], px: 1.6, build(k) {
    const put = (g, x, y, z) => place(place(g, x, y, z), 0, 0, 0, -.42, -.15);
    k.add(put(box(1.44, 1.16, .02, .009, 3), 0, .58, 0), '#e6f3fc', { s: 'gel' });
    const drop = new THREE.Shape(); drop.moveTo(0, .05); drop.bezierCurveTo(.012, .02, .032, .004, .032, -.016); drop.absarc(0, -.016, .032, 0, Math.PI, true); drop.bezierCurveTo(-.032, .004, -.012, .02, 0, .05);
    for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) {
      const x = -.575 + c * .23, y = .18 + r * .27, pillow = [[0, .98], [.018, 1], [.034, .93], [.05, .74], [.057, .4], [.058, .02]].map(([h, q]) => rectangle(28, .2 * q, .235 * q, .045 * q).map(([a, b]) => [a, h + .006 * Math.sin(a * 60 + b * 45 + r * 2 + c) * q, b]));
      k.add(put(skin(pillow).rotateX(Math.PI / 2), x, y, .008), (r + c) % 2 ? '#ffffff' : '#c4e6fa', { s: 'gel', noLine: true });
      k.add(put(new THREE.ShapeGeometry(drop, 8), x, y + .02, .068), '#2f8fd8', { noLine: true }); k.add(put(box(.09, .01, .004, .001, 1), x, y - .055, .062), '#7fbde8', { noLine: true });
    }
    k.hit(1.5, 1.2, .8);
  } });
  part('pocket-camera', { at: [-1.0, TOP, 1.02], from: [-2, 4, 4], spin: [0, 4, 0], px: 1.6, build(k) {
    for (const a of [0, 2.1, 4.2]) k.add(tube([[Math.sin(a) * .03, .24, Math.cos(a) * .03], [Math.sin(a) * .1, .14, Math.cos(a) * .1], [Math.sin(a) * .2, .015, Math.cos(a) * .2]], .018, 12), '#2a2530', { s: 'dark' });
    k.add(place(box(.24, .52, .17, .045, 6), 0, .5, 0), '#2f2a36', { s: 'dark' }); k.add(place(box(.2, .26, .012, .006, 3), 0, .58, .085), '#08070a', { s: 'gloss', noLine: true });
    const v = k.extra(picture(.175, .235, 420, 564, (g, W, H) => { const q = g.createLinearGradient(0, 0, 0, H); q.addColorStop(0, '#ffb37a'); q.addColorStop(.55, '#ff6fae'); q.addColorStop(1, '#5a35a8'); g.fillStyle = q; g.fillRect(0, 0, W, H); g.fillStyle = '#ffe9a8'; g.beginPath(); g.arc(W * .66, H * .36, 62, 0, 7); g.fill(); g.fillStyle = '#2b1a45'; g.beginPath(); g.moveTo(0, H); g.lineTo(0, H * .72); g.lineTo(W * .3, H * .52); g.lineTo(W * .55, H * .74); g.lineTo(W * .78, H * .6); g.lineTo(W, H * .76); g.lineTo(W, H); g.fill(); g.fillStyle = '#ff2b45'; g.beginPath(); g.arc(48, 52, 17, 0, 7); g.fill(); g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 6; g.strokeRect(W * .5 - 90, H * .5 - 90, 180, 180); }));
    v.position.set(0, .58, .0925); v.userData.fades = v.userData.screen = true;
    k.add(place(cyl(.034, .036, .02, 28), 0, .385, .088, Math.PI / 2), '#e0263c', { s: 'gloss', noLine: true }); k.add(place(new THREE.TorusGeometry(.044, .006, 8, 32), 0, .385, .09), '#8d8798', { s: 'steel', noLine: true });
    k.add(place(box(.055, .22, .08, .02, 4), .1, .84, 0), '#4a4453', { s: 'steel' }); k.add(place(cyl(.05, .05, .06, 24), .1, .95, .0, 0, 0, Math.PI / 2), '#2f2a36', { s: 'dark' });
    k.add(place(box(.25, .23, .2, .09, 6), -.02, .95, .02), '#2f2a36', { s: 'dark' }); k.add(place(cyl(.088, .092, .05, 36), -.02, .95, .13, Math.PI / 2), '#17131b', { s: 'dark', noLine: true }); k.add(place(new THREE.TorusGeometry(.082, .007, 8, 40), -.02, .95, .156), '#c9a15a', { s: 'steel', noLine: true });
    k.add(place(new THREE.SphereGeometry(.075, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, .35, 1), -.02, .95, .148, Math.PI / 2), '#1a2a58', { s: 'gloss', noLine: true });
    k.hit(.5, 1.15, .5);
  } });
  const bulb = part('lightbulb-camera', { at: [1.35, 0, 2.3], from: [0, 5, 0], px: 1.8, build(k) {
    k.add(place(cyl(.018, .018, .62, 12), 0, 6.3, 0), INK, { s: 'dark' }); k.add(place(cyl(.13, .12, .14, 32), 0, 6.03, 0), '#26212c', { s: 'dark' });
    k.add(place(cyl(.088, .088, .16, 28), 0, 5.93, 0), '#c9c5d3', { s: 'steel' }); for (let i = 0; i < 4; i++) k.add(place(new THREE.TorusGeometry(.09, .012, 8, 32).rotateX(Math.PI / 2), 0, 5.88 + i * .035, 0, .06), '#dad6e4', { s: 'steel', noLine: true });
    k.add(place(lathe([[0, .3], [.11, .3], [.125, .28], [.19, .18], [.245, .06], [.252, 0], [.24, -.005], [0, -.005]], 48), 0, 5.6, 0), '#f4f2f8', { s: 'gloss' });
    const glow = k.extra(new THREE.Mesh(cyl(.238, .238, .36, 48), new THREE.MeshBasicMaterial({ color: '#ffe9b0', toneMapped: false }))); glow.position.y = 5.42; glow.userData.glow = true;
    k.add(place(lathe([[0, 0], [.12, 0], [.19, .03], [.245, .1], [.252, .16], [0, .165]], 48), 0, 5.08, 0), '#f4f2f8', { s: 'gloss' });
    const head = (g, dx, dy, dz) => place(place(g, dx, dy, dz), 0, 4.96, .05, .35);
    k.add(head(box(.32, .3, .28, .07, 6), 0, 0, 0), '#f4f2f8', { s: 'gloss' }); k.add(head(box(.25, .23, .02, .009, 4), 0, 0, .135), '#0f0d13', { s: 'gloss', noLine: true });
    k.add(head(cyl(.078, .078, .03, 32).rotateX(Math.PI / 2), 0, .02, .145), '#26212c', { s: 'dark', noLine: true });
    k.add(head(new THREE.SphereGeometry(.062, 24, 16), 0, .02, .135), '#1a2a58', { s: 'gloss', noLine: true }); for (const s of [-1, 1]) k.add(head(new THREE.SphereGeometry(.016, 12, 8), s * .085, -.07, .145), '#8d8798', { s: 'gloss', noLine: true });
    k.hit(.8, 1.7, .8, 0, 5.5, 0);
  } });

  // ---------- for show: string lights, bear, ground ----------
  const tent = parts.find((p) => p.slug === 'popup-canopy-tent');
  const strings = [], bulbs = [];
  for (const [z, n] of [[2.92, 4], [-2.6, 4]]) for (let s = 0; s < n; s++) {
    const a = -4.1 + s * 8.2 / n, b = a + 8.2 / n, line = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8, y = 6.42 - Math.sin(Math.PI * t) * .42, x = a + (b - a) * t; line.push([x, y, z]); if (i % 2 === 1) bulbs.push(place(lathe([...Array.from({ length: 13 }, (_, i) => { const a = i / 12 * 2.45; return [Math.sin(a) * .08, -.02 - Math.cos(a) * .08]; }), [.032, .085], [0, .085]], 24), x, y - .1, z)); }
    strings.push(tube(line, .016, 16));
  }
  const cords = new THREE.Mesh(mergeGeometries(strings), new THREE.MeshBasicMaterial({ color: INK }));
  const lamps = new THREE.Mesh(mergeGeometries(bulbs), new THREE.MeshBasicMaterial({ color: '#fff1c4', toneMapped: false }));
  // Soft glow around each bulb, only at night.
  const at = []; for (const b of bulbs) { b.computeBoundingSphere(); const c = b.boundingSphere.center; at.push(c.x, c.y, c.z); }
  const spot = document.createElement('canvas'); spot.width = spot.height = 64; { const g = spot.getContext('2d'), q = g.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(255,214,140,1)'); q.addColorStop(.3, 'rgba(255,190,100,.35)'); q.addColorStop(1, 'rgba(255,180,90,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64); }
  const glowGeo = new THREE.BufferGeometry(); glowGeo.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  const halo = new THREE.Points(glowGeo, new THREE.PointsMaterial({ map: new THREE.CanvasTexture(spot), size: 3.4, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false, opacity: 0 }));
  tent.root.add(cords, lamps, halo);

  // The bear is a printed standee: cream die-cut edge, ink border.
  const bear = new THREE.Group();
  const bearMat = new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .4, toneMapped: false, side: THREE.DoubleSide });
  { const img = new Image(); img.onload = () => {
      const pad = 52, s = 1.5, c = document.createElement('canvas'), W = c.width = (img.width + pad * 2) * s, H = c.height = (img.height + pad) * s, g = c.getContext('2d');
      const shape = document.createElement('canvas'); shape.width = W; shape.height = H; const q = shape.getContext('2d');
      const stamp = (r, color) => { q.globalCompositeOperation = 'source-over'; q.clearRect(0, 0, W, H); for (let a = 0; a < 40; a++) q.drawImage(img, pad * s + Math.cos(a / 40 * 6.283) * r, pad * s + Math.sin(a / 40 * 6.283) * r, img.width * s, img.height * s); q.globalCompositeOperation = 'source-in'; q.fillStyle = color; q.fillRect(0, 0, W, H); g.drawImage(shape, 0, 0); };
      stamp(30, '#d9d2c4'); stamp(27, '#fdfaf3'); g.drawImage(img, pad * s, pad * s, img.width * s, img.height * s);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; bearMat.map = t; bearMat.needsUpdate = true; api.changed?.();
    }; img.src = '/home3d/bear.webp'; }
  const bearPlane = new THREE.Mesh(new THREE.PlaneGeometry(3.95, 4.15), bearMat); bearPlane.position.y = 2.07; bear.add(bearPlane); bear.position.set(-1.75, 2.05, -1.75);

  const ground = new THREE.Group();
  const top = new THREE.Mesh(cyl(1, 1, .5, 128), new THREE.MeshStandardMaterial({ color: '#e2d6bd', roughness: .95 })); top.receiveShadow = true;
  const side = new THREE.Mesh(cyl(1.012, 1.012, .34, 128), new THREE.MeshStandardMaterial({ color: '#ccff00', roughness: .7 })); side.position.y = -.2;
  const rim = new THREE.Mesh(cyl(1.012, 1.012, .5, 128), outlineMaterial(3)); 
  ground.add(top, side, rim); ground.position.y = -.25;

  // The plan of the stall, chalked on the empty ground.
  const chalk = picture(11.6, 8.8, 1160, 880, (g, W, H) => {
    g.strokeStyle = g.fillStyle = '#7b68b8'; g.lineWidth = 9; g.lineCap = 'round'; g.setLineDash([34, 24]);
    g.strokeRect(W / 2 - 415, 90, 830, 560); g.setLineDash([]); g.strokeRect(W / 2 - 300, 255, 600, 230);
    for (const x of [-415, 415]) for (const y of [90, 650]) { g.beginPath(); g.arc(W / 2 + x, y, 22, 0, 7); g.fill(); }
    words(g, ['TABLE'], W / 2, 372, 84, 80, DISPLAY, '#7b68b8'); words(g, ['TENT'], W / 2, 172, 64, 60, DISPLAY, '#7b68b8');
    words(g, ['CUSTOMERS YAH SO'], W / 2, 742, 62, 60, DISPLAY, '#7b68b8');
    g.beginPath(); g.moveTo(W / 2, 865); g.lineTo(W / 2, 800); g.moveTo(W / 2 - 26, 826); g.lineTo(W / 2, 798); g.lineTo(W / 2 + 26, 826); g.stroke();
  }); chalk.rotation.x = -Math.PI / 2; chalk.position.set(0, .012, .7);
  const root = new THREE.Group(); root.add(chalk, ground, bear, ...parts.map((p) => p.root));
  const by = Object.fromEntries(parts.map((p) => [p.slug, p]));
  const api = { root, parts, by, bear, bearMat, ground, chalk, groundTop: top, lamps, cords, halo, bulb, risers, table: by.table, res, night, TOP };
  by['table-cloth'].fill.material.side = THREE.DoubleSide;
  return api;
}
