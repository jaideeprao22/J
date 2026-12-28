// Blood in orbit. All coordinates and participant group counts are local.
// The same camera yaw turns the vessel, study tracks and red blood cell.
const {sin,cos,min,max,hypot,pow,sqrt,floor,round,abs,atan2,exp,PI}=Math,T=PI*2
const clamp=(t,a=0,b=1)=>max(a,min(b,t)),smooth=t=>(t=clamp(t),t*t*(3-2*t))
const mix=(a,b,t)=>a+(b-a)*t
const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2]
const add=(a,b)=>a.map((v,i)=>v+b[i])
const rot=(m,v)=>[m[0]*v[0]+m[3]*v[1]+m[6]*v[2],m[1]*v[0]+m[4]*v[1]+m[7]*v[2],m[2]*v[0]+m[5]*v[1]+m[8]*v[2]]
const product=(m,n)=>[...rot(m,n.slice(0,3)),...rot(m,n.slice(3,6)),...rot(m,n.slice(6,9))]
const transpose=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]]
const plasmaSize=490
function prepareSpace(api){
 const {orient,random,spotlight,cellPose,cellFinish}=api
 const rng=random(750418),norm=()=>rng()+rng()+rng()-1.5
 const corpus=[]
 for(let j=0;j<69;j++){
   const z=2*rng()-1,angle=j*2.398,height=sqrt(1-z*z)
   const d=5.95+2.65*rng(),outside=[d*height*cos(angle),d*z,d*height*sin(angle)]
   corpus.push({origin:outside,id:j,a:rng()*T,b:rng()*T,c:rng()*T,s:.114+.575*pow(rng(),1.74),speed:rng()-.5})
 }
 // Place ten out-of-focus cells along the foreground wall.
 const near=[[-2.14,1.21,1.05,.455],[-2.06,-.27,.63,.262],[-2.42,-1.27,.751,.68],[1.83,-1.04,1.21,.48],[2.09,.12,.41,.281],[1.88,.887,1.17,.291],[.51,-2.19,1.13,.19],[-.72,1.98,.22,.245],[2.07,.56,-.62,.18],[-1.99,.79,-.1,.235]]
 for(let i=0;i<near.length;i++){
   const [x,y,z,s]=near[i]
   corpus.push({origin:[x,y,z],id:70+i,a:.3+rng()*.791,b:.12+rng()*.699,c:rng()*T,s,speed:rng()-.5})
 }
 const plasma=[]
 for(let i=0;i<plasmaSize;i++){
   const a=i*2.3999,y=rng()*2-1,b=sqrt(max(0,1-y*y)),d=1.78+rng()*4.15
   plasma.push([d*b*sin(a),d*y,d*b*cos(a),rng()*.13+.014,rng(),rng()])
 }
 const tracks=[
    {angles:[-.67,.434,.44],a:1.46,b:1.09,z:.05},
    {angles:[.997,-.131,-.338],a:1.35,b:.981,z:-.05}
 ]
 function path(group,phase,r=0,n=0,theta=0,offset=0){
   const o=tracks[group],a=phase+offset,s=sin(a),c=cos(a)
   const w=.072*sin(3*a+theta*.32+group*1.6)
   return [(o.a+r+w)*c,(o.b+r+w)*s,.064*sin(2*a+.7*group+theta*.35)+o.z+n]
 }
 function groupPoints(which){
   const data=spotlight[which],rng=random(17781+which*429),sample=()=>rng()+rng()+rng()-1.5
   const groups=[]
   for(let group=0;group<2;group++){
     const cloud=[]
     const count=data[3+group*2]
     for(let i=0;i<count;i++){
       const a=i*T/count,u=rng(),v=sample()
       const band=i%6,m=.029+(.057+.126*pow(u,4.))*(.69+.47*sin(a*3.5+group))
       const k=.059*sin(4*a+band*1.049+group)
       const radial=sample()*m+k,h=v*m-.054*cos(4*a+band*1.049+group)
       cloud.push([a,radial,h,.56+1.3*pow(rng(),3)+.33*(i%73===0),rng(),rng(),i])
     }
     groups.push(cloud)
   }
   return groups
 }
 let groups,study=-1
 function project(state){
   const {pitch,yaw,zoom,t,width:w,height:h,index,hover,focus,transition,heat,compact}=state
   if(study!==index){study=index;groups=groupPoints(index)}
   // The camera orbits a fixed origin. The lens shifts without translating
   // the model so portrait and landscape show the same geometry.
   const small=w<721||w/h<.8,landscape=h<540&&w>h
   const cx=w*(landscape?.616:small?.502:.557),cy=h*(landscape?.525:small?(h<695?.364:.392):.477)
   const radius=(landscape?min(.311*h,.201*w):small?min(w*.292,h*.17):min(h*.306,w*.205))*zoom
   const dist=4.32,view=product(orient(pitch,0,0),orient(0,yaw,0))
   // The cover and the orbit share one pose curve. Camera yaw and pitch act in world space.
   const pose=cellPose(t-.34)
   const inner=orient(...(state.poseOffset?add(pose,state.poseOffset):pose))
   const axis=product(view,inner),worldToCamera=transpose(view)
   const cells=[]
   const atLocal=(v,sz)=>{
     const k=dist/(dist-v[2])
     return {x:cx+v[0]*radius*k,y:cy-v[1]*radius*k,r:sz*radius*k,z:v[2],k}
   }
   const scene={w,h,cx,cy,radius,dist,cellDistance:cellFinish.distance,view,worldToCamera,axis,small,landscape,atLocal,cells,groups,index,t,focus,heat,compact,paths:[],tracks:[],gaps:[],points:[],dust:[],reflect:state.reflect}
   for(const o of corpus){
     const a=o.id*.485+t*.164,r=o.origin
     const pos=[r[0]+.206*sin(a),r[1]+.263*sin(a*1.35),r[2]+.266*cos(a*.7)]
     const cam=rot(view,pos),z=cam[2]
     if(z>dist-.57)continue
     const p=atLocal(cam,o.s)
     if(p.x+p.r<0||p.x-p.r>w||p.y+p.r<0||p.y-p.r>h)continue
     // Fade nearby cells softly as the camera brings them across the focal cell.
     const clearance=(hypot(p.x-cx,p.y-cy)-p.r)/radius
     const veil=1-smooth(z/.5)*(1-smooth((clearance-1.03)/.45))
     if(veil<.001)continue
     const fog=clamp(1-max(.0,-z)*.094,.24,.93)
     const blur=clamp((.7+abs(z)*.48+max(0,z)*1.62)*h/850,.6,11)
     cells.push({...p,id:o.id,opacity:fog*.77*veil,blur,axis:product(view,orient(o.a+t*o.speed*.135,o.b+t*o.speed*.221,o.c+.11*cos(a))),layer:2})
   }
   cells.sort((a,b)=>a.z-b.z)
   for(const [x,y,z,r,u,s] of plasma){
     let cam=rot(view,[x+.128*sin(s*T+t*.34),y+.137*cos(s*T+t*.32),z])
     if(cam[2]>dist-.31)continue
     const p=atLocal(cam,.01*r),d=clamp(p.k,.22,3.6)
     if(p.x<0||p.y<0||p.x>w||p.y>h)continue
     let size=(.4+.92*d+pow(max(0,d-1),2)*.8)*(r*9)*clamp(h/891,.56,1.65)
     scene.dust.push([p.x,p.y,p.z,size,.068+.459*pow(u,3.7),s])
   }
   for(let g=0;g<2;g++){
     const angles=tracks[g].angles
     const a=orient(angles[0]+.117*sin(.197*t+g*1.571)+.13*sin(index*1.32),angles[1]-.085*cos(.18*t),angles[2]+.064*sin(.24*t)+.32*heat)
     const m=product(view,a)
     scene.tracks.push(m)
     const offset=transition*(g?1.3:-1.7)
     const fade=focus===-1||focus===g?1:.048
     scene.gaps.push(fade)
     const magnitude=clamp(radius/245,.625,1.66)
     for(const [initial,radial,high,size,rand,seed,id] of groups[g]){
       const t0=initial+t*(g?-.072:.092)+.034*sin(t*.33+rand*T)+offset
       const radius=radial+(.012+.027*rand)*sin(.935*t+seed*T)
       const sph=path(g,t0,radius,high+.023*sin(t*.66+rand*T),t)
       const cam=rot(m,sph),p=atLocal(cam,0)
       const bright=.59+.41*pow(.5+.5*cos(t*1.4+seed*12),3)
       const alpha=fade*clamp(.65+.285*p.z,.275,1)*bright
       const r=size*magnitude*p.k*(1.16+heat*.5)
       scene.points.push([p.x,p.y,p.z,r,alpha,g])
     }
     for(let n=-1;n<2;n++){
       const band=[]
       for(let k=0;k<161;k++){
         const theta=T*k/160
         const rr=n*(.057+.014*sin(theta*7+t*.63))+.029*sin(4*theta+n*2.09+t*.5)
         const h=n*.021+.035*cos(4*theta+n*2.09+t*.49)
         const pos=rot(m,path(g,theta,rr,h,t))
         const p=atLocal(pos,0)
         const glow=.46+.54*pow(.5+.5*sin(theta*3+(g?-1:1)*t*.51+n),6)
         band.push([p.x,p.y,p.z,clamp((.57+.32*p.z)*glow*fade*(n?.46:.89)),g])
       }
       scene.paths.push(band)
     }
   }
   return scene
 }
 return project
}

// The thin trajectories and soft scatter are batched. The two population
// colours are the legend. Dust is out of focus and much less luminous.
function optics2D(){
 const cache=new Map()
 function dot(size,col,style){
   const name=[size,...col,style].join(',')
   if(cache.has(name))return cache.get(name)
   const a=document.createElement('canvas')
   const h=size/2;a.width=a.height=size
   const g=a.getContext('2d')
   const edge=g.createRadialGradient(h,h,0,h,h,h),rgb=col.join(',')
   if(style===1){
     for(const [x,o] of [[0,1],[.095,1],[.16,.64],[.22,.29],[.4,.1],[.8,.014],[1,0]])edge.addColorStop(x,'rgba('+rgb+','+o+')')
   }else{
    for(const [x,o] of [[0,.95],[.39,.42],[.73,.13],[1,0]])edge.addColorStop(x,'rgba('+rgb+','+o+')')
   }
   g.fillStyle=edge;g.fillRect(0,0,size,size);cache.set(name,a)
   return a
 }
 const colors=[[255,186,105],[95,230,244]]
 const points=colors.map(c=>dot(48,c,1)),dust=[dot(64,[255,208,180],0),dot(64,[255,135,146],0)]
 function draw(ctx,scene,front){
   ctx.save();ctx.globalCompositeOperation='lighter'
   for(const [x,y,z,s,a,index] of scene.dust){
     if(front!==(z>0))continue
     ctx.globalAlpha=a*.73;const size=max(1.6,s*1.87)
     ctx.drawImage(dust[index>.52?1:0],x-size,y-size,size*2,size*2)
   }
   for(const band of scene.paths){
      ctx.lineWidth=.66*clamp(scene.radius/246,.77,1.9)
      ctx.strokeStyle=band[0][4]?'#8ce6ff':'#ffba67'
      let count=0
      for(const [x,y,z,a] of band){
        if(front!==(z>0)||count>=17){if(count>1)ctx.stroke();count=0}
        if(front!==(z>0))continue
        if(!count){ctx.beginPath();ctx.moveTo(x,y);ctx.globalAlpha=a}
        else ctx.lineTo(x,y)
        ++count
      }
      if(count>1)ctx.stroke()
   }
   for(const [x,y,z,r,a,i] of scene.points){
     if(front!==(z>0))continue
     const s=max(1.35,r*5.03)
     ctx.globalAlpha=a;ctx.drawImage(points[i],x-s,y-s,2*s,2*s)
     if(r>1.39){
       ctx.fillStyle=i?'#c0fff7':'#ffe5b5'
       ctx.fillRect(x-r*.392,y-r*.392,r*.784,r*.784)
     }
   }
   ctx.restore()
 }
 return draw
}
function fallback3d(canvas,env,api){
 const g=canvas.getContext('2d',{alpha:false})
 const dots=optics2D()
 const layer=document.createElement('canvas'),cells=api.software(layer)
 // The environment wraps at both sides. Work with two copies to keep
 // the join off screen on wide displays as the user turns the camera.
 function draw(scene,q){
   const {w,h,cx,cy,radius:r,view,axis,dist}=scene
   q=min(q,1.25)
   const W=round(w*q),H=round(h*q)
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   g.setTransform(q,0,0,q,0,0);g.fillStyle='#270818';g.fillRect(0,0,w,h)
   if(env.naturalWidth>0){
     const tw=max(2.12*w,2.57*h),th=tw/2
     const dx=atan2(view[6],view[0])/T,dy=clamp(view[7],-.89,.89)
     let start=cx-(.5+dx)*tw
     if(start>0)start-=tw
     const top=clamp(cy-th*(.5+.23*dy),h-th,0)
     for(let x=start;x<w;x+=tw)g.drawImage(env,x,top,tw+1,th)
     g.fillStyle='#12001158';g.fillRect(0,0,w,h)
   }
   const deck={width:w,height:h,dpr:q,inspect:false}
   cells.render(scene.cells,deck);g.drawImage(layer,0,0,w,h)
   dots(g,scene,false)
   const shine=g.createRadialGradient(cx,cy,.047*r,cx,cy,1.41*r)
   shine.addColorStop(0,'rgba(255,14,56,.35)');shine.addColorStop(.7,'rgba(250,13,40,.13)');shine.addColorStop(1,'rgba(230,10,51,0)')
   g.globalCompositeOperation='lighter';g.fillStyle=shine;g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'
   cells.render([{id:-1,x:cx,y:cy,r:r,axis,persp:1/scene.cellDistance}],{...deck,inspect:true})
   g.drawImage(layer,0,0,w,h)
   dots(g,scene,true)
 }
 return {draw,kind:'canvas'}
}

// The central cell uses the same vertex program, membrane and light rig as the homepage.
// Only the surrounding panorama and the additive study paths belong to Orbit.
async function gemstone(canvas,env,api,low){
 const gl=canvas.getContext('webgl',{antialias:!low,alpha:false,powerPreference:'low-power',premultipliedAlpha:false})
 if(!gl)return null
 const I=gl.ELEMENT_ARRAY_BUFFER,A=gl.ARRAY_BUFFER,F=gl.FLOAT,TEX=gl.TEXTURE_2D,V=gl.STATIC_DRAW
 const code=`
 precision highp float;
 uniform sampler2D panorama;
 uniform float time;
 uniform mat3 inverseView;
 vec3 environment(vec3 d,float bias){
   d=normalize(inverseView*d);
   float a=atan(d.x,-d.z)*.159154943+.5;
   float v=.5-asin(clamp(d.y,-1.,1.))*.31830989;
   return texture2D(panorama,vec2(a+.008*sin(d.y*3.33+time*.071),v),bias).rgb;
 }
 `
 const [sky,hero,lights,thread,neighbour]=await Promise.all([
 api.linkProgram(gl,`
 attribute vec2 p;
 varying vec2 uv;
 void main(){uv=p;gl_Position=vec4(p,.999,1.);}
 `,code+`
 uniform vec4 lens;
 varying vec2 uv;
 void main(){
   vec2 p=(uv-lens.xy)/lens.zw;
   vec3 eye=normalize(vec3(p,-2.13));
   vec3 c=environment(eye,.25);
   c=pow(c,vec3(1.31))*vec3(.729,.62,.83);
   float depth=dot(p,p);
   c+=vec3(.196,.021,.025)*exp(-depth*.577);
   c+=vec3(.149,.029,.031)*exp(-dot(p-vec2(.84,.77),p-vec2(.84,.77))*1.34);
   c+=vec3(.057,.063,.085)*exp(-dot(p+vec2(.88,.29),p+vec2(.88,.29))*1.43);
   gl_FragColor=vec4(c,1.);
 }`),
 api.linkProgram(gl,api.cellVertex,api.cellFragment),
 api.linkProgram(gl,`
 precision highp float;
 attribute vec4 centre;
 attribute vec2 params;
 uniform vec2 screen;
 uniform float invDistance;
 uniform float scale;
 varying vec2 type;
 void main(){
   gl_Position=vec4(centre.x*screen.x-1.,1.-centre.y*screen.y,-centre.z*.022/(1.-centre.z*invDistance),1.);
   gl_PointSize=clamp(centre.w*scale,1.,79.);
   type=params;
 }`,`
 precision highp float;
 varying vec2 type;
 void main(){
   vec2 q=2.*gl_PointCoord-1.;
   float d=dot(q,q);
   if(d>1.)discard;
   if(type.y>1.5){
     gl_FragColor=vec4(vec3(1.,.763,.659)*type.x*exp(-4.76*d),1.);
   }else{
     float halo=.385*exp(-6.*d)+.68*exp(-39.*d);
     float pin=1.46*exp(-145.*d);
     vec3 col=mix(vec3(1.,.617,.212),vec3(.186,.884,1.),type.y);
     gl_FragColor=vec4((halo*col+pin*(.34+.69*col))*type.x,1.);
   }
 }`),
 api.linkProgram(gl,`
 precision highp float;
 attribute vec3 centre;
 attribute vec2 params;
 uniform vec2 screen;
 uniform float invDistance;
 varying vec2 type;
 void main(){
   gl_Position=vec4(centre.x*screen.x-1.,1.-centre.y*screen.y,-centre.z*.022/(1.-centre.z*invDistance),1.);
   type=params;
 }`,`
 precision highp float;
 varying vec2 type;
 void main(){gl_FragColor=vec4(mix(vec3(1.,.54,.307),vec3(.245,.854,1.),type.y)*type.x*.87,1.);}
 `),
 api.linkProgram(gl,`
 precision highp float;
 attribute vec2 point;
 uniform vec4 rect;
 uniform vec3 spin;
 uniform float blur;
 varying vec2 local;
 void main(){
   gl_Position=vec4(rect.xy+point*rect.zw*(1.+blur),.93,1.);
   vec2 p=vec2(dot(point,spin.xy),dot(point,vec2(-spin.y,spin.x)));
   local=p*(1.+blur);
 }`,`
 precision highp float;
 uniform float blur;
 uniform vec3 spin;
 uniform float alpha;
 varying vec2 local;
 void main(){
   vec2 q=vec2(local.x,local.y/spin.z);
   float d=length(q);
   if(d>1.+blur)discard;
   float m=1.-smoothstep(.962-blur,1.+blur,d);
   float r=exp(-9.*pow(abs(d-.71),2.));
   float side=smoothstep(-.44,.91,dot(q,vec2(-.656,.721)));
   float top=dot(q,vec2(.61,.79));
   float back=exp(-19.*pow(abs(d-.57),2.))*smoothstep(.1,1.,-top);
   float roll=smoothstep(.0,.38,d);
   float gleam=exp(-7.*dot(q-vec2(-.3,.69),q-vec2(-.3,.69)));
   float bloom=exp(-43.*pow(abs(d-.84),2.))*side;
   vec3 c=vec3(.22,.012,.068)+vec3(.504,.032,.038)*r*(.67+.68*side)+vec3(.585,.249,.22)*bloom+vec3(.73,.454,.337)*gleam;
   c+=back*vec3(.45,.117,.121)+vec3(.82,.19,.081)*pow(clamp(d,0.,1.),6.)*max(0.,top)+vec3(.12,.001,.026)*roll;
   c+=vec3(.16,.003,.055)*side;
   gl_FragColor=vec4(c,m*alpha);
 }`)
 ])
 const loc=(program,...names)=>Object.fromEntries(names.map(k=>[k,gl.getUniformLocation(program,k)]))
 const shader=(name,prog,size,uniforms)=>{
   const list=Object.entries(size).map(([key,n])=>[gl.getAttribLocation(prog,key),n])
   const stride=list.reduce((s,k)=>s+k[1],0)*4
   return {u:loc(prog,...uniforms.split(' ')),start(buf){
     gl.useProgram(prog);gl.bindBuffer(A,buf);let off=0
     for(const [k,n] of list){gl.enableVertexAttribArray(k);gl.vertexAttribPointer(k,n,F,false,stride,off);off+=n*4}
   },end(){for(const [k] of list)gl.disableVertexAttribArray(k)}}
 }
 const celestial=shader('sky',sky,{p:2},'lens time panorama inverseView')
 const disc=shader('cell',hero,{p:3,n:3},'box axis radius proj skin tone')
 const dot=shader('point',lights,{centre:4,params:2},'screen scale invDistance')
 const band=shader('path',thread,{centre:3,params:2},'screen invDistance')
 const ana=shader('neighbours',neighbour,{point:2},'rect spin blur alpha')
 const upload=(type,data)=>{
   const buffer=gl.createBuffer();gl.bindBuffer(type,buffer)
   gl.bufferData(type,data,V);return buffer
 }
 const quad=upload(A,new Float32Array([-1,-1,1,-1,-1,1,1,1]))
 const [vertices,indices]=api.redCell(low?88:116,low?56:68)
 const shell=upload(A,vertices),idx=upload(I,indices)
 const capacity=plasmaSize+max(...api.spotlight.map(row=>row[3]+row[5]))
 const parts=gl.createBuffer(),tiny=new Float32Array(capacity*6),bezier=new Float32Array(170*5)
 function tex(unit,buf){
   const u=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(TEX,u)
   if(unit===0)gl.texImage2D(TEX,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,buf)
   else gl.texImage2D(TEX,0,gl.RGBA,256,256,0,gl.RGBA,gl.UNSIGNED_BYTE,buf)
   gl.texParameteri(TEX,gl.TEXTURE_MAG_FILTER,gl.LINEAR)
   gl.texParameteri(TEX,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR)
   if(unit===0)gl.texParameteri(TEX,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE)
   gl.generateMipmap(TEX);return u
 }
 tex(0,env);tex(1,api.membrane())
 function draw(scene,q){
   const {w,h,axis,worldToCamera:inv,radius:r,cx,cy,t}=scene
   const W=round(w*q),H=round(h*q)
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;gl.viewport(0,0,W,H)}
   const lens=Uniform=>{
      gl.uniform1f(Uniform.time,t);gl.uniformMatrix3fv(Uniform.inverseView,false,inv)
      gl.uniform4f(Uniform.lens,2*cx/w-1,1-2*cy/h,2*r/w,2*r/h)
      gl.uniform1i(Uniform.panorama,0)
   }
   gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);gl.disable(gl.CULL_FACE)
   gl.depthMask(true);gl.clear(gl.DEPTH_BUFFER_BIT)
   celestial.start(quad);lens(celestial.u);gl.drawArrays(gl.TRIANGLE_STRIP,0,4);celestial.end()
   gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA)
   ana.start(quad)
   for(const cell of scene.cells){
     let [u,v,z]=cell.axis.slice(6),j=hypot(u,v)||1
     gl.uniform4f(ana.u.rect,2*cell.x/w-1,1-2*cell.y/h,2*cell.r/w,2*cell.r/h)
     gl.uniform3f(ana.u.spin,v/j,-u/j,.314+.686*abs(z))
     gl.uniform1f(ana.u.blur,clamp(1.77*cell.blur/cell.r,.047,.43));gl.uniform1f(ana.u.alpha,cell.opacity)
     gl.drawArrays(gl.TRIANGLE_STRIP,0,4)
   }
   ana.end();gl.disable(gl.BLEND)
   gl.enable(gl.DEPTH_TEST);gl.enable(gl.CULL_FACE);gl.depthFunc(gl.LEQUAL)
   disc.start(shell);gl.bindBuffer(I,idx)
   gl.uniformMatrix3fv(disc.u.axis,false,axis)
   gl.uniform4f(disc.u.box,2*cx/w-1,1-2*cy/h,2*r/w,2*r/h)
   gl.uniform1f(disc.u.radius,1)
   gl.uniform2f(disc.u.proj,1/scene.cellDistance,0)
   gl.uniform4f(disc.u.tone,api.cellFinish.lum,api.cellFinish.shine,0,1)
   gl.uniform1i(disc.u.skin,1)
   gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0)
   disc.end();gl.disable(gl.CULL_FACE)
   gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false)
   // Use the same depth convention for the paths and the centre cell.
   band.start(parts);gl.uniform1f(band.u.invDistance,1/scene.cellDistance)
   gl.uniform2f(band.u.screen,2/w,2/h)
   for(const line of scene.paths){
     let k=0
     for(const p of line)for(let j=0;j<5;j++)bezier[k++]=p[j]
     gl.bufferData(A,bezier.subarray(0,k),gl.DYNAMIC_DRAW)
     gl.drawArrays(gl.LINE_STRIP,0,line.length)
   }
   band.end()
   let k=0
   for(const p of scene.points){for(let j=0;j<6;j++)tiny[k++]=j===3?max(6.5,p[3]*10.1):p[j]}
   for(const [x,y,z,size,a] of scene.dust){
     tiny[k++]=x;tiny[k++]=y;tiny[k++]=z;tiny[k++]=max(2.,size*4.075);tiny[k++]=a;tiny[k++]=2
   }
   dot.start(parts);gl.uniform1f(dot.u.invDistance,1/scene.cellDistance);gl.bufferData(A,tiny.subarray(0,k),gl.DYNAMIC_DRAW)
   gl.uniform2f(dot.u.screen,2/w,2/h);gl.uniform1f(dot.u.scale,q)
   gl.drawArrays(gl.POINTS,0,k/6)
   dot.end();gl.depthMask(true);gl.disable(gl.BLEND);gl.disable(gl.DEPTH_TEST)
 }
 return {draw,kind:'webgl',gl}
}

export function createOrbit(modal,api){
 const $=s=>modal.querySelector(s),all=s=>[...modal.querySelectorAll(s)]
 const {reduced,spotlight}=api,hit=$('.dome'),status=$('.q-status')
 const project=prepareSpace(api),handles=new Map()
 const motion=$('[data-tool=motion]'),reset=$('[data-tool=reset]'),full=$('[data-tool=full]'),pointer=$('#q-pointer')
 const degree=$('.q-deg'),bearing=$('.q-bearing'),environment=new Image()
 let muted=false,raf=0,last=0,dead=false,open=false,serial=0
 let canvas=$('.q-canvas'),engine,ready,ownsFull=false
 let start=0,base=1,preX=0,preY=0,slow=0,quality=1,dirty=true
 const state={pitch:0,yaw:0,zoom:1,t:.6,width:0,height:0,index:0,focus:-1,transition:0,heat:0,compact:false}
 let heading=0,incline=0,magnify=1,turn=null
 const arc=T/5 // 72° per study, two full orbits across the ten studies.
 const fmt=n=>n.toLocaleString('en-US')
 const populations=all('[data-pop]'),buttons=all('[data-delta]')
 function setFocus(n){
   state.focus=n
   populations.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)))
   dirty=true;request()
 }
 function turnToStudy(step){
   // Keep the target unwrapped so the last → first step continues forward.
   const from=state.yaw
   heading=(turn?heading:from)+step*arc
   const travel=heading-from
   if(muted||reduced.matches||abs(travel)<.0001){
     state.yaw=heading;turn=null;return
   }
   // Retarget from the rendered angle. Carry momentum through consecutive taps.
   const duration=max(.32,1.12*sqrt(abs(travel)/arc))
   const slope=clamp((turn?.speed||0)*duration/travel,0,1.8)
   turn={from,travel,duration,slope,elapsed:0,started:performance.now(),speed:slope*travel/duration}
 }
 function steer(){
   if(turn){turn=null;heading=state.yaw}
 }
 function study(index,jump=true){
   if(jump)turnToStudy(index-state.index)
   state.index=(index+spotlight.length)%spotlight.length
   const [,title,,a,u,b,v,unit='participants']=spotlight[state.index]
   $('#orbit-subject').textContent=title;$('#orbit-index').textContent=String(state.index+1).padStart(2,'0')
   $('#orbit-count').textContent=fmt(a+b)+' '+unit+' · One light per '+(unit==='nodules'?'nodule':'person')
   populations[0].querySelector('span').textContent=fmt(a)+' '+u
   populations[1].querySelector('span').textContent=fmt(b)+' '+v
   for(let i=0;i<2;i++){
     const btn=populations[i],size=i?b:a,group=i?v:u
     btn.title='Highlight '+fmt(size)+' '+unit+' in the '+group+' group'
     btn.setAttribute('aria-label',btn.textContent.trim()+' · '+btn.title)
   }
   $('.q-paper').setAttribute('aria-label','View study on '+title.toLowerCase())
   setFocus(-1)
   if(jump)api.select(state.index)
   state.transition=turn ? .31 : 0
   state.heat=turn ? .32 : 0
 }
 function measure(){
   const rect=modal.getBoundingClientRect()
   if(!rect.width||!rect.height)return
   state.width=rect.width;state.height=rect.height
   state.compact=rect.width<768
   dirty=true;request()
 }
 function setPaused(value){
   muted=value
   motion.innerHTML=value?api.play:api.pause
   motion.title=value?'Play motion':'Pause motion'
   motion.setAttribute('aria-label',motion.title)
   if(value){turn=null;state.transition=state.heat=0;heading=state.yaw;incline=state.pitch;magnify=state.zoom}
   dirty=true;last=0;request()
 }
 function resetView(){
   turn=null
   state.yaw=atan2(sin(state.yaw),cos(state.yaw))
   heading=incline=0;magnify=1;state.poseOffset=null
   dirty=true;request()
 }
 function sync(now){
   if(!open||document.hidden||!modal.open||!engine)return
   const dt=last?clamp((now-last)/1000,0,.095):0
   const diff=abs(state.pitch-incline)+abs(state.yaw-heading)+abs(state.zoom-magnify)
   const moving=turn||diff>.00045||handles.size>0
   const interval=(turn?15:moving?19:engine.kind==='canvas'?56:33)+(quality<.87?13:0)
   if(!dirty&&last&&now-last<interval){request();return}
   if(!muted&&last&&now-last>130&&quality>.62){
     if(++slow>=4){quality=max(.61,quality*.78);slow=0}
   }
   last=now
   if(!muted){
     state.t+=dt
     state.transition*=exp(-dt*3.92)
     state.heat*=exp(-dt*3.23)
   }
   const follow=muted?1:1-exp(-max(.009,dt)*(handles.size?41:12))
   if(turn){
     const {from,travel,duration,slope}=turn
     turn.elapsed+=min(dt,max(0,(now-turn.started)/1000))
     const p=clamp(turn.elapsed/duration),q=1-p
     state.yaw=from+travel*(smooth(p)+slope*p*q*q)
     turn.speed=travel/duration*q*(6*p+slope*(1-3*p))
     if(p===1){state.yaw=heading;turn=null}
   }else state.yaw=mix(state.yaw,heading,follow)
   state.pitch=mix(state.pitch,incline,follow)
   state.zoom=mix(state.zoom,magnify,follow)
   const s=project(state),w=s.w,h=s.h
   const maxPx=engine.kind==='canvas'?1340000:state.compact?1500000:2400000
   const q=min(devicePixelRatio||1,state.compact?1.9:1.55,sqrt(maxPx/(w*h)))*quality
   engine.draw(s,q)
   const deg=((round(state.yaw*180/PI)%360)+360)%360
   const label=String(deg).padStart(3,'0')+'°'
   if(degree.textContent!==label){
     pointer.setAttribute('transform','rotate('+(-deg)+' 49 49)')
     degree.textContent=bearing.textContent=label
   }
   if(canvas.hidden||!modal.classList.contains('q-set')){
     modal.classList.remove('q-loading')
     canvas.hidden=false;modal.classList.add('q-set');modal.dataset.engine=engine.kind
     status.textContent=''
   }
   dirty=false
   if(!muted)request()
 }
 function request(){
    if(open&&!raf&&!document.hidden&&engine)raf=requestAnimationFrame(now=>{raf=0;sync(now)})
 }
 function changeZoom(value){
   magnify=clamp(value,.612,2.21)
   dirty=true;request()
 }
 function direct(dx,dy){
   const scale=max(168,min(state.width,state.height))
   heading+=dx*5.34/scale
   incline=clamp(incline+dy*3.39/scale,-1.38,1.38)
   dirty=true;request()
 }
 hit.addEventListener('wheel',e=>{
   e.preventDefault()
   const distance=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?state.height:1)
   changeZoom(magnify*exp(-clamp(distance,-177,177)*.00165))
 },{passive:false})
 const separation=()=>{const [a,b]=[...handles.values()];return max(1,hypot(b[0]-a[0],b[1]-a[1]))}
 hit.addEventListener('pointerdown',e=>{
   if(e.button!==0||handles.size>1)return
   steer()
   handles.set(e.pointerId,[e.clientX,e.clientY]);hit.setPointerCapture(e.pointerId)
   if(handles.size===2){start=separation();base=magnify}
   preX=e.clientX;preY=e.clientY
 })
 hit.addEventListener('pointermove',e=>{
   const v=handles.get(e.pointerId);if(!v)return
   const dx=e.clientX-v[0],dy=e.clientY-v[1]
   v[0]=e.clientX;v[1]=e.clientY
   if(handles.size===1)direct(dx,dy)
   else if(handles.size===2)changeZoom(base*separation()/start)
 })
 hit.addEventListener('pointerup',e=>{
   if(handles.size===1&&!muted&&hypot(e.clientX-preX,e.clientY-preY)<5){
      state.heat=1.19;request()
   }
   handles.delete(e.pointerId)
 })
 for(const type of ['pointercancel','lostpointercapture'])hit.addEventListener(type,e=>handles.delete(e.pointerId))
 modal.addEventListener('keydown',e=>{
   if(e.ctrlKey||e.altKey||e.metaKey||!open)return
   const da=PI/12
   if(e.key.startsWith('Arrow'))steer()
   switch(e.key){
    case 'ArrowLeft':heading-=da;break
    case 'ArrowRight':heading+=da;break
    case 'ArrowUp':incline=clamp(incline-.18,-1.38,1.38);break
    case 'ArrowDown':incline=clamp(incline+.18,-1.38,1.38);break
    case 'Home':resetView();break
    case '0':resetView();break
    case '-':changeZoom(magnify/1.145);break
    case '=':case '+':changeZoom(magnify*1.145);break
    case ' ':if(e.target.closest('button,a'))return;setPaused(!muted);break
    default:return
   }
   e.preventDefault();dirty=true;request()
 })
 for(const b of all('[data-zoom]'))b.addEventListener('click',()=>changeZoom(magnify*pow(1.19,+b.dataset.zoom)))
 for(const b of buttons)b.addEventListener('click',()=>study(state.index+Number(b.dataset.delta)))
 for(const b of populations)b.addEventListener('click',()=>{let k=+b.dataset.pop;setFocus(k===state.focus?-1:k)})
 $('.q-paper').addEventListener('click',()=>api.read(spotlight[state.index][0]))
 reset.addEventListener('click',resetView)
 motion.addEventListener('click',()=>setPaused(!muted))
 if(document.fullscreenEnabled&&document.documentElement.requestFullscreen){
   full.hidden=false
   full.addEventListener('click',async()=>{
     try{
       if(document.fullscreenElement)await document.exitFullscreen()
       else {
         await document.documentElement.requestFullscreen()
         ownsFull=true
         if(!modal.open)leaveFull()
       }
     }catch{full.hidden=true}
   })
   document.addEventListener('fullscreenchange',()=>{
     if(!document.fullscreenElement)ownsFull=false
     full.title=document.fullscreenElement?'Exit full screen':'Full screen';full.setAttribute('aria-label',full.title)
     if(open)measure()
   })
 }
 function leaveFull(){
   if(ownsFull&&document.fullscreenElement===document.documentElement)document.exitFullscreen().catch(()=>{})
   ownsFull=false
 }
 reduced.addEventListener('change',()=>{if(open)setPaused(reduced.matches)})
 document.addEventListener('visibilitychange',()=>{last=0;if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(open){dirty=true;request()}})
 if(window.ResizeObserver)new ResizeObserver(()=>{if(open)measure()}).observe(modal)
 window.addEventListener('resize',()=>{if(open)measure()})
 function recover(){
   const copy=canvas.cloneNode(false)
   canvas.replaceWith(copy);canvas=copy;canvas.hidden=true;
   engine=fallback3d(canvas,environment,api)
   dirty=true;last=0;request()
 }
 async function init(){
   environment.src=api.backdrop
   try{
     await environment.decode()
     if(!open)return
     const original=canvas
     canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();dead=true;recover()},{once:true})
     const hardware=await gemstone(canvas,environment,api,matchMedia('(pointer:coarse)').matches)
     if(!dead&&original===canvas&&hardware)engine=hardware
   }catch{}
   if(!engine)recover()
 }
 async function launch(index,pose){
   open=true;last=0;slow=0;quality=1;turn=null;handles.clear()
   const id=++serial
   measure();setPaused(reduced.matches||document.body.classList.contains('still'))
   state.zoom=magnify=1;state.pitch=incline=0;state.yaw=heading=index*arc
   state.t=.34
   const home=pose?api.cellPose(0):null
   state.poseOffset=pose?pose.map((v,i)=>v-home[i]):null
   study(index,false)
   if(!engine){
     try{await(ready??=init())}finally{ready=null}
   }
   if(open&&id===serial){
     if(!engine)throw new Error('No renderer available')
     request()
   }
 }
 return {open:launch,close(){open=false;turn=null;leaveFull();serial++;handles.clear();cancelAnimationFrame(raf);raf=0;canvas.hidden=true;modal.classList.remove('q-set');last=0}}
}
