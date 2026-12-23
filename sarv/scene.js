// The landing page's garden: an avenue of cypresses along a water channel,
// printed in one-bit halftone by a small WebGL shader. The red نقطه is its
// sun: it rises when the page opens, leans toward the pointer, lights the
// trees, and sets as the page scrolls. Without WebGL (or scripts) the page
// keeps the still picture in landing.css.
const canvas = document.querySelector(".scene");
const sun = document.querySelector(".sun");

const FRAGMENT = `precision highp float;
uniform vec2 R;            // canvas size, in halftone cells
uniform float T, X, N;     // time, avenue half-width, night
uniform vec2 S;            // the sun from the horizon's middle, in heights
uniform float LIT;         // daylight, 0 to 1
uniform vec3 INK, PAPER, DOT;
const float HZ = .27, DZ = 5.;

float hash(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}

// Distance to the nearest cypress. Only near a tree is its foliage worked out.
float tree(vec3 p){
  float c=clamp(floor((p.z-7.)/DZ+.5),0.,9.), s=sign(p.x);
  vec3 q=vec3(abs(p.x)-X,p.y,p.z-7.-c*DZ);
  float H=7.4+.9*sin(c*2.7+s*1.3);
  q.x-=.0075*q.y*q.y*(sin(T*.9+c*1.1+s)+.4*sin(T*2.3+c*2.));
  float a=length(q.xz);
  if(a>1.9||q.y>H+1.)return max(a-1.5,q.y-H-.5)*.62;
  float t=clamp((q.y-.22)/(H-.22),0.,1.);
  float r=1.36*pow(t+.012,.3)*pow(1.-t,.86);
  r+=(noise(vec3(q.x*3.2,q.y*1.5,q.z*3.2)+c*7.)-.5)*.3*(1.-t*.6);
  r+=(noise(vec3(q.x*8.,q.y*2.4,q.z*8.)+c*3.)-.5)*.16*(1.-t*.7);
  float leaves=max(a-r,max(.2-q.y,q.y-H));
  return min(leaves*.62,max(a-.12,max(q.y-.5,-q.y)));}
vec3 normal(vec3 p){vec2 e=vec2(.03,0);return normalize(vec3(tree(p+e.xyy)-tree(p-e.xyy),tree(p+e.yxy)-tree(p-e.yxy),tree(p+e.yyx)-tree(p-e.yyx)));}
float march(vec3 o,vec3 d,float far){float t=.2;
  for(int i=0;i<80;i++){float h=tree(o+d*t);if(h<.012*(1.+t*.1))return t;t+=h;if(t>far)break;}
  return -1.;}
float shade(vec3 p,vec3 L){vec3 n=normal(p);float a=noise(p*vec3(7.,2.6,7.));
  float lit=max(dot(n,normalize(L-p)),0.);
  return .05+LIT*(.86*pow(lit,1.15)*(.45+.85*a))+.12*a;}
float bayer(vec2 a){float r=0.,k=.25;
  for(int i=0;i<3;i++){vec2 b=mod(a,2.);r+=k*(b.x==b.y?(b.x<.5?0.:1.):(b.x>b.y?2.:3.));a=floor(a/2.);k*=.25;}
  return r;}

void main(){
  vec2 g=floor(gl_FragCoord.xy), p=(g+.5-vec2(.5*R.x,HZ*R.y))/R.y;
  vec3 eye=vec3(0,1.55,0), ray=normalize(vec3(p,.9));
  vec3 L=vec3(S.x*78.,1.+S.y*47.,3.2);
  float v=0., red=0., t=march(eye,ray,60.);
  if(t>0.) v=shade(eye+ray*t,L)*mix(1.,.62,smoothstep(15.,50.,t));
  else if(ray.y<0.){
    vec3 q=eye-ray*(eye.y/ray.y);
    if(abs(q.x)<1.25&&q.z<60.){               // water
      float ripple=noise(vec3(q.x*2.5,q.z*2.2-T*.5,T*.25))-.5;
      vec3 r=normalize(vec3(ray.x+ripple*.05,-ray.y,ray.z));
      float tr=march(q,r,60.);
      v=tr>0.?shade(q+r*tr,L)*.6:.03+.22*LIT*smoothstep(.62,.9,noise(vec3(q.x*1.2,q.z*3.-T*.6,1.)));
      vec2 m=vec2(p.x-S.x+ripple*.014,-p.y-S.y);
      if(S.y>.0&&abs(m.x)+abs(m.y)*.8<.017)red=1.;
    }else{                                      // paving and ground
      float edge=smoothstep(1.59,1.55,abs(q.x));
      v=mix(.13+.2*noise(q*1.7),1.,edge)*mix(.45,1.,LIT);
      vec3 s=normalize(L+vec3(0,2.,8.)-q);
      if(edge<.5&&march(q+vec3(0,.05,0),s,14.)>0.)v*=.28;
      v=mix(v,.2*LIT,smoothstep(12.,60.,q.z));
    }
  }else{                                        // stars: at night, and at dusk
    float h=hash(vec3(g,3.));
    if(h>.9975)v=step(.25,.5+.5*sin(T*1.4+h*90000.))*step(.5,max(N,1.-LIT));
  }
  vec3 c=mix(INK,PAPER,step(bayer(g)+.008,v));
  gl_FragColor=vec4(red>.5?DOT:c,1);
}`;

const REST = 0.085; // the sun's height above the horizon at rest
const RISE_MS = 2600;
const STEP_MS = 48; // about 20 pictures a second, like a hand-printed film
const calm = matchMedia("(prefers-reduced-motion: reduce)");
const easeOut = (x) => 1 - (1 - Math.min(1, x)) ** 4;

function start() {
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    powerPreference: "low-power",
  });
  if (!gl) return false;
  const program = gl.createProgram();
  for (const [type, source] of [
    [gl.VERTEX_SHADER, "attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}"],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return false;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  const at = {};
  for (const name of ["R", "T", "X", "N", "S", "LIT", "INK", "PAPER", "DOT"])
    at[name] = gl.getUniformLocation(program, name);

  // Colours come from the page's own tokens, and follow light and dark.
  function readColours() {
    const style = getComputedStyle(canvas);
    for (const [name, token] of [["INK", "--ink"], ["PAPER", "--paper"], ["DOT", "--nuqta"]]) {
      const hex = style.getPropertyValue(token).trim();
      gl.uniform3f(at[name], ...[1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255));
    }
    gl.uniform1f(at.N, Number(style.getPropertyValue("--night")) || 0);
  }

  let width = 0, height = 0, coarser = 0, lost = false;
  function fit() {
    if (lost) return;
    ({ width, height } = canvas.getBoundingClientRect());
    // Two CSS pixels to a dot, more on large screens: at most ~330k dots.
    const cell = Math.max(2, Math.ceil(Math.sqrt((width * height) / 330000))) + coarser;
    canvas.width = Math.ceil(width / cell);
    canvas.height = Math.ceil(height / cell);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(at.R, canvas.width, canvas.height);
    gl.uniform1f(at.X, width < height ? 4 : 5.5);
  }

  let lean = 0, leaning = 0, seen = true, last = 0, opened = 0, slow = 0;
  let frame = 0;
  function draw(now) {
    if (lost) return;
    const t = calm.matches ? 2 : now / 1000;
    // Opened in a background tab, the sunrise waits for the visitor.
    if (document.visibilityState === "visible") opened ||= now;
    const risen = calm.matches ? 1 : easeOut((now - (opened || now)) / RISE_MS);
    const set = calm.matches ? 0 : Math.min(1, Math.max(0, scrollY / (height * 0.7)));
    const wander = calm.matches ? 0 : 0.03 * Math.sin(t * 0.25);
    leaning = calm.matches ? 0 : leaning + (lean + wander - leaning) * 0.06;
    const y = -0.06 + (REST + 0.06) * risen - (REST + 0.06) * set;
    gl.uniform1f(at.T, t);
    gl.uniform2f(at.S, leaning, y);
    gl.uniform1f(at.LIT, risen * (1 - 0.75 * set));
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    sun.style.transform = `translate(${leaning * height}px, ${-y * height}px)`;
  }
  function loop(now) {
    frame = seen && !calm.matches ? requestAnimationFrame(loop) : 0;
    const gap = now - last;
    // Motion just turned off: draw the resting picture now, as the last one.
    // (Reading calm.matches here can use up its change event.)
    if (gap < STEP_MS && !calm.matches) return;
    // A device that cannot keep up gets a coarser print, not a slower one.
    slow = gap > 90 && gap < 1000 ? slow + 1 : 0;
    if (slow > 8 && coarser < 2) {
      coarser++;
      slow = 0;
      fit();
    }
    last = now;
    draw(now);
  }
  const wake = () => {
    if (!frame) frame = requestAnimationFrame(loop);
  };

  readColours();
  fit();
  draw(performance.now());
  wake();
  addEventListener("pointermove", (event) => {
    if (event.pointerType === "mouse") lean = (event.clientX / innerWidth - 0.5) * 0.16;
  });
  new ResizeObserver(() => {
    fit();
    draw(performance.now());
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    seen = entry.isIntersecting;
    if (seen) wake();
  }).observe(canvas);
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
    readColours();
    draw(performance.now());
  });
  calm.addEventListener("change", () => {
    draw(performance.now());
    wake();
  });
  canvas.addEventListener("webglcontextlost", () => {
    // The still picture takes over, with the sun back at its resting place.
    lost = true;
    seen = false;
    sun.style.transform = "";
    document.documentElement.classList.add("still");
  });
  return true;
}

if (!start()) document.documentElement.classList.add("still");
