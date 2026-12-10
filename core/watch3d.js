/* AKAI 3D watch.
   A real-time ray-marched wrist watch drawn in WebGL 1: gold case, navy sunburst dial,
   domed glass and a navy leather strap. The hands show this device's time.
   AKAIWatch.mount(canvas, {intro:true, fps:60, quality:1}) returns a controller, or null
   when WebGL is missing (the page then keeps its still image). */
(function () {
  "use strict";
  var VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  var FS = [
"#ifdef GL_FRAGMENT_PRECISION_HIGH",
"precision highp float;",
"#else",
"precision mediump float;",
"#endif",
"uniform vec2 uRes;uniform float uYaw,uPitch,uZoom;uniform vec3 uClock;",
"const vec3 GOLD=vec3(1.0,0.70,0.30);",
"mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}",
"float sdBox(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}",
"float sdRBox(vec3 p,vec3 b,float r){return sdBox(p,b-r)-r;}",
"float sdCylZ(vec3 p,float r,float h,float rr){vec2 d=vec2(length(p.xy)-r+rr,abs(p.z)-h+rr);return min(max(d.x,d.y),0.)+length(max(d,0.))-rr;}",
"float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}",
/* materials: 1 case, 2 hands & indices, 3 seconds hand, 4 strap, 5 crown */
"vec2 map(vec3 p){",
"  float r=length(p.xy);",
"  float c=sdCylZ(p-vec3(0.,0.,-.02),1.,.165,.075);",
"  vec2 bq=vec2(r-.925,p.z-.125);float bez=length(bq*vec2(1.,1.25))-.072;",
"  c=smin(c,bez,.035);",
"  vec3 lp=vec3(abs(p.x)-.5,abs(p.y)-.97,p.z+.035);",
"  c=smin(c,sdRBox(lp,vec3(.115,.24,.085),.05),.07);",
"  c=max(c,-sdCylZ(p-vec3(0.,0.,.26),.84,.155,0.));",
"  vec2 res=vec2(c,1.);",
"  vec3 cp=p-vec3(1.075,0.,-.02);float kn=.004*sin(atan(cp.z,cp.y)*22.);",
"  vec2 cd=vec2(length(cp.yz)-.078-kn,abs(cp.x)-.065);float crown=min(max(cd.x,cd.y),0.)+length(max(cd,0.))-.012;",
"  if(crown<res.x)res=vec2(crown,5.);",
"  float a=atan(p.x,p.y);float sec=6.2831853/12.;float ai=floor((a+sec*.5)/sec);float aa=a-ai*sec;",
"  vec2 q=vec2(r*sin(aa),r*cos(aa));",
"  float tw=step(abs(ai),.5);",
"  vec3 ip=vec3(mix(q.x,abs(q.x)-.034,tw),q.y-.675,p.z-.112);",
"  float idx=sdRBox(ip,vec3(.021,.088,.013),.008);",
"  vec3 hp=p;hp.xy=rot(uClock.x)*p.xy;",
"  float hh=sdRBox(hp-vec3(0.,.165,.132),vec3(.034,.245,.007),.007);",
"  vec3 mp=p;mp.xy=rot(uClock.y)*p.xy;",
"  float mh=sdRBox(mp-vec3(0.,.255,.148),vec3(.025,.355,.006),.006);",
"  float cap=sdCylZ(p-vec3(0.,0.,.158),.046,.022,.012);",
"  float hand=min(min(idx,hh),min(mh,cap));",
"  if(hand<res.x)res=vec2(hand,2.);",
"  vec3 sp=p;sp.xy=rot(uClock.z)*p.xy;",
"  float sh=sdRBox(sp-vec3(0.,.235,.166),vec3(.0075,.465,.004),.0035);",
"  sh=min(sh,sdCylZ(sp-vec3(0.,-.17,.166),.026,.004,.003));",
"  if(sh<res.x)res=vec2(sh,3.);",
"  float ay=abs(p.y);float k=ay-1.02;",
"  vec3 stp=vec3(p.x,ay-1.9,p.z+.045+.11*k*k);",
"  float strap=max(sdRBox(stp,vec3(.43,.88,.048),.04),1.0-ay);",
"  if(strap<res.x)res=vec2(strap,4.);",
"  return res;",
"}",
"vec3 nrm(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy).x+e.yyx*map(p+e.yyx).x+e.yxy*map(p+e.yxy).x+e.xxx*map(p+e.xxx).x);}",
"vec3 env(vec3 d){",
"  float y=d.y*.5+.5;",
"  vec3 c=mix(vec3(.01,.02,.07),vec3(.05,.10,.30),smoothstep(0.,1.,y));",
"  c+=vec3(1.,.62,.24)*1.1*smoothstep(.35,.9,dot(d,normalize(vec3(-.7,.25,.65))));",
"  c+=vec3(1.,.75,.4)*3.2*smoothstep(.86,.97,dot(d,normalize(vec3(-.5,.45,.75))));",
"  c+=vec3(1.)*3.*smoothstep(.9,.985,dot(d,normalize(vec3(.62,.66,.42))));",
"  c+=vec3(.3,.5,1.)*.7*smoothstep(.55,.95,dot(d,normalize(vec3(-.8,-.15,-.35))));",
"  c+=vec3(1.,.6,.22)*.8*smoothstep(.05,-.8,d.y);",
"  return c;",
"}",
"float ao(vec3 p,vec3 n){float o=0.,s=1.;for(int i=1;i<=4;i++){float h=.018*float(i);o+=(h-map(p+n*h).x)*s;s*=.6;}return clamp(1.-3.5*o,0.,1.);}",
"vec2 boxHit(vec3 ro,vec3 rd,vec3 b){vec3 m=1./rd;vec3 n=m*ro;vec3 k=abs(m)*b;vec3 t1=-n-k,t2=-n+k;return vec2(max(max(t1.x,t1.y),t1.z),min(min(t2.x,t2.y),t2.z));}",
"vec3 metal(vec3 rd,vec3 n,vec3 f0,float amb){float ndv=clamp(dot(-rd,n),0.,1.);vec3 f=mix(f0,vec3(1.),pow(1.-ndv,5.));vec3 rf=reflect(rd,n);",
"  vec3 e=env(rf)*.7+env(normalize(rf+vec3(.08,.05,0.)))*.15+env(normalize(rf-vec3(.05,.08,0.)))*.15;return e*f+f0*amb;}",
"void main(){",
"  vec2 uv=(gl_FragCoord.xy-.5*uRes)/uRes.y;",
"  vec3 ro=vec3(0.,0.,5.);vec3 rd=normalize(vec3(uv,-uZoom));",
"  mat2 py=rot(uYaw),pp=rot(uPitch);",
"  ro.xz=py*ro.xz;rd.xz=py*rd.xz;ro.yz=pp*ro.yz;rd.yz=pp*rd.yz;",
"  vec2 bh=boxHit(ro,rd,vec3(1.22,2.8,.42));",
"  vec4 outc=vec4(0.);",
"  if(bh.x<bh.y&&bh.y>0.){",
"    float t=max(bh.x,0.);float hit=-1.;vec2 h;",
"    for(int i=0;i<110;i++){vec3 p=ro+rd*t;h=map(p);if(h.x<.0006*t){hit=t;break;}t+=h.x*.85;if(t>bh.y)break;}",
"    vec3 col=vec3(0.);float a=0.;",
"    if(hit>0.){",
"      vec3 p=ro+rd*hit;vec3 n=nrm(p);float o=ao(p,n);float r=length(p.xy);float m=h.y;",
"      if(m<1.5&&r<.846&&p.z<.112){",
"        float an=atan(p.x,p.y);",
"        float sb=pow(abs(cos(an+.75)),5.);",
"        col=vec3(.004,.011,.05)*(.45+2.6*sb)+vec3(.02,.05,.17)*sb*.55;",
"        float tick=step(.5,fract(an/6.2831853*60.+.5));",
"        float tk=smoothstep(.004,0.,abs(fract(an/6.2831853*60.)-.5)-.47)*step(.765,r)*step(r,.81);",
"        col=mix(col,GOLD*.75,tk*.85);",
"        col=mix(col,GOLD*.7,smoothstep(.004,.0,abs(r-.815)));",
"        col+=env(reflect(rd,n))*.025;col*=o;",
"      }else if(m<1.5){col=metal(rd,n,GOLD,.05)*mix(.55,1.,o);}",
"      else if(m<2.5){col=metal(rd,n,GOLD*1.05,.06)*mix(.6,1.,o);}",
"      else if(m<3.5){col=vec3(1.,.42,.12)*(.35+.65*max(dot(n,normalize(vec3(-.3,.5,.8))),0.))+env(reflect(rd,n))*.25;}",
"      else if(m<4.5){",
"        float ay=abs(p.y);vec3 L1=normalize(vec3(-.55,.42,.72)),L2=normalize(vec3(.62,.66,.42));",
"        vec3 base=vec3(.005,.009,.03);",
"        float st=step(.345,abs(p.x))*step(abs(p.x),.36)*step(fract(ay*11.),.66)*step(1.06,ay);",
"        base=mix(base,vec3(.75,.42,.14)*.32,st);",
"        float df=max(dot(n,L1),0.)*.9+max(dot(n,L2),0.)*.7+.12;",
"        float sp=pow(max(dot(reflect(rd,n),L2),0.),30.)*.22+pow(max(dot(reflect(rd,n),L1),0.),24.)*.16;",
"        col=(base*df+vec3(1.,.8,.55)*sp)*mix(.5,1.,o);",
"        a=smoothstep(2.72,2.3,ay);",
"      }else{col=metal(rd,n,GOLD*.95,.05)*o;}",
"      if(m<3.5||m>4.5)a=1.;",
"      vec3 gc=vec3(0.,0.,.2-11.8);float b=dot(ro-gc,rd);float cc=dot(ro-gc,ro-gc)-11.8*11.8;float disc=b*b-cc;",
"      if(disc>0.){float tg=-b-sqrt(disc);vec3 gp=ro+rd*tg;",
"        if(tg>0.&&tg<hit+.0005&&length(gp.xy)<.86&&gp.z>.16){vec3 gn=normalize(gp-gc);float fr=.04+.96*pow(1.-clamp(dot(-rd,gn),0.,1.),5.);",
"          col=col*(1.-fr*.6)+env(reflect(rd,gn))*fr*.55;}}",
"    }",
"    col=1.-exp(-col*1.15);col=pow(col,vec3(1./2.2));",
"    outc=vec4(col*a,a);",
"  }",
"  gl_FragColor=outc;",
"}"].join("\n");

  function supported() {
    try { var c = document.createElement("canvas"); return !!(window.WebGLRenderingContext && (c.getContext("webgl") || c.getContext("experimental-webgl"))); }
    catch (e) { return false; }
  }

  function mount(canvas, opt) {
    opt = opt || {};
    var gl;
    try { gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: !!opt.preserve }); } catch (e) { gl = null; }
    if (!gl) return null;
    function sh(type, src) {
      var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) { if (window.console) console.warn("AKAIWatch:", gl.getShaderInfoLog(s)); return null; }
      return s;
    }
    var vs = sh(gl.VERTEX_SHADER, VS), fs = sh(gl.FRAGMENT_SHADER, FS);
    if (!vs || !fs) return null;
    var pr = gl.createProgram(); gl.attachShader(pr, vs); gl.attachShader(pr, fs); gl.linkProgram(pr);
    if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
    gl.useProgram(pr);
    var buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    var loc = gl.getAttribLocation(pr, "p"); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    var U = {}; ["uRes", "uYaw", "uPitch", "uZoom", "uClock"].forEach(function (n) { U[n] = gl.getUniformLocation(pr, n); });

    var reduce = !!(window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    var t0 = performance.now(), raf = 0, running = false, last = 0, firstDone = false, onFirst = [];
    var minGap = 1000 / (opt.fps || 60), introUntil = opt.intro ? 2.2 : 0;

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, opt.maxDpr || 1.75) * (opt.quality || 1);
      var w = Math.max(2, Math.round(canvas.clientWidth * dpr)), h = Math.max(2, Math.round(canvas.clientHeight * dpr));
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
      gl.viewport(0, 0, w, h);
    }
    function clock() {
      var d = opt.date ? new Date(opt.date) : new Date();
      var s = d.getSeconds() + d.getMilliseconds() / 1000, m = d.getMinutes() + s / 60, h = (d.getHours() % 12) + m / 60;
      return [h / 12 * 6.2831853, m / 60 * 6.2831853, s / 60 * 6.2831853];
    }
    function pose(t) {
      if (reduce || opt.still) return [0.34, -0.36];
      var settle = Math.exp(-t * 2.4);
      var yaw = 0.3 + 0.26 * Math.sin(t * 0.5) - (introUntil ? 2.6 * settle : 0);
      var pitch = -0.36 + 0.05 * Math.sin(t * 0.37) + (introUntil ? 0.45 * settle : 0);
      return [yaw, pitch];
    }
    var stamps = [];
    function draw(now) {
      resize();
      var t = (now - t0) / 1000, ps = pose(t), c = clock();
      gl.uniform2f(U.uRes, canvas.width, canvas.height);
      gl.uniform1f(U.uYaw, opt.yaw != null ? opt.yaw : ps[0]);
      gl.uniform1f(U.uPitch, opt.pitch != null ? opt.pitch : ps[1]);
      gl.uniform1f(U.uZoom, opt.zoom || 1.18);
      gl.uniform3f(U.uClock, c[0], c[1], c[2]);
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (!firstDone) { firstDone = true; onFirst.forEach(function (f) { try { f(); } catch (e) {} }); onFirst = []; }
    }
    function loop(now) {
      if (!running) return;
      raf = requestAnimationFrame(loop);
      if (now - last < minGap - 2) return;
      last = now; draw(now);
      /* if this device cannot keep up, hand over to the still picture */
      if (opt.onSlow && stamps.length < 24) {
        stamps.push(now);
        if (stamps.length === 24) {
          var gaps = []; for (var i = 4; i < stamps.length; i++) gaps.push(stamps[i] - stamps[i - 1]);
          gaps.sort(function (a, b) { return a - b; });
          if (gaps[gaps.length >> 1] > Math.max(minGap * 1.8, 50)) opt.onSlow();
        }
      }
    }
    var ctl = {
      start: function () { if (running) return; running = true; raf = requestAnimationFrame(loop); },
      stop: function () { running = false; cancelAnimationFrame(raf); },
      once: function () { draw(performance.now()); },
      ready: function (f) { if (firstDone) f(); else onFirst.push(f); },
      destroy: function () { ctl.stop(); try { var x = gl.getExtension("WEBGL_lose_context"); if (x) x.loseContext(); } catch (e) {} }
    };
    document.addEventListener("visibilitychange", function () { if (document.hidden) { if (running) { ctl.stop(); ctl._resume = true; } } else if (ctl._resume) { ctl._resume = false; ctl.start(); } });
    if (reduce) { ctl.once(); setInterval(function () { if (!document.hidden) ctl.once(); }, 1000); }
    return ctl;
  }

  window.AKAIWatch = { mount: mount, supported: supported };
})();
