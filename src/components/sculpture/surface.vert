precision highp float;
attribute vec2 uv;
uniform float time;
uniform vec3 rotation;
uniform vec3 form;
uniform float scale;
varying vec3 normal;
varying vec3 across;
varying vec3 point;
varying vec2 param;
varying float occlusion;
const float TAU = 6.28318530718;

mat2 rotate(float a){
  float c=cos(a), s=sin(a);
  return mat2(c,s,-s,c);
}

vec3 orient(vec3 v){
  v.yz = rotate(rotation.x)*v.yz;
  v.xz = rotate(rotation.y)*v.xz;
  v.xy = rotate(rotation.z)*v.xy;
  return v;
}

// Closed paths, all wound in the same direction at the seam.
vec3 path(float t) {
  vec3 knot=vec3(sin(t)+2.*sin(2.*t),cos(t)-2.*cos(2.*t),1.1*sin(3.*t));
  vec3 loop=vec3(2.45*sin(t),-1.8*sin(2.*t),1.28*cos(t));
  vec3 wave=vec3(2.12*sin(t),-2.12*cos(t),1.3*sin(3.*t));
  return knot*form.x + loop*form.y + wave*form.z;
}

vec3 surface(float t,float v){
  vec3 T=normalize(path(t+.002)-path(t-.002));
  vec3 N=normalize(vec3(T.y,-T.x,0.));
  vec3 B=cross(N,T);
  float angle=2.*t+.49*sin(t*3.+time*.38)+time*.19;
  vec2 shape=vec2(cos(v),sin(v))*vec2(1.055,.65);
  float radius=.89+.1*cos(3.*t-time*.5);
  radius=mix(radius,1.19,form.z)*pow(dot(form,form),1.65);
  vec2 offset=rotate(angle)*shape*radius;
  return path(t)+N*offset.x+B*offset.y;
}

void main(){
  float t=uv.x*TAU;
  float v=uv.y*TAU;
  param=vec2(t,v);
  vec3 center=surface(t,v);
  vec3 longAxis=surface(t+.001,v)-surface(t-.001,v);
  vec3 shortAxis=surface(t,v+.002)-surface(t,v-.002);
  vec3 n=normalize(cross(longAxis,shortAxis));
  normal=orient(n);
  across=orient(normalize(shortAxis));
  // Sample the spine to approximate contact shadows where strands overlap.
  float shade=0.;
  for(int i=0;i<22;i++){
    vec3 d=path(float(i)*TAU/22.)-center;
    float dist=max(.0001,length(d));
    shade=max(shade,max(0.,dot(n,d)/dist)*clamp(1.4-.52*dist,0.,1.));
  }
  occlusion=shade;
  point=orient(center);
  float w=1.-point.z*.035;
  gl_Position=vec4(point.xy*scale,-point.z*.17,w);
}
