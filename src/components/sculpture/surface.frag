precision highp float;
uniform float time;
varying vec3 normal;
varying vec3 across;
varying vec3 point;
varying vec2 param;
varying float occlusion;

float band(float x, float width){
  float d=x/width;
  return 1./(1.+d*d);
}
float softbox(float h,float w){
  return 1.-smoothstep(w*.3,w,abs(h));
}

void main(){
  vec3 v=normalize(vec3(0.,0.,28.57)-point);
  vec3 N=normalize(normal);
  vec3 B=normalize(across);
  float t=param.x, a=param.y;
  // Fine longitudinal grooves run along the changing cross section.
  float flow=a+.38*sin(3.*t-time*.48)+t;
  float phase=flow*72.;
  float ridge=.5+.5*cos(phase);
  float depth=clamp(.68+.19*point.z,0.16,1.);
  float ao=pow(1.-occlusion*.93,1.9);
  float facing=min(1.,abs(dot(v,N)));
  float edge=pow(1.-facing,3.);
  float strength=.3+.7*smoothstep(-.6,.5,sin(3.*flow));
  vec3 n=normalize(N+B*(.024*sin(phase)*strength+.11*sin(flow*5.)));
  vec3 r=reflect(-v,n);
  vec3 chrome=vec3(.96,.98,1.);
  vec3 orange=vec3(1.,.295,.066);
  vec3 warm=vec3(1.,.44,.16);
  // Reflect soft studio lights and narrow warm strips in the surface.
  float top=r.y-.32*r.x;
  float side=r.x+.18*r.y-.34*r.z;
  float white=softbox(top-.67,.28)*(.68+.32*r.z)
    +band(top-.32,.023)*.8+band(top-.24,.009)*.65
    +.62*band(side+.69,.1)+.46*band(side+.9,.025)
    +.125*softbox(r.z-.84,.13);
  float bottom=r.y+.5*r.x+.7;
  float heat=softbox(bottom,.39)*.88+band(side-.89,.2)*1.3+band(bottom-.43,.036);
  vec3 col=vec3(.045,.048,.057)+chrome*white+orange*heat;
  col+=.5*warm*(band(bottom,.073)+band(side-.8,.03));
  col+=edge*.5*mix(chrome,orange,.6-.4*N.y);
  col=pow(col,vec3(1.65,1.44,1.42))*.86*ao*depth*(1.-.68*strength*pow(ridge,3.));
  float glow=sin(2.*flow+.45);
  float flare=sqrt(depth)*(.6+.4*ao)*(.85+.35*sin(6.*t-time*1.5));
  col+=orange*band(glow,.17)*.58*flare;
  col+=warm*band(glow,.039)*1.9*flare;
  col+=orange*band(glow-.24,.016);
  gl_FragColor=vec4(col,1.);
}
