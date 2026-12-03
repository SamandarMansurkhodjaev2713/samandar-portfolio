// Girih WebGL layer: one shared geometry vocabulary, two renderers.
// The pattern is an 8-fold khatam lattice: each cell holds an eight-point
// star (two overlapping squares of radius r) whose tips are joined to the
// cell edges and corners. Connector endpoints sit on cell boundaries, so a
// per-cell radius keeps the lattice continuous while stars grow or breathe.

const VERTEX = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;

const COMMON = `
precision highp float;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float sdSeg(vec2 p,vec2 a,vec2 b){vec2 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*h);}
vec2 fold8(vec2 q){q=abs(q);if(q.y>q.x)q=q.yx;return q;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
// Signed distance to the star (union of an axis square and a 45deg square).
float sdStar(vec2 f,float r){return min(f.x-r,(f.x+f.y)*.70710678-r);}
// Outer strapwork: star outline plus connectors to cell edge and corner.
float girihOuter(vec2 f,float r){
  float s=r*1.41421356;
  vec2 k=vec2(r,s-r);
  float d=sdSeg(f,vec2(s,0.),k);
  d=min(d,sdSeg(f,k,vec2(r,r)));
  d=min(d,sdSeg(f,vec2(r,r),vec2(.5,.5)));
  d=min(d,sdSeg(f,vec2(s,0.),vec2(.5,0.)));
  return d;
}
// Inner octagon where the two squares overlap.
float girihInner(vec2 f,float r){
  float s=r*1.41421356;
  vec2 k=vec2(r,s-r);
  return min(sdSeg(f,vec2(r,0.),k),sdSeg(f,k,vec2(s*.5,s*.5)));
}
`;

const FIELD_FS = COMMON + `
uniform vec2 uRes;uniform vec2 uMouse;uniform vec2 uBand;
uniform float uTime,uIntro,uScroll,uMouseOn,uSpeed,uMotion;
uniform vec3 uBg,uInk,uHot,uAcid,uOnAcid;
void main(){
  vec2 frag=gl_FragCoord.xy;
  float zoom=mix(5.2,2.4,uScroll)*(uRes.y>uRes.x?1.45:1.);
  float ang=uTime*.012*uMotion+uScroll*.42;
  mat2 R=rot(ang);
  vec2 p=R*((frag-.5*uRes)/uRes.y)*zoom;
  vec2 m=R*((uMouse-.5*uRes)/uRes.y)*zoom;
  vec2 id=floor(p);vec2 q=fract(p)-.5;vec2 c=id+.5;
  float h=hash(id);
  float delay=length(c)*.17+h*.35;
  float aLine=smoothstep(0.,.8,uIntro-delay);
  float aStar=smoothstep(0.,1.1,uIntro-delay-.55);
  float md=length(c-m);
  float rad=1.35+uSpeed*1.4;
  float infl=exp(-md*md/(rad*rad))*uMouseOn;
  float breathe=.025*sin(uTime*.7+h*6.2831)*uMotion;
  float r=clamp((.215+breathe+.115*infl)*aStar,0.,.34);
  vec2 f=fold8(q);
  float px=zoom/uRes.y;
  float w=px*(.55+1.6*infl);
  float lineO=1.-smoothstep(w,w+px*1.25,girihOuter(f,r));
  float lineI=1.-smoothstep(w*.6,w*.6+px*1.25,girihInner(f,r));
  float circ=1.-smoothstep(px*.4,px*1.6,abs(length(q)-.355));
  float sd=sdStar(f,r);
  float inside=(1.-smoothstep(-px,px,sd))*step(.001,r);
  vec2 uv=frag/uRes;
  float vig=smoothstep(1.3,.15,length((uv-.5)*vec2(uRes.x/uRes.y,1.)));
  float fade=1.-uScroll*.55;
  vec3 col=uBg;
  col=mix(col,uInk,step(.84,h)*inside*.045*aStar);
  // Behind the name the acid fill stays faint so the letters keep their contrast.
  float feather=uRes.y*.05;
  float band=smoothstep(uBand.x-feather,uBand.x+feather,frag.y)*(1.-smoothstep(uBand.y-feather,uBand.y+feather,frag.y));
  float fill=smoothstep(.3,.92,infl)*inside*(1.-band*.74);
  col=mix(col,uAcid,fill*.94);
  float hot=smoothstep(.08,.55,infl);
  vec3 lc=mix(mix(uInk,uHot,hot),uOnAcid,fill);
  float base=.15*vig*fade;
  float lineA=(lineO*.95+lineI*.38)*aLine;
  col=mix(col,lc,lineA*mix(base,1.,max(hot*.85,fill)));
  col=mix(col,uInk,circ*aLine*(1.-aStar)*.14*vig);
  gl_FragColor=vec4(col,1.);
}`;

const REVEAL_FS = COMMON + `
uniform vec2 uRes;uniform vec2 uMouse;uniform vec4 uFrame;
uniform sampler2D uA,uB;uniform vec2 uSizeA,uSizeB;
uniform float uHasA,uP,uHover,uCells;
uniform vec3 uBg,uInk,uAcid;
uniform vec3 uT0,uT1,uT2,uT3;
vec2 cover(vec2 uv,vec2 size,float scale){
  float rs=uFrame.z/uFrame.w,ri=size.x/size.y;
  vec2 s=rs<ri?vec2(rs/ri,1.):vec2(1.,ri/rs);
  return (uv-.5)*s/scale+.5;
}
vec3 tex(sampler2D t,vec2 uv,float ca){
  return vec3(texture2D(t,uv+vec2(ca,0.)).r,texture2D(t,uv).g,texture2D(t,uv-vec2(ca,0.)).b);
}
// Star-and-cross mosaic: stars on integer lattice points, crosses at cell
// centres. Stars split into an octagon and eight points, crosses into a square
// and four arms. Each tile turns over on its own delay, flashing its glaze.
const float H=.35326;   // 32.5/92: half side of the star's squares
const float SQ=.14674;  // 13.5/92: half side of the cross's square
vec4 tileOf(vec2 p,out float grout,out float kind){
  vec2 sc=floor(p+.5);vec2 q=p-sc;
  float dA=H-max(abs(q.x),abs(q.y));
  float dB=(.5-abs(q.x)-abs(q.y))*.70710678;
  float star=max(dA,dB);
  if(star>=0.){
    float oct=min(dA,dB);
    grout=min(star,abs(oct));
    if(oct>=0.){kind=2.;return vec4(sc,0.,0.);}
    float k=mod(floor(atan(q.y,q.x)/.78539816+.5)+8.,8.);
    kind=1.;return vec4(sc,1.+k,0.);
  }
  vec2 cc=floor(p)+.5;vec2 c=p-cc;
  float m=max(abs(c.x),abs(c.y));
  grout=min(-star,abs(SQ-m));
  if(m<=SQ){kind=3.;return vec4(cc,9.,0.);}
  float arm=abs(c.x)>abs(c.y)?(c.x>0.?0.:2.):(c.y>0.?1.:3.);
  kind=0.;return vec4(cc,10.+arm,0.);
}
void main(){
  vec2 frag=gl_FragCoord.xy;
  vec2 uv=(frag-uFrame.xy)/uFrame.zw;
  vec2 inBox=step(vec2(0.),uv)*step(uv,vec2(1.));
  float inside=inBox.x*inBox.y;
  vec2 mu=(uMouse-uFrame.xy)/uFrame.zw;vec2 dv=uv-mu;dv.x*=uFrame.z/uFrame.w;
  float lens=uHover*smoothstep(.36,0.,length(dv));
  vec2 uvL=uv-(uv-mu)*lens*.08;
  // The mosaic lives in stage space so it runs on past the frame edge.
  vec2 p=(frag-.5*uRes)/uRes.y*uCells;
  float grout,kind;
  vec4 tile=tileOf(p,grout,kind);
  float h=hash(tile.xy*1.7+tile.z*.37);
  vec2 rel=(frag-(uFrame.xy+uFrame.zw*vec2(.1,.9)))/uRes.y;
  float tt=clamp((uP*2.1-h*.55-length(rel)*.65)/.42,0.,1.);
  if(uP>=.999)tt=1.;
  float flip=step(.5,tt);
  float flash=sin(tt*3.14159);
  float px=uCells/uRes.y;
  float line=1.-smoothstep(px*.5,px*1.6,grout);
  float zb=mix(1.12,1.,uP);
  vec3 a=uHasA>.5?tex(uA,cover(uvL,uSizeA,1.),0.):uBg;
  vec3 b=tex(uB,cover(uvL,uSizeB,zb),lens*.004);
  vec3 glaze=kind<.5?uT0:kind<1.5?uT1:kind<2.5?uT2:uT3;
  vec3 col=mix(a,b,flip);
  col=mix(col,glaze,flash*.92);
  float live=step(.001,tt)*(1.-step(.999,tt));
  col=mix(col,uBg,line*live*.75);
  // Outside the frame: the same wall, faint, glazing briefly as the front passes.
  vec3 outer=mix(uBg,uInk,line*.045);
  outer=mix(outer,glaze,flash*.35*(1.-line));
  gl_FragColor=vec4(mix(outer,col,inside),1.);
}`;

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(log);
  }
  return shader;
}

function context(canvas) {
  const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  return gl;
}

function build(gl, fragment, names) {
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl, gl.VERTEX_SHADER, VERTEX));
  gl.attachShader(program, compile(gl, gl.FRAGMENT_SHADER, fragment));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const location = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(location);
  gl.vertexAttribPointer(location, 2, gl.FLOAT, false, 0, 0);
  const u = {};
  for (const name of names) u[name] = gl.getUniformLocation(program, name);
  return u;
}

// The app re-renders #app on navigation; release contexts so browsers never hit their context cap.
function release(gl) {
  try { gl.getExtension('WEBGL_lose_context')?.loseContext(); } catch {}
}

function sizeCanvas(gl, canvas, maxDpr) {
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const width = Math.max(1, Math.round(canvas.clientWidth * dpr));
  const height = Math.max(1, Math.round(canvas.clientHeight * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
    gl.viewport(0, 0, width, height);
  }
  return dpr;
}

export function createField(canvas) {
  const gl = context(canvas);
  if (!gl) return null;
  let u;
  try {
    u = build(gl, FIELD_FS, ['uRes', 'uMouse', 'uBand', 'uTime', 'uIntro', 'uScroll', 'uMouseOn', 'uSpeed', 'uMotion', 'uBg', 'uInk', 'uHot', 'uAcid', 'uOnAcid']);
  } catch (error) {
    console.warn('[girih] field shader unavailable', error);
    return null;
  }
  let dpr = 1;
  return {
    canvas,
    dispose() { release(gl); },
    resize() { dpr = sizeCanvas(gl, canvas, 1.75); },
    get dpr() { return dpr; },
    colors(palette) {
      gl.uniform3fv(u.uBg, palette.bg); gl.uniform3fv(u.uInk, palette.ink);
      gl.uniform3fv(u.uHot, palette.hot); gl.uniform3fv(u.uAcid, palette.acid);
      gl.uniform3fv(u.uOnAcid, palette.onAcid);
    },
    render(s) {
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform2f(u.uMouse, s.mouseX * dpr, canvas.height - s.mouseY * dpr);
      gl.uniform2f(u.uBand, canvas.height - s.bandBottom * dpr, canvas.height - s.bandTop * dpr);
      gl.uniform1f(u.uTime, s.time); gl.uniform1f(u.uIntro, s.intro);
      gl.uniform1f(u.uScroll, s.scroll); gl.uniform1f(u.uMouseOn, s.mouseOn);
      gl.uniform1f(u.uSpeed, s.speed); gl.uniform1f(u.uMotion, s.motion);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

export function createReveal(canvas, sources) {
  const gl = context(canvas);
  if (!gl) return null;
  let u;
  try {
    u = build(gl, REVEAL_FS, ['uRes', 'uMouse', 'uFrame', 'uA', 'uB', 'uSizeA', 'uSizeB', 'uHasA', 'uP', 'uHover', 'uCells', 'uBg', 'uInk', 'uAcid', 'uT0', 'uT1', 'uT2', 'uT3']);
  } catch (error) {
    console.warn('[girih] reveal shader unavailable', error);
    return null;
  }
  gl.uniform1i(u.uA, 0);
  gl.uniform1i(u.uB, 1);
  const textures = sources.map(() => ({ texture: gl.createTexture(), width: 1, height: 1, ready: false }));
  let onReady = () => {};
  textures.forEach((entry, index) => {
    gl.bindTexture(gl.TEXTURE_2D, entry.texture);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([20, 20, 20, 255]));
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, entry.texture);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      entry.width = image.naturalWidth;
      entry.height = image.naturalHeight;
      entry.ready = true;
      onReady();
    };
    image.src = sources[index];
  });
  let dpr = 1;
  return {
    canvas,
    dispose() { onReady = () => {}; release(gl); },
    resize() { dpr = sizeCanvas(gl, canvas, 1.5); },
    set onReady(fn) { onReady = fn; },
    colors(palette) { gl.uniform3fv(u.uBg, palette.bg); gl.uniform3fv(u.uInk, palette.ink); gl.uniform3fv(u.uAcid, palette.acid); if (palette.t0) { gl.uniform3fv(u.uT0, palette.t0); gl.uniform3fv(u.uT1, palette.t1); gl.uniform3fv(u.uT2, palette.t2); gl.uniform3fv(u.uT3, palette.t3); } },
    render(s) {
      const b = textures[s.index];
      const fr = s.frame;
      gl.uniform4f(u.uFrame, fr.x * dpr, canvas.height - (fr.y + fr.h) * dpr, fr.w * dpr, fr.h * dpr);
      const a = textures[s.index - 1];
      gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b.texture);
      gl.uniform2f(u.uSizeB, b.width, b.height);
      if (a) {
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, a.texture);
        gl.uniform2f(u.uSizeA, a.width, a.height);
      }
      gl.uniform1f(u.uHasA, a ? 1 : 0);
      gl.uniform2f(u.uRes, canvas.width, canvas.height);
      gl.uniform2f(u.uMouse, s.mouseX * dpr, canvas.height - s.mouseY * dpr);
      gl.uniform1f(u.uP, s.progress); gl.uniform1f(u.uHover, s.hover);
      gl.uniform1f(u.uCells, s.cells);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
