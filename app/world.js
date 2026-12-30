import * as T from "three";

// All dimensions share the same world space. Negative Z is the direction of flight.
export function buildWorld(canvas, project) {
  const context = canvas.getContext("webgl2", {
    antialias: false,
    alpha: false,
    powerPreference: "high-performance",
  });
  if (!context) return null;
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: false });
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(61, 1, 0.12, 370);
  const V = T.Vector3;
  const { sin, cos, PI } = Math;
  let seed = 12411 + project * 37;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const color = new T.Color();
  const uniforms = {
    accent: { value: color },
    day: { value: 0 },
    clock: { value: 0 },
  };
  const basic = (value) => new T.MeshBasicMaterial({ color: value });
  function mesh(geo, mat, parent = scene) {
    const obj = new T.Mesh(geo, mat);
    parent.add(obj);
    return obj;
  }
  const sky = mesh(
    new T.SphereGeometry(310, 40, 20),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `varying vec3 dir;
      void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec3 dir;uniform vec3 accent;uniform float day;
      void main(){
        vec3 d=normalize(dir);
        float wave=d.y+.11+.17*sin(d.x*5.+.8);
        float glow=exp(-3.5*abs(wave));
        vec3 sky=vec3(.019,.036,.086)+vec3(.045,.065,.135)*glow;
        sky+=accent*.145*exp(-4.*abs(d.y-.28*d.x));
        sky+=vec3(.09,.054,.18)*exp(-5.*abs(wave+.36));
        sky=mix(sky,vec3(.86,.91,.98)+sky*.27,day);
        gl_FragColor=vec4(sky,1.);
      }`,
    }),
  );
  sky.renderOrder = -10;
  const stars = [];
  for (let i = 0; i < 1100; i++) {
    const p = new V(rand() * 3 - 1.5, rand() * 1.8 - .9, -1).normalize();

      stars.push(...p.multiplyScalar(245).toArray());
  }
  const dust = new T.Points(
    new T.BufferGeometry().setAttribute(
      "position",
      new T.Float32BufferAttribute(stars, 3),
    ),
    new T.PointsMaterial({
      color: 0x7593b8,
      size: 1.2,
      sizeAttenuation: false,
      fog: false,
    }),
  );
  scene.add(dust);
  scene.fog = new T.FogExp2(0x285077, 0.014);
  const knots = [
    [0, 10, 0],
    [2, 6, -32],
    [-7, 4, -64],
    [6, 9, -96],
    [12, 16, -128],
    [-6, 12, -160],
    [-14, 5, -192],
    [0, 4, -224],
    [10, 12, -256],
    [0, 22, -288],
    [0, 24, -320],
  ];
  const route = new T.CatmullRomCurve3(knots.map((p) => new V(...p)));
  const at = (t) => route.getPoint(T.MathUtils.clamp(t, 0, 1));
  // Curving streams of data flank the original camera path.
  const rail=basic(0x68fff2), ivory=basic(0xabcfff)
  const flow=[]
  for(let side of [-1,1]){
    for(let strand=0;strand<23;strand++){
      const f=strand/22
      const points=[]
      for(let j=0;j<=510;j++){
        const t=j/510
        const p=at(t)
        const phase=t*33+side*1.4+f*1.8
        p.x+=side*(8+4*f+2*sin(phase*1.3))
        p.y+=4.3*sin(phase)+2*cos(t*52+f*2)+f*3-1.5
        points.push(p)
      }
      const line=new T.Line(new T.BufferGeometry().setFromPoints(points),
        new T.LineBasicMaterial({transparent:true,depthWrite:false,opacity:.07+.12*sin(f*PI)}))
      scene.add(line);flow.push(line)
    }
  }
  // Local textures keep the symbols sharp without external fonts or network requests.
  const snippets=[
    ['</>', 'const app = createApp()', 'app.mount("#app")'],
    ['{ }', 'Route::get("/projects",', '    ProjectController::class)'],
    ['( )','const data = await', '    useFetch("/api")'],
    ['=>','items.map(item =>', '    item.name)'],
    ['[ ]','SELECT name, role','FROM developers'],
    ['< >','const count = ref(0)', 'count.value++'],
    ['$_','return response()', '    ->json($projects)'],
    ['&&','git add .','git commit -m "build"']
  ]
  const maps=snippets.map(([symbol,...lines])=>{
    const sheet=document.createElement('canvas')
    sheet.width=1024;sheet.height=512
    const ctx=sheet.getContext('2d')
    ctx.font='bold 178px monospace'
    ctx.fillStyle='#8affe3'
    ctx.shadowColor='#38c8ff';ctx.shadowBlur=24
    ctx.fillText(symbol,42,194)
    ctx.shadowBlur=0
    ctx.font='46px monospace'
    lines.forEach((line,j)=>{
      let x=46
      for(const word of line.split(/(\s+|[().,])/)){
        ctx.fillStyle=/^(const|return|SELECT|FROM|git|await)$/.test(word)?'#bea8ff':word.includes('"')?'#83f7cf':'#abd9fa'
        ctx.fillText(word,x,304+j*68)
        x+=ctx.measureText(word).width
      }
    })
    const texture=new T.CanvasTexture(sheet)
    texture.colorSpace=T.SRGBColorSpace
    return texture
  })
  const labels=[]
  for(let i=0;i<34;i++){
    const p=at(.047+i*.028)
    const side=i%2?1:-1
    p.x+=side*(i%3===1?8:11)
    p.y+=[6,-6,-5,5][i%4]+sin(i*3)
    const label=new T.Sprite(new T.SpriteMaterial({
      map:maps[i%maps.length],transparent:true,depthWrite:false,fog:false
    }))
    label.position.copy(p)
    label.scale.set(10,5,1)
    scene.add(label);labels.push(label)
  }
  // Luminous gates along the flight corridor. Segments leave an open centre.
  const arches = [];
  const rim = basic(0x224562);
  for(const mat of [rim,rail,ivory]){mat.transparent=true;mat.opacity=mat===rim ? .26:.38;mat.depthWrite=false}
  const hoop = new T.TorusGeometry(6.35, 0.18, 6, 72);
  const strip = new T.TorusGeometry(6.13, 0.052, 6, 72);
  const segment = new T.TorusGeometry(6.75, 0.13, 6, 24, PI * 0.39);
  for (const station of [
    0.052, 0.12, 0.21, 0.225, 0.24, 0.33, 0.42, 0.51, 0.54, 0.57, 0.66, 0.74,
    0.755, 0.77, 0.85, 0.91,
  ]) {
    const gate = new T.Group();
    gate.position.copy(at(station));
    gate.lookAt(at(station + 0.01));
    scene.add(gate);
    mesh(hoop, rim, gate);
    mesh(strip, rail, gate);
    for (let k = 0; k < 4; k++)
      mesh(segment, k % 2 ? ivory : rail, gate).rotation.z = (k * PI) / 2;
    arches.push(gate);
  }
  const palettes = [0.095, 0.76, 0.42];
  function resize() {
    const w = innerWidth,
      h = innerHeight;
    camera.aspect = w / h;
    renderer.setPixelRatio(
      Math.min(devicePixelRatio, 1.35, Math.sqrt(1250000 / (w * h))),
    );
    renderer.setSize(w, h, false);
    camera.updateProjectionMatrix();
  }
  function draw({ travel, px, py, time, dark, compact, rtl }) {
    const t = travel * 0.915;
    const point = at(t),
      target = at(t + 0.036);
    const bank = at(t + 0.066).x - 2 * target.x + point.x;
    camera.position.copy(point);
    camera.position.x += px * 0.62;
    camera.position.y += py * 0.38 + 0.09 * sin(time * 0.52);
    target.x -= px * 0.45;
    target.y += 0.45 + py * 0.3;
    camera.lookAt(target);
    camera.rotateZ(T.MathUtils.clamp(-bank * 0.037, -0.15, 0.15));
    camera.fov = (compact ? 74 : 61) + 4 * sin(t * 21);
    camera.updateProjectionMatrix();
    sky.position.copy(camera.position);
    dust.position.copy(camera.position);
    dust.visible = dark;
    uniforms.day.value = dark ? 0 : 1;
    uniforms.clock.value = time;
    const hue = (palettes[project] ?? 0.49) + 0.095 * sin(13 * t);
    color.setHSL(hue, 0.74, 0.58);
    rail.color.setHSL(hue, 0.92, dark ? 0.69 : 0.4);
    flow.forEach((line,i)=>line.material.color.setHSL(hue+.12*sin(i*.19),.74,dark ? .65:.36))
    labels.forEach(label=>{
      const depth=point.z-label.position.z
      label.visible=depth>3&&depth<68
      if(!label.visible)return
      label.material.color.setHex(dark?0xffffff:0x285079)
      label.material.opacity=(dark ? .60:.52)*T.MathUtils.smoothstep(depth,3,15)*(1-T.MathUtils.smoothstep(depth,20,64))
    })
    scene.fog.color.setHex(dark ? 0x235275 : 0xc7deef);
    arches.forEach(
      (gate, i) =>
        (gate.rotation.z = (i % 2 ? 1 : -1) * (0.09 * time + t * 5) + i * 0.47),
    );
    renderer.render(scene, camera);
  }
  function dispose() {
    const resources = new Set();
    scene.traverse((obj) => {
      if (obj.geometry) resources.add(obj.geometry);
      if (obj.material) resources.add(obj.material);
      if (obj.isInstancedMesh) obj.dispose();
    });
    resources.forEach((r) => r.dispose());
    maps.forEach(texture=>texture.dispose())
    renderer.dispose();
  }
  return { resize, draw, dispose, last: -100 };
}
