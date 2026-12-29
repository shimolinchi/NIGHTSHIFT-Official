// Stylized 3D harbor, projected from world space.
const port=(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),base=document.createElement('canvas'),still=base.getContext('2d');
base.width=canvas.width;base.height=canvas.height;
let g,X=0,Y=0,a=0,b=0,request,last=0,redraw=true,seed=146,s,c,h,v;
const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
const P=([x,z,y=0])=>[789+(x*c-z*s)*1.16,354+((z*c+x*s)*h-y*v)*1.16];
function line(points,color,w=1,fill){
 g.beginPath();for(const p of points)g.lineTo(...P(p));if(fill){g.closePath();g.fillStyle=fill;g.fill()}
 g.lineWidth=w;g.strokeStyle=color;g.stroke()
}
const mesh='#db7439ad',lit='#ffbf70',cool='#ff9849',hot='#fffad2';
function box(x,z,w,d,t,color=mesh,win=false){
 const A=[x,z,t],B=[x+w,z,t],C=[x+w,z+d,t],D=[x,z+d,t];
 line([B,C,[x+w,z+d],[x+w,z]],color,.83,'#271303');
 line([D,C,[x+w,z+d],[x,z+d]],color,.83,'#4a210a');
 if(win){
  for(let i=3;i<t;i+=4){
   line([[x,z+d,i],[x+w,z+d,i],[x+w,z,i]],'#ff9f5556',.62)
   for(let j=2;j<w-2;j+=4)if(rand()>.62)line([[x+j,z+d,i],[x+j+2,z+d,i]],cool,.95)
  }
 }
 line([A,B,C,D],color,1,win?'#753711':'#5e290b');
}
function circle(r,start=0,len=6.29,color=mesh,width=1){
 const arr=[];for(let n=0;n<=100;n++){const t=start+len*n/100;arr.push([Math.cos(t)*r,Math.sin(t)*r])}line(arr,color,width);
}
function lamp(p,col,size=3){
 const [x,y]=P(p);const glow=g.createRadialGradient(x,y,0,x,y,size*5);glow.addColorStop(0,col);glow.addColorStop(.23,col+'66');glow.addColorStop(1,col+'00');
 g.fillStyle=glow;g.fillRect(x-size*5,y-size*5,size*10,size*10);g.fillStyle='#fff';g.beginPath();g.arc(x,y,size*.64,0,7);g.fill()
}
function crane(x,z){
 for(const m of [0,22]){
  const i=x+m;
  line([[i,z],[i,z,63],[i,z+57,63],[i,z+57,59],[i,z-28,59],[i,z-28,63],[i,z,63],[i,z+8,92],[i,z+52,63]],lit,1.4);
  line([[i,z-27,63],[i,z+8,92],[i,z+18,63],[i,z+18],[i,z,46],[i,z+18,46],[i,z]],cool,1.2);
  line([[i,z+43,59],[i,z+43,31]],lit);lamp([i,z+8,92],hot,2)
 }
 for(const t of [-28,0,18,43,57])line([[x,z+t,63],[x+22,z+t,63]],lit,1.4)
 line([[x,z+43,31],[x+22,z+43,31]],hot,3)
}
function bake(){
 seed=146;s=Math.sin(.49+a*.54);c=Math.cos(.49+a*.54);h=.51+b*.19;v=Math.sqrt(1-h*h);
 g=still;g.setTransform(1.6,0,0,1.6,0,0);g.clearRect(0,0,1200,675);
 g.save();g.beginPath();g.rect(420,86,705,463);g.clip();
 for(let i=-340;i<=340;i+=20){line([[i,-340],[i,340]],'#ff9a4221',.7);line([[-340,i],[340,i]],'#ff9a4221',.7)}
 for(let i=0;i<1800;i++){let x=rand()*620-310,z=rand()*540-270;line([[x,z],[x+rand()*7,z]],'#ff9e6347',.7)}
 for(let r of [175,245,272,280])circle(r,0,6.29,'#f87d2d97',1)
 for(let i=0;i<180;i++){let f=i*Math.PI/90;line([280,i%5?285:292].map(r=>[Math.cos(f)*r,Math.sin(f)*r]),cool,.82)}
 box(-226,-114,452,224,5,cool);
 for(let i=-196;i<188;i+=29){
  let t=20+Math.pow(rand(),2)*105;box(i,-106,25,26,t,mesh,true);
  if(t>70){box(i+4,-101,16,15,t+10,cool,true);line([[i+11,-95,t+10],[i+11,-95,t+26]],cool);lamp([i+11,-95,t+26],hot,2)}
 }
 for(let i=-206;i<213;i+=13)line([[i,-53,6],[i+6,-53,6]],cool,.8)
 for(let z=-37;z<45;z+=13)for(let x=-184;x<=158;x+=32){
  if(Math.abs(x)<41||rand()<.16)continue;
  const t=11+Math.floor(rand()*3)*6;
  box(x,z,26,9,t,rand()<.1?'#ffe484':'#dc813a');
  for(let k=2;k<26;k+=3)line([[x+k,z,t],[x+k,z+9,t]],mesh,.7)
 }
 const route=[[-205,51,6],[-205,-42,6],[-194,-60,6],[182,-60,6],[202,-42,6],[202,47,6],[189,62,6],[-192,62,6],[-205,51,6]];
 g.shadowColor=lit;g.shadowBlur=12;line(route,lit,2.7);g.shadowBlur=0;
 for(let x=-214;x<213;x+=12)line([[x,103,6],[x+6,103,6]],lit,1.25)
 for(let x of [-155,-68,90,155])crane(x,82);
 for(let i=-220;i<=224;i+=28)lamp([i,111,6],cool,2.3);
 g.globalCompositeOperation='destination-in';
 let mask=g.createRadialGradient(789,328,146,789,328,365);mask.addColorStop(0,'white');mask.addColorStop(.78,'#ffffffc0');mask.addColorStop(1,'transparent');
 g.fillStyle=mask;g.fillRect(0,0,1200,675);g.restore();redraw=false;
}
function draw(ms){
 if(Math.abs(X-a)+Math.abs(Y-b)>.002){a+=(X-a)*.19;b+=(Y-b)*.19;redraw=true}
 if(redraw)bake();
 g=ctx;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1920,1080);g.drawImage(base,0,0);
 g.setTransform(1.6,0,0,1.6,0,0);
 let angle=ms/3000;
 circle(272,angle,1.1,lit,2);circle(272,angle+3.14,.44,lit,2);
 lamp([(ms/12)%376-191,62,8],hot,5);lamp([180-(ms/15)%372,-60,8],lit,4);
 if(document.querySelector('[data-screen=map]')){
  const x=(ms/10)%450-225;
  line([[x,-113,6],[x,-113,128],[x,110,128],[x,110,6]],lit,1,'#ff8f3725');
  line([[x,-113,6],[x,110,6]],'#fff',2)
 }
}
function tick(ms){if(ms-last>32){draw(ms);last=ms}request=requestAnimationFrame(tick)}
function set(on,quiet){cancelAnimationFrame(request);X=Y=a=b=0;redraw=true;if(on){draw(0);if(!quiet)request=requestAnimationFrame(tick)}}
set.pointer=(x,y)=>{X=x;Y=y};return set
})();
