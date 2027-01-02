import { isStill, onStill } from "./still";

/*
 * Makes the street photograph live, by drawing it again on a canvas laid over it: drops land in the
 * standing water, and the leaves on the trees stir. When it is off, or WebGL 2 is missing, the plain
 * photograph is what you see.
 *
 * Each pool is the centre and the half width and half height of one patch of standing water, as
 * fractions of the picture.
 */
export type Pool = readonly [number, number, number, number];

const VERT = `#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `#version 300 es
precision highp float;
in vec2 v;out vec4 o;uniform sampler2D photo;uniform float t,on,shape;uniform vec4 pools[4];
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){
  vec2 u=vec2(v.x,1.-v.y),q=u*vec2(shape,1.);
  vec3 s=textureLod(photo,u,2.5).rgb;
  float light=dot(s,vec3(.33)),water=0.;
  for(int k=0;k<4;k++)if(pools[k].z>0.)water=max(water,1.-smoothstep(.6,1.,length((u-pools[k].xy)/pools[k].zw)));
  water*=on;
  float leaf=smoothstep(.01,.06,s.g-.5*(s.r+s.b))*(1.-smoothstep(.42,.6,light))*(1.-smoothstep(.2,.3,u.y))*on;
  vec2 d=(vec2(n(q*7.+vec2(t*.8,0.)),n(q*7.+vec2(9.,t*.6)))-.5)*.009*(.4+.6*n(vec2(t*.25,q.x*2.)))*leaf;
  float shine=0.;
  if(water>0.){
    for(int k=0;k<3;k++){
      vec2 g=q*vec2(1.,2.4)*(13.+float(k)*5.)+float(k)*7.3,id=floor(g);
      float w=t*(.55+.25*h(id+2.))+h(id)*9.,age=fract(w);
      vec2 c=.3+.4*vec2(h(id+floor(w)),h(id+floor(w)*1.7+4.)),r=fract(g)-c;
      float l=length(r),a=l-age*.42,ring=sin(a*70.)*exp(-abs(a)*26.)*(1.-age)*step(l,.5);
      d+=normalize(r+1e-4)*ring*.0045*water;
      shine+=ring*water;
    }
    d+=(vec2(n(q*26.+t*.9),n(q*26.+5.-t*.8))-.5)*.0022*water;
  }
  d.x/=shape;
  vec3 c=textureLod(photo,u+d,0.).rgb;
  c*=1.+shine*.4;
  o=vec4(c,1.);
}`;

export type Life = { show(source: HTMLCanvasElement): void; hide(): void; stop(): void };

export function createLife(canvas: HTMLCanvasElement, pools: readonly Pool[]): Life | undefined {
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return undefined;
  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type);
    if (!sh) return undefined;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return undefined;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const at = gl.getAttribLocation(prog, "p");
  gl.enableVertexAttribArray(at);
  gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  const u = Object.fromEntries(["t", "on", "shape"].map((name) => [name, gl.getUniformLocation(prog, name)]));

  gl.uniform4fv(gl.getUniformLocation(prog, "pools"), [0, 1, 2, 3].flatMap((k) => pools[k] ?? [0, 0, 0, 0]));

  let showing = false;
  let seen = true;
  let on = 0;
  let clock = 30;
  let last = 0;
  let raf = 0;

  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 32) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    clock += dt;
    on = Math.min(1, on + dt / 1.6);
    gl.uniform1f(u.t, clock);
    gl.uniform1f(u.on, on * on * (3 - 2 * on));
    gl.uniform1f(u.shape, canvas.width / canvas.height);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.on = "";
  };
  const check = () => {
    const go = showing && seen && !isStill() && !document.hidden;
    if (go && !raf) raf = requestAnimationFrame(frame);
    if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    check();
  });
  io.observe(canvas);
  const off = onStill(check);
  document.addEventListener("visibilitychange", check);

  const hide = () => {
    showing = false;
    delete canvas.dataset.on;
    check();
  };
  canvas.addEventListener("webglcontextlost", hide);
  return {
    show(source) {
      canvas.width = source.width;
      canvas.height = source.height;
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
      gl.generateMipmap(gl.TEXTURE_2D);
      on = 0;
      showing = true;
      check();
    },
    hide,
    stop() {
      hide();
      io.disconnect();
      off();
      document.removeEventListener("visibilitychange", check);
    },
  };
}

/** Lives over an ordinary picture that fills its box with object-fit: cover. */
export async function livePhoto(canvas: HTMLCanvasElement, img: HTMLImageElement, pools: readonly Pool[], signal: AbortSignal) {
  await img.decode();
  if (signal.aborted) return;
  const life = createLife(canvas, pools);
  if (!life) return;
  const copy = document.createElement("canvas");
  const fit = () => {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
    const dpr = Math.min(devicePixelRatio, 1.5, Math.max(1, 1 / k));
    copy.width = Math.round(w * dpr);
    copy.height = Math.round(h * dpr);
    const [fx, fy] = getComputedStyle(img).objectPosition.split(" ").map((p) => parseFloat(p) / 100);
    const iw = img.naturalWidth * k;
    const ih = img.naturalHeight * k;
    copy.getContext("2d")?.drawImage(img, (w - iw) * fx * dpr, (h - ih) * fy * dpr, iw * dpr, ih * dpr);
    life.show(copy);
  };
  const ro = new ResizeObserver(fit);
  ro.observe(canvas);
  signal.addEventListener("abort", () => {
    ro.disconnect();
    life.stop();
  });
}
