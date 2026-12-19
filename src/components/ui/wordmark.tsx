import { staticAssets } from "@/data/static-assets";
import { useEffect, useRef } from "react";

const wordmarkTexture = staticAssets["kawoura-wordmark-sdf.png"];



const vertex = `#version 300 es
in vec2 position;
out vec2 uv;
void main(){uv=position*.5+.5;gl_Position=vec4(position,0,1);}`;

const fragment = `#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform sampler2D shape;
uniform vec2 size;
uniform vec3 base;
uniform vec3 accent;
uniform float mouseX;
uniform vec4 motes[16];
float random(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float hairlines(vec2 p){
  vec2 grid=p*28.;vec2 tile=floor(grid);float a=random(tile);vec2 q=fract(grid)-.5;
  float line=1.-smoothstep(.005,.024,abs(q.y-q.x*.37));
  return line*(1.-smoothstep(.1,.45,abs(q.x)))*step(.8,a);
}
float profile(vec2 p){
  vec4 v=texture(shape,p*vec2(.375,.375*1024./388.)+.5);
  return (.5-v.r)*.19;
}
float distanceToWord(vec3 p){
  vec2 d=vec2(profile(p.xy),abs(p.z)-.04)+.0092;
  return max(max(d.x,d.y)-.0092,(d.x+d.y-.0092)*.7071068);
}
vec3 normalAt(vec3 p){
  float e=.002;
  return normalize(vec3(distanceToWord(p+vec3(e,0,0))-distanceToWord(p-vec3(e,0,0)),distanceToWord(p+vec3(0,e,0))-distanceToWord(p-vec3(0,e,0)),distanceToWord(p+vec3(0,0,e))-distanceToWord(p-vec3(0,0,e))));
}
void main(){
  vec2 center=vec2(.4990618,.172);float ratio=size.x/size.y;
  vec3 ray=normalize(vec3((uv-center)*vec2(ratio,1.)*.17632698,.5));
  vec3 origin=vec3(0,0,-4.25/3.02);float travel=0.;bool hit=false;vec3 p;
  for(int i=0;i<100;i++){
    p=origin+ray*travel;float d=distanceToWord(p);
    if(d<.00045){hit=true;break;}
    travel+=max(d*.9,.00015);if(travel>2.)break;
  }
  vec3 c=base;
  if(hit){
    vec3 n=normalAt(p);vec3 lamp=normalize(vec3((.502476+mouseX-.5-center.x)*ratio,1.435088-center.y,1.56));
    vec2 cell=floor(p.xy*1100.);float seed=random(cell);float scratch=step(.996,seed)*(.5+.5*sin(seed*90.));
    float groove=sin(p.x*1000.+floor(p.y*620.)*19.)*step(.98,random(floor(p.xy*vec2(140.,620.))));
    n=normalize(n+vec3(groove*.045,scratch*.11,0));
    float diffuse=pow(dot(n,lamp)*.5+.5,2.);
    float ao=.4+.6*clamp(distanceToWord(p+n*.2)*5.,0.,1.);
    float sheen=pow(max(dot(reflect(ray,n),lamp),0.),8.)*.12;
    c=base+vec3(((diffuse*.85+.16)*ao+sheen)*.52);
    float fleck=step(.997,random(floor(p.xy*400.)));
    float thin=hairlines(p.xy)+hairlines(mat2(.71,.71,-.71,.71)*p.xy*1.7);
    c+=accent*(fleck*.10+thin*.022)*(0.5+max(dot(n,lamp),0.));
    for(int i=0;i<16;i++){vec4 m=motes[i];if(m.w>0.){vec2 delta=(uv-m.xy)*vec2(ratio,1.);float r=dot(delta,delta);c+=accent*m.w*.0015/(r+.0015)*.35;}}
  }
  for(int i=0;i<16;i++){
    vec4 m=motes[i];if(m.w>0.){vec2 delta=(uv-m.xy)*size;float radius=dot(delta,delta);float core=2.3/(radius+2.3);float cross=1./(delta.x*delta.x*15.+delta.y*delta.y*.3+1.)+1./(delta.x*delta.x*.3+delta.y*delta.y*15.+1.);c+=accent*m.w*(core*core+core*.12+cross*.25);}
  }
  color=vec4(c+(random(gl_FragCoord.xy)-.5)/255.,1.);
}`;

function colorToRgb(color: string): [number, number, number] {
  const canvas = document.createElement("canvas");
  canvas.width = 1;
  canvas.height = 1;
  const context = canvas.getContext("2d", { willReadFrequently: true });
  if (!context) return [0, 0, 0];
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const data = context.getImageData(0, 0, 1, 1).data;
  return [(data[0] ?? 0) / 255, (data[1] ?? 0) / 255, (data[2] ?? 0) / 255];
}

export function Wordmark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", { alpha: false, antialias: true });
    if (!canvas || !gl) return;

    const compile = (type: number, code: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("Impossible de créer le shader du mot-symbole.");
      gl.shaderSource(shader, code);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "Shader invalide");
      return shader;
    };

    const vertexShader = compile(gl.VERTEX_SHADER, vertex);
    const fragmentShader = compile(gl.FRAGMENT_SHADER, fragment);
    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "Programme WebGL invalide");
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]), gl.STATIC_DRAW);
    const location = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(location);
    gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);

    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

    let ready = false;
    let cancelled = false;
    const image = new Image();
    image.onload = () => {
      if (cancelled) return;
      gl.bindTexture(gl.TEXTURE_2D, texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      ready = true;
    };
    image.src = wordmarkTexture.url;

    const uniforms = {
      size: gl.getUniformLocation(program, "size"),
      base: gl.getUniformLocation(program, "base"),
      accent: gl.getUniformLocation(program, "accent"),
      mouseX: gl.getUniformLocation(program, "mouseX"),
      motes: gl.getUniformLocation(program, "motes"),
    };
    const styles = getComputedStyle(document.documentElement);
    const base = colorToRgb(styles.getPropertyValue("--secondary").trim());
    const accent = colorToRgb(styles.getPropertyValue("--primary").trim());
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let target = 0.5;
    let mouseX = 0.5;
    let lastX: number | null = null;
    let lastY = 0;
    let emission = 0;
    let next = 0;
    const particles = Array.from({ length: 16 }, () => ({ age: 5, x: 0, y: 0, vx: 0, vy: 0 }));

    const move = (event: PointerEvent) => {
      const bounds = canvas.getBoundingClientRect();
      target = event.clientX / Math.max(bounds.width, 1);
      const x = event.clientX / Math.max(bounds.width, 1);
      const y = 1 - (event.clientY - bounds.top) / Math.max(bounds.height, 1);
      if (lastX !== null && y >= 0 && y < 0.65) {
        const t = Math.max(0, Math.min(1, (y - 0.35) / 0.65));
        const low = 1 - t * t * (3 - 2 * t);
        emission += Math.hypot((x - lastX) * bounds.width / bounds.height, y - lastY) * 2.5 * low * low;
        while (emission >= 1) {
          emission--;
          const particle = particles[next++ % 16];
          if (!particle) continue;
          Object.assign(particle, { x, y, age: 0, vx: (x - lastX) * 2 + (Math.random() - 0.5) * 0.015, vy: 0.015 + Math.random() * 0.02 });
        }
      }
      lastX = x;
      lastY = y;
    };

    let frame = 0;
    let previous = performance.now();
    const draw = (now: number) => {
      const delta = Math.min((now - previous) / 1000, 0.05);
      previous = now;
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(bounds.width * ratio));
      const height = Math.max(1, Math.round(bounds.height * ratio));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      mouseX += (target - mouseX) * (1 - Math.exp(-delta * 9));
      const values = new Float32Array(64);
      particles.forEach((particle, index) => {
        particle.age += delta;
        if (particle.age < 4.5 && !reducedMotion) {
          particle.vx += (Math.sin(particle.age * 2.4 + index) * 0.025 - particle.vx) * delta * 3;
          particle.vy += (-0.17 - particle.vy) * delta * 1.4;
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;
          const fade = Math.min(1, particle.age / 0.3) * Math.min(1, (4.5 - particle.age) / 1.5) * Math.min(1, Math.max(0, particle.y / 0.05));
          values.set([particle.x, particle.y, 0, fade * (0.45 + 0.55 * Math.pow(Math.sin(particle.age * 8 + index), 2))], index * 4);
        }
      });
      if (ready) {
        gl.uniform2f(uniforms.size, canvas.width, canvas.height);
        gl.uniform3fv(uniforms.base, base);
        gl.uniform3fv(uniforms.accent, accent);
        gl.uniform1f(uniforms.mouseX, mouseX);
        gl.uniform4fv(uniforms.motes, values);
        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }
      if (!reducedMotion) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      previous = performance.now();
      frame = requestAnimationFrame(draw);
    };
    const waitForTexture = window.setInterval(() => {
      if (ready) {
        window.clearInterval(waitForTexture);
        start();
      }
    }, 40);
    if (!reducedMotion) window.addEventListener("pointermove", move, { passive: true });

    return () => {
      cancelled = true;
      window.clearInterval(waitForTexture);
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      gl.deleteProgram(program);
      gl.deleteShader(vertexShader);
      gl.deleteShader(fragmentShader);
      gl.deleteTexture(texture);
      gl.deleteBuffer(buffer);
    };
  }, []);

  return (
    <div className="wordmark" aria-hidden="true">
      <span className="wordmark__fallback">KAWOURA</span>
      <canvas ref={canvasRef} />
    </div>
  );
}
