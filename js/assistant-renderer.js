// Assistant is built from rounded shells, articulated limbs and spline tubing. Units are local to the
// robot, with its face pointing along +Z. No model, textures or 3D library.
const vertex = `
  attribute vec3 position, normal;
  uniform mat3 rotation;
  uniform vec3 centre, size;
  varying vec3 world, surface, local;
  void main() {
    local = position;
    world = centre + rotation * (position * size);
    surface = rotation * (normal / size);
    gl_Position = vec4(world.xy * .526, -world.z * .24, 1.0 - world.z * .09);
  }
`;

const fragment = `
  precision highp float;
  varying vec3 world, surface, local;
  uniform int material;
  uniform vec4 face;   // gaze, blink, speech aperture
  uniform vec3 mood;   // expression, pulse strength, time

  float saturate(float x) { return clamp(x, 0., 1.); }
  float sq(float x) { return x*x; }
  float band(float x, float r, float blur) { return 1. - smoothstep(r-blur, r+blur, abs(x)); }
  float segment(vec2 p, vec2 a, vec2 b) {
    vec2 v = b-a;
    return length(p-a-v*saturate(dot(p-a, v)/dot(v,v)));
  }

  // A dark studio with a large, cool overhead panel and two narrow strips.
  vec3 lightBox(vec3 r, float rough) {
    float slope = r.y - .13*r.x;
    float sky = smoothstep(.26, .94, slope);
    float top = band(slope-.71,.115,rough)*band(r.x+.36,.5,rough);
    float side = band(r.x-.76,.063,rough)*band(r.y-.07,.53,rough);
    float edge = band(r.x+.87,.052,rough)*band(r.y+.12,.45,rough);
    float bounce = band(slope+.72,.09,rough+.06);
    return vec3(.04,.06,.14) + vec3(.4,.48,.74)*sky
      + vec3(1.,1.,1.)*top + vec3(.55,.77,1.)*side
      + vec3(.53,.37,.94)*edge + vec3(.34,.31,.65)*bounce;
  }

  // Reflect two warm softboxes, the dark horizon and a sharp light strip.
  // A pale edge and deeper shadows keep a thin bevel readable at phone size.
  vec3 champagne(vec3 r, float rim) {
    float h=r.y+.17*r.x;
    float strip=band(h-.43,.091,.074)+.63*band(h+.39,.09,.061);
    float side=band(r.x+.59,.062,.066)+.47*band(r.x-.84,.067,.043);
    float floorLight=smoothstep(.06,.85,abs(h+.08));
    vec3 metal=mix(vec3(.405,.212,.061),vec3(.962,.754,.414),floorLight);
    metal+=vec3(.14,.123,.063)*smoothstep(-.66,.81,r.z);
    metal+=vec3(.26,.254,.215)*rim;
    metal+=vec3(.48,.433,.392)*(strip+.62*side);
    metal+=vec3(.184,.205,.279)*smoothstep(.29,.85,h);
    return metal;
  }

  // The optics, eyelids and articulated mouth live on the curved visor.
  vec3 display(vec2 uv, vec3 glass, float rim) {
    vec3 led = vec3(.105,.94,.905);
    vec3 col = vec3(.009,.022,.064) + vec3(.02,.055,.098)*smoothstep(-.45,1.,uv.y);
    col += glass * (.117+.39*rim) + rim * vec3(.048,.13,.194);
    // A curved catchlight winds around the upper lip of the sapphire glass.
    float sail=band(uv.y-.787+.49*sq(uv.x+.113),.087,.076);
    col+=vec3(.16,.235,.31)*sail*smoothstep(-.086,.85,-uv.x);
    col+=vec3(.052,.23,.21)*smoothstep(.68,.99,length(uv))*smoothstep(-.09,1.,-uv.y);
    vec2 p = uv - vec2(face.x*.075,face.y*.088);
    float lift = mood.x;
    vec2 e = vec2(abs(p.x)-.399, (p.y-.132-.035*lift)*.69);
    float open = 1.-face.z;
    float d = length(vec2(e.x,max(abs(e.y)-.041*open,0.))) - .133*open;
    d = mix(d,abs(e.y+.02+.055*sq(e.x/.15))-.021,face.z);
    d = max(d, abs(e.x)-.155);
    col += led*(.32*exp(-18.*max(d,0.))+.095*exp(-8.*length(e)));
    col = mix(col,mix(led,vec3(.89,1.,1.),saturate(.16+e.y*2.85-d*3.37)),
              1.-smoothstep(-.009,.009,d));
    col+=vec3(.39,.24,.25)*open*band(length(e-vec2(-.031,.074)),.048,.015);
    // Smile flexes at the corners. Aperture follows the current syllable.
    vec2 lip = vec2(p.x,p.y+.407);
    float width = .158 - face.w*.058 + .037*lift;
    float sx = clamp(lip.x, -width,width);
    float curve = (.084+.066*lift) * sq(sx/width);
    float gate = 1.0 - sq(sx/width);
    float mouth = length(vec2(lip.x-sx,max(0.,abs(lip.y-curve)*.66-face.w*.085*gate)))-.021;
    col += led*(.56*exp(-26.*max(mouth,0.)) + .85*band(mouth+.02,.019,.009));
    return col;
  }

  void main() {
    vec3 n = normalize(surface);
    vec3 v = normalize(vec3(0.,0.,11.11)-world);
    vec3 r = reflect(-v,n);
    float rim = pow(1.-saturate(dot(n,v)), 3.);
    vec3 key = normalize(vec3(-.68,1.,.85));
    float diffuse = saturate(.49+.51*dot(n,key));
    float accent = smoothstep(.28,1.,dot(n,normalize(vec3(.85,.18,-.18))));
    float edge = smoothstep(.28,1.,dot(n,normalize(vec3(-.95,-.52,-.16))));
    vec3 edgeLight = vec3(.062,.492,.572)*accent + vec3(.395,.305,.647)*edge;
    vec3 glass = lightBox(r, .085);
    vec3 col;
    if (material == 0 || material == 1 || material == 9) {
      // Satin ceramic with a little cool reflected light under the chin.
      col=mix(vec3(.193,.239,.354),vec3(.994,.97,.923),pow(diffuse,1.04));
      col+=glass*(.089+.19*rim)+edgeLight*.55;
      col+=vec3(.17,.131,.059)*smoothstep(.43,.97,-n.y);
      col+=vec3(.144,.122,.094)*band(r.x+.49,.095,.075)*band(r.y-.32,.49,.082);
      if(material==1) col*=1.-.58*smoothstep(.26,1.,local.y);
      // Inlaid initials are only visible when the visitor turns Assistant around.
      if (material==9 && local.z<-.83) {
        vec2 p = vec2(-local.x, .763*local.y);
        float j = segment(p,vec2(-.054,.132),vec2(-.054,-.043));
        j=min(j,abs(length(p-vec2(-.122,-.043))-.068)+step(-.043,p.y));
        float monogram=min(j,segment(p,vec2(.03,-.118),vec2(.03,.127)));
        monogram=min(monogram,segment(p,vec2(.03,.127),vec2(.106,.127)));
        monogram=min(monogram,segment(p,vec2(.03,.002),vec2(.106,.002)));
        monogram=min(monogram,abs(length(p-vec2(.106,.0645))-.0625)+step(p.x,.106));
        monogram=min(monogram,segment(p,vec2(.096,0.),vec2(.177,-.114)));
        col=mix(col,col*.43,band(monogram,.028,.005));
        col=mix(col,champagne(r,rim),band(monogram,.02,.005));
      }
    } else if (material == 2) {
      col=vec3(.022,.027,.075)*(.7+diffuse)+glass*(.137+.48*rim)+edgeLight*.34;
    } else if (material == 3) {
      col=vec3(.005,.035,.063)+vec3(.008,.398,.391)*pow(diffuse,1.5);
      col+=lightBox(r,.058)*(.203+.57*rim)+edgeLight*.69;
    } else if (material == 4) {
      col=display(local.xy,glass,rim);
    } else if (material == 5) {
      col=vec3(.08,.88,.93)+.35*diffuse+glass*.4;
    } else if (material == 6) {
      col=champagne(r,rim);
    } else if (material == 7) {
      col = vec3(.032,.034,.15)+glass*.085+edgeLight*.25;
      vec2 p=vec2(local.x,local.y);
      float line=min(segment(p,vec2(-.78,.01),vec2(-.36,.01)),segment(p,vec2(-.36,.01),vec2(-.14,.46)));
      line=min(line,segment(p,vec2(-.14,.46),vec2(.1,-.42)));
      line=min(line,segment(p,vec2(.1,-.42),vec2(.33,.04)));
      line=min(line,segment(p,vec2(.33,.04),vec2(.77,.04)));
      float sweep=fract(p.x*.5-mood.z*.7);
      col+=vec3(.16,1.,.872)*(band(line,.077,.03)+(.17+.47*mood.y+.5*pow(sweep,6.))*exp(-7.*line));
    } else {
      // Examination lamp with a cross cut into the face of the lens.
      vec2 q=abs(local.xy);
      float crossMark=band(min(q.x,q.y),.205,.026)*band(max(q.x,q.y),.647,.023);
      float radius=length(local.xy);
      col=vec3(.006,.06,.125)+edgeLight*.34+glass*.21;
      float tick=sin(atan(local.y,local.x)*32.);
      col+=vec3(.98,.716,.283)*band(radius-.843,.064,.036)*(.39+.35*tick);
      col+=vec3(.03,.73,.76)*(.37*exp(-1.7*radius)+.47*band(radius-.717,.028,.015));
      col+=vec3(.23,.98,.891)*crossMark;
      col+=vec3(.46,.26,.25)*crossMark*smoothstep(-.427,.38,local.y);
    }
    gl_FragColor=vec4(col,1.);
  }
`;

const { sin, cos, PI } = Math;
const rotateX = a => [1,0,0, 0,cos(a),sin(a), 0,-sin(a),cos(a)];
const rotateY = a => [cos(a),0,-sin(a), 0,1,0, sin(a),0,cos(a)];
const rotateZ = a => [cos(a),sin(a),0, -sin(a),cos(a),0, 0,0,1];

function multiply(a, b) {
  const m = [];
  for (let i=0; i<9; i+=3) {
    for (let j=0; j<3; j++) m.push(a[j]*b[i]+a[j+3]*b[i+1]+a[j+6]*b[i+2]);
  }
  return m;
}
function joint([r,[x,y,z]], [a,b,c], orientation) {
  return [orientation ? multiply(r,orientation) : r, [
    x+r[0]*a+r[3]*b+r[6]*c, y+r[1]*a+r[4]*b+r[7]*c, z+r[2]*a+r[5]*b+r[8]*c
  ]];
}

// A superellipsoid's two exponents control the cross section and bevel.
// Batch all the meshes into the same pair of buffers.
function shapes(gl) {
  const vertices = [], indices = [];
  function power(n,k) { return Math.sign(n)*Math.pow(Math.abs(n)<1e-7?0:Math.abs(n),k); }
  function mesh(edge, contour, steps) {
    const start = vertices.length/6, offset = indices.length, rows = steps/2;
    for (let j=0; j<=rows; j++) {
      const b = (j/rows-.5)*PI;
      for (let i=0; i<=steps; i++) {
        const a = i/steps*2*PI;
        for (const part of [0,1]) {
          const n = part ? 2-edge : edge, m = part ? 2-contour : contour;
          const ring = power(cos(b), n);
          vertices.push(ring*power(cos(a),m),ring*power(sin(a),m),power(sin(b),n));
        }
        if (i && j) {
          const p=start+j*(steps+1)+i, q=p-steps-1;
          indices.push(q-1,q,p,q-1,p,p-1);
        }
      }
    }
    return [indices.length-offset,offset*2];
  }
  // Catmull-Rom centreline for the stethoscope, frames and bridge.
  // A transported normal avoids twists as the tubes turn in 3D.
  function tube(knots,radius,slices=6) {
    const start=vertices.length/6, offset=indices.length, sides=10;
    const unit = v => { const d=Math.hypot(...v); return v.map(x=>x/d); };
    const cross = ([x,y,z],[a,b,c]) => [y*c-z*b,z*a-x*c,x*b-y*a];
    let normal=[0,0,1];
    const end=knots.length-1;
    for(let j=0;j<=end*slices;j++) {
      const index=Math.min(end-1,Math.floor(j/slices)), t=j/slices-index;
      const p=knots[Math.max(index-1,0)], q=knots[index], r=knots[index+1], s=knots[Math.min(index+2,end)];
      const centre=[], axis=[];
      for(let k=0;k<3;k++) {
        const a=(r[k]-p[k])/2, b=p[k]-2.5*q[k]+2*r[k]-.5*s[k], c=1.5*(q[k]-r[k])+.5*(s[k]-p[k]);
        centre.push(q[k]+t*(a+t*(b+t*c)));
        axis.push(a+t*(2*b+3*c*t));
      }
      const binormal=unit(cross(axis,normal));
      normal=unit(cross(binormal,axis));
      for(let i=0;i<=sides;i++) {
        const a=i*2*PI/sides;
        const n=normal.map((v,k)=>v*cos(a)+binormal[k]*sin(a));
        vertices.push(...centre.map((v,k)=>v+n[k]*radius),...n);
        if(i && j) {
          const u=start+j*(sides+1)+i, v=u-sides-1;
          indices.push(v-1,v,u,v-1,u,u-1);
        }
      }
    }
    return [indices.length-offset,offset*2];
  }
  // Most of the parts are a few pixels wide. Save the high-density
  // grid for the curved face and its reflections.
  const list = [mesh(1,1,16),mesh(.8,.78,48),mesh(.42,1,24),mesh(.74,.91,20)];
  list.push(tube([[-.367,.507,-.218],[-.54,.485,.026],[-.593,.29,.32],[-.497,.054,.51],
    [-.394,-.157,.583],[-.241,-.274,.594],[-.094,-.226,.635],[-.026,.04,.666],
    [.024,.284,.623],[.134,.505,.547],[.343,.559,.182],[.358,.47,-.14]],.052));
  list.push(tube([[.358,.47,-.14],[.52,.483,.042],[.576,.356,.313],[.482,.18,.505],[.404,.068,.569]],.052));
  // Wire frames follow the contour of the visor.
  const frame=[];
  for(let i=0;i<=32;i++) {
    const a=i/32*PI*2;
    const x=.39+.318*power(cos(a),.85), y=.099+.252*power(sin(a),.85);
    const xy=Math.pow(x,2/.78)+Math.pow(Math.abs(y/.683),2/.78);
    frame.push([x,y,.45+.597*Math.pow(1-Math.pow(xy,.78/.8),.4)]);
  }
  list.push(tube(frame,.021,2));
  list.push(tube([[-.078,.104,1.043],[0,.149,1.05],[.078,.104,1.043]],.019));
  const strap=[];
  for (let i=0;i<=44;i++) {
    const a=i*PI/22;
    strap.push([.812*power(cos(a),.845),.604-.031*sin(a),.687*power(sin(a),.85)]);
  }
  list.push(tube(strap,.071,2));
  // Wraparound temples attach the gold spectacles to the earpieces.
  list.push(tube([[.702,.093,.91],[.819,.096,.854],[.98,.096,.671],[1.081,.074,.416],[1.135,.052,.248]],.021));
  const bezel=[], cuff=[];
  for (let i=0;i<=64;i++) {
    const a=i*PI/32;
    bezel.push([.963*power(cos(a),.78),.676*power(sin(a),.78),.619]);
    cuff.push([.17*power(cos(a),.85),-.159,.214*power(sin(a),.85)]);
  }
  list.push(tube(bezel,.023,2),tube(cuff,.023,1));
  function upload(type, arr) {
    gl.bindBuffer(type,gl.createBuffer());
    gl.bufferData(type,arr,gl.STATIC_DRAW);
  }
  upload(gl.ARRAY_BUFFER,new Float32Array(vertices));
  upload(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
  return list;
}

export function createAssistant(canvas) {
  const gl = canvas.getContext('webgl',{alpha:true,antialias:true,powerPreference:'low-power'});
  if (!gl) return null;
  const program = gl.createProgram();
  function attach(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader,source);
    gl.compileShader(shader);
    gl.attachShader(program,shader);
    gl.deleteShader(shader);
  }
  attach(gl.VERTEX_SHADER,vertex);
  attach(gl.FRAGMENT_SHADER,fragment);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program,gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(program));
  }
  gl.useProgram(program);
  const geo = shapes(gl);
  for (const [attr,offset] of [['position',0],['normal',12]]) {
    const i=gl.getAttribLocation(program,attr);
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i,3,gl.FLOAT,false,24,offset);
  }
  const slot = {};
  for (const name of ['rotation','centre','size','material','face','mood']) slot[name]=gl.getUniformLocation(program,name);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.clearColor(0,0,0,0);

  function part(frame,shape,material,extent) {
    const [count,offset]=geo[shape];
    gl.uniformMatrix3fv(slot.rotation,false,frame[0]);
    gl.uniform3fv(slot.centre,frame[1]);
    gl.uniform3fv(slot.size,extent);
    gl.uniform1i(slot.material,material);
    gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_SHORT,offset);
  }
  function draw({time, yaw, pitch, roll, lookX, lookY, blink, talk, wave, smile, turn}) {
    gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
    gl.uniform4f(slot.face,lookX,lookY,blink,talk);
    gl.uniform3f(slot.mood,smile,talk,time);
    const base=[rotateY(turn+yaw*.38),[0,-.046+sin(2.5*time)*.052,0]];
    const body=joint(base,[0,-.817,0],rotateZ(roll*.56));
    const head=joint(base,[0,.423,0], multiply(rotateZ(roll),multiply(rotateY(yaw*.62),rotateX(pitch))));
    // Porcelain shell, gasket, curved display and wire spectacles.
    part(head,1,9,[1.088,.837,.843]);
    part(joint(head,[0,-.047,.285]),1,2,[1.039,.751,.641]);
    part(joint(head,[0,-.047,.344]),1,2,[1.002,.711,.625]);
    part(joint(head,[0,-.047,.402]),1,4,[.989,.683,.594]);
    const frames=joint(head,[0,-.047,0]);
    part(frames,10,6,[1,1,1]);
    part(frames,6,6,[1,1,1]);
    part(frames,9,6,[1,1,1]);
    gl.frontFace(gl.CW);
    part(frames,6,6,[-1,1,1]);
    part(frames,9,6,[-1,1,1]);
    gl.frontFace(gl.CCW);
    part(frames,7,6,[1,1,1]);
    // An asymmetric headband and adjustable doctor's lamp.
    part(head,8,3,[1,1,1]);
    const lamp=joint(head,[-.27,.693,.619],multiply(rotateY(-.192),rotateX(-.16+.066*sin(time*2.4))));
    part(lamp,2,2,[.315,.315,.128]);
    part(joint(lamp,[0,0,.078]),2,6,[.299,.299,.091]);
    part(joint(lamp,[0,0,.116]),2,8,[.246,.246,.081]);
    for (const side of [-1,1]) {
      const ear=joint(head,[side*1.046,-.035,-.035],rotateY(side*PI/2));
      part(ear,2,2,[.387,.387,.127]);
      part(joint(ear,[0,0,.056]),2,6,[.376,.376,.097]);
      part(joint(ear,[0,0,.109]),2,3,[.33,.33,.103]);
      part(joint(ear,[0,0,.18]),2,5,[.283,.283,.042]);
      part(joint(ear,[0,0,.213]),2,0,[.257,.257,.072]);
      part(joint(ear,[0,0,.278]),2,6,[.112,.112,.027]);
    }
    // Floating coat, stethoscope and pulse display.
    part(joint(body,[0,.4,0]),2,2,[.383,.306,.379]);
    part(body,3,1,[.683,.608,.555]);
    part(joint(body,[0,-.531,0]),2,6,[.44,.067,.413]);
    part(joint(body,[0,-.57,0]),2,3,[.389,.055,.37]);
    part(joint(body,[0,-.604,0]),2,5,[.324,.042,.278]);
    part(body,4,3,[1,1,1]);
    part(body,5,3,[1,1,1]);
    part(joint(body,[-.02,.086,.66],multiply(rotateZ(-.149),rotateX(1.401))),2,6,[.067,.068,.073]);
    part(joint(body,[-.465,-.008,.536],multiply(rotateZ(.46),rotateX(1.242))),2,6,[.067,.068,.073]);
    const bell=joint(body,[.347,.019,.561],rotateY(.30));
    part(bell,2,2,[.203,.203,.071]);
    part(joint(bell,[0,0,.057]),2,6,[.18,.18,.047]);
    part(joint(bell,[0,0,.082]),2,7,[.143,.143,.044]);
    // Articulated shoulders, with an open palm on the greeting side.
    for(const s of [-1,1]) {
      const pose = s>0 ? wave : 0;
      const shoulder=joint(body,[s*.663,.129,0],rotateZ(s*(.38+.092*sin(2.5*time+s)+pose*1.43)));
      part(shoulder,0,2,[.207,.204,.21]);
      part(joint(shoulder,[0,-.117,0]),3,3,[.206,.155,.221]);
      const arm=joint(shoulder,[0,-.345,.08],rotateX(-.24-.2*pose));
      part(arm,3,0,[.192,.295,.239]);
      part(arm,11,6,[1,1,1]);
      const hand=joint(arm,[0,-.26,.04],multiply(rotateZ(s*(pose*1.24-.29)),rotateX(-.24)));
      part(hand,0,2,[.128,.126,.14]);
      part(joint(hand,[0,-.125,0]),3,0,[.168,.17,.131]);
      for (let j=-1;j<=1;j++) {
        const finger=joint(hand,[.095*j,-.21,0],rotateZ(j*(.11+.14*pose)));
        part(joint(finger,[0,-.087,0]),3,0,[.061,.13-.02*Math.abs(j),.082]);
      }
      part(joint(hand,[.145,-.112,.081],rotateZ(.82)),3,0,[.071,.114,.084]);
    }
  }
  function resize(length, economical = false) {
    const dpr=economical ? 1.12 : Math.min(2.5,Math.max(1.85,window.devicePixelRatio||1));
    const n=Math.min(720,Math.max(128,Math.ceil(length*dpr)));
    if(canvas.width!==n || canvas.height!==n) {
      canvas.width=canvas.height=n;
      gl.viewport(0,0,n,n);
    }
  }
  resize(canvas.clientWidth);
  return {draw,resize};
}
