
/* Camada WebGL independente do pôster. Chips, terminais e pontos de luz
   compartilham uma trajetória paramétrica. Nenhuma textura é necessária. */
window.startFlow=function(canvas){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
  if(!gl)return null;
  function shader(type,src){
    const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    return s;
  }
  function program(v,f){
    const p=gl.createProgram();
    gl.attachShader(p,shader(gl.VERTEX_SHADER,v));gl.attachShader(p,shader(gl.FRAGMENT_SHADER,'precision mediump float;\n'+f));
    gl.bindAttribLocation(p,0,'v');gl.bindAttribLocation(p,1,'n');gl.bindAttribLocation(p,2,'m');
    gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
    const u={};for(let k of ['screen','pos','size','rot','opacity'])u[k]=gl.getUniformLocation(p,k);
    return {p,u};
  }
  const chip=program(`
    attribute vec3 v,n;
    attribute float m;
    uniform vec2 screen;
    uniform vec3 pos,rot;
    uniform float size;
    varying vec3 N;
    varying float M;
    void main(){
      vec3 c=cos(rot),s=sin(rot);
      mat3 a=mat3(1.,0.,0., 0.,c.x,s.x, 0.,-s.x,c.x);
      mat3 b=mat3(c.y,0.,-s.y, 0.,1.,0., s.y,0.,c.y);
      mat3 d=mat3(c.z,s.z,0., -s.z,c.z,0., 0.,0.,1.);
      mat3 R=d*b*a;
      vec3 w=R*v*size;
      float depth=1.-(w.z+pos.z)/screen.x;
      vec2 origin=vec2(pos.x*2.-1.,1.-pos.y*2.);
      gl_Position=vec4(origin*depth+2.*w.xy/screen,-(pos.z+w.z)/screen.x,depth);
      N=R*n;M=m;
    }`,`
    varying vec3 N;
    varying float M;
    uniform float opacity;
    void main(){
      vec3 h=normalize(vec3(-.45,.8,1.));
      float d=max(0.,dot(N,h));
      float light=.13+.7*d*d+1.7*pow(d,13.);
      vec3 col=M<.5?vec3(.15,.157,.18):M<1.5?vec3(.47,.49,.52):vec3(.74,.55,.37);
      col=col*light + .23*vec3(.93,.24,.045)*max(0.,dot(N,vec3(.45,-.68,.2)));
      gl_FragColor=vec4(col*opacity,opacity);
    }`);
  const sparks=program(`
    attribute vec3 v;
    attribute float m;
    varying float lum;
    void main(){
      gl_Position=vec4(v.x*2.-1.,1.-v.y*2.,0.,1.);
      gl_PointSize=v.z;
      lum=m;
    }`,`
    varying float lum;
    void main(){
      vec2 r=gl_PointCoord-.5;
      float d=dot(r,r);
      float a=(exp(-d*25.)*.34+exp(-d*230.))*lum;
      gl_FragColor=vec4(a,a*.49+max(0.,a-.51)*.5,a*.2+max(0.,a-.68),a*.75);
    }`);
  let geo=[];
  function box(x,y,z,w,h,d,mat){
    for(let side=0;side<6;side++){
      const axis=side>>1,s=side%2?1:-1,n=[0,0,0];n[axis]=s;
      for(const k of [0,1,2,2,1,3]){
        const p=[...n];p[(axis+1)%3]=k&1?1:-1;p[(axis+2)%3]=k&2?1:-1;
        geo.push(x+p[0]*w*.5,y+p[1]*h*.5,z+p[2]*d*.5,...n,mat);
      }
    }
  }
  box(0,0,0,1,1,.22,0);box(0,0,.128,.91,.91,.046,1);
  for(let i=-3;i<=3;i++)for(let s of [-1,1]){
    box(.13*i,.51*s,-.065,.06,.1,.08,2);box(.51*s,.13*i,-.065,.1,.06,.08,2);
  }
  const chips=gl.createBuffer(),lights=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,chips);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(geo),gl.STATIC_DRAW);
  gl.enable(gl.BLEND);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(2);
  const path=(x,l,t)=>{
    let q=(x-.63);
    return .405+q*.09+l*(.018+Math.abs(q)*.28)+(q<0?q*(.32+.13*Math.cos(13*x+2*l+t*.22)):0);
  };
  const lim=v=>Math.min(1,Math.max(0,v));
  const canvasBox={w:0,h:0};
  const readSize=()=>{canvasBox.w=canvas.clientWidth;canvasBox.h=canvas.clientHeight};
  readSize();new ResizeObserver(readSize).observe(canvas);
  const TAU=2*Math.PI;
  return function render(time,dive,moveX,moveY){
    if(gl.isContextLost())return;
    const ratio=Math.min(devicePixelRatio,1.6),w=Math.round(canvasBox.w*ratio),h=Math.round(canvasBox.h*ratio);
    if(!w||!h)return;
    if(w!==canvas.width||h!==canvas.height){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}
    gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    if(document.documentElement.classList.contains('still'))return;
    gl.enable(gl.DEPTH_TEST);
    gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(chip.p);gl.bindBuffer(gl.ARRAY_BUFFER,chips);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,28,0);gl.vertexAttribPointer(1,3,gl.FLOAT,false,28,12);gl.vertexAttribPointer(2,1,gl.FLOAT,false,28,24);
    gl.uniform2f(chip.u.screen,w,h);
    const t=time+dive*4;
    const obscured=x=>1-lim((x-.675)*120)*lim((.772-x)*120);
    for(let i=0;i<22;i++){
      const lane=Math.sin(i*5.72), wave=Math.sin(9.71*i);
      const x=(t*(.029+.008*wave)+i*.618)%1.1-.05;
      const y=path(x,lane,t)+.014*wave;
      const a=.95*obscured(x)*lim((y-.09)*9);
      if(a<.05)continue;
      const v=lim((.65-x)*5),scale=(.013+.006*wave)*(.73+Math.abs(x-.65));
      gl.uniform3f(chip.u.pos,x+moveX*.009*wave,y+moveY*.021*wave,w*.09*wave);
      gl.uniform3f(chip.u.rot,.93+v*Math.sin(i+t*.9)*1.2,.11+v*.39+.17*wave,.12-.09*lane+v*(-.38+t*.53+2*i));
      gl.uniform1f(chip.u.size,w*scale);
      gl.uniform1f(chip.u.opacity,a);gl.drawArrays(gl.TRIANGLES,0,geo.length/7);
    }
    gl.disable(gl.DEPTH_TEST);
    gl.blendFunc(gl.ONE,gl.ONE);
    const p=[];
    for(let j=0;j<123;j++){
      const l=Math.cos(j*4.32),x=(.173*j+t*(.13+.041*l))%1.04;
      const y=path(x,l,t)+.014*Math.sin(j);
      const bright=obscured(x)*lim((y-.06)*9)*(.76+.24*Math.sin(t*2+j));
      const r=j<15?24:4.5+4*Math.sin(j*12.7);
      p.push(x,y,r*ratio,bright*.83);
      if(j<15)for(let k=1;k<10;k++){
        const prev=x-k*.00095;
        p.push(prev,path(prev,l,t)+.014*Math.sin(j),7*ratio,(10-k)*.039*bright);
      }
    }
    for(let j=0;j<3;j++){
      const a=(j/3+t*.065)*TAU;
      p.push(.628+.058*Math.cos(a)-.022*Math.sin(a),.405+.266*Math.sin(a),46*ratio,.67);
    }
    gl.useProgram(sparks.p);gl.disableVertexAttribArray(1);gl.bindBuffer(gl.ARRAY_BUFFER,lights);
    gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(p),gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,16,0);gl.vertexAttribPointer(2,1,gl.FLOAT,false,16,12);
    gl.drawArrays(gl.POINTS,0,p.length/4);
  };
};
