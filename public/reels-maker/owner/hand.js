/* ReelsLab 소유자 전용 템플릿: 손글씨 명언 (+ 책 정보 2페이지)
   이 파일은 서버(_middleware)가 소유자 초대 링크로 들어온 사람에게만 보내 줘요. */
(function(){
if(typeof TPL==='undefined'||TPL.some(t=>t.id==='hand'))return;

const fl=document.createElement('link');fl.rel='stylesheet';
fl.href='https://fonts.googleapis.com/css2?family=Gaegu:wght@400;700&family=Caveat:wght@500;600&family=Ma+Shan+Zheng&display=swap';
document.head.appendChild(fl);

const INK='#161616',BG='#FBFAF7',BAR='#F3E8DC',HL='rgba(245,200,66,.85)';
const KO='"Gaegu",cursive',EN='"Caveat",cursive',ZH='"Ma Shan Zheng","Noto Serif SC",serif';
const has=s=>!!String(s||'').trim();
const P1=9,P2=5;

function paper(c){
 c.fillStyle=BG;c.fillRect(0,0,W,H);
 const g=c.createRadialGradient(W/2,H*.45,300,W/2,H*.45,1250);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(120,110,95,.10)');c.fillStyle=g;c.fillRect(0,0,W,H);
}
function linkIcon(c,x,y){c.save();c.translate(x,y);c.rotate(-Math.PI/4);c.beginPath();c.roundRect(-30,-11,32,22,11);c.stroke();c.beginPath();c.roundRect(-2,-11,32,22,11);c.stroke();c.restore()}
function bookIcon(c,x,y){c.beginPath();c.moveTo(x,y-18);c.lineTo(x,y+18);c.moveTo(x,y-18);c.quadraticCurveTo(x-12,y-22,x-26,y-18);c.lineTo(x-26,y+18);c.quadraticCurveTo(x-12,y+14,x,y+18);c.quadraticCurveTo(x+12,y+14,x+26,y+18);c.lineTo(x+26,y-18);c.quadraticCurveTo(x+12,y-22,x,y-18);c.stroke()}
function phonesIcon(c,x,y){c.beginPath();c.arc(x,y+2,22,Math.PI,0);c.stroke();rr(c,x-26,y-2,12,22,4);c.fill();rr(c,x+14,y-2,12,22,4);c.fill()}

function page1(c,t,img,F){
 paper(c);
 if(img&&(img.naturalWidth||img.width)){const iw=img.naturalWidth||img.width,ih=img.naturalHeight||img.height,bw=600,bh=480,k=Math.min(bw/iw,bh/ih),dw=iw*k,dh=ih*k,dx=(W-dw)/2,dy=250+(bh-dh)/2;
  const r=ease(prog(t,.1,1.4));c.save();c.beginPath();c.rect(0,dy-10,W,(dh+20)*r);c.clip();c.globalCompositeOperation='multiply';c.globalAlpha=Math.min(1,r*1.6);c.drawImage(img,dx,dy,dw,dh);c.restore()}
 c.textAlign='center';c.textBaseline='alphabetic';
 c.font=`700 104px ${KO}`;const lines=wrap(c,F.quote,940).slice(0,4),LH=118,y0=870;
 let shown=Math.floor(prog(t,1.3,3.7)*F.quote.replace(/\n/g,'').length);
 lines.forEach((ln,i)=>{const y=y0+i*LH,full=c.measureText(ln).width;
  if(i===lines.length-1){const hk=ease(prog(t,3.7,4.3));if(hk>0){c.fillStyle=HL;c.beginPath();const x0=W/2-full/2-26,x1=x0+(full+52)*hk;c.moveTo(x0,y-38);c.lineTo(x1,y-44);c.lineTo(x1+6,y+14);c.lineTo(x0+4,y+20);c.closePath();c.fill()}}
  const sv=ln.slice(0,Math.max(0,shown));shown-=ln.length;
  if(sv){c.fillStyle=INK;c.textAlign='left';c.fillText(sv,W/2-full/2,y);c.textAlign='center'}});
 let y=y0+(lines.length-1)*LH+150;
 if(has(F.en)){c.globalAlpha=ease(prog(t,4.4,5.1));c.fillStyle='#2A2A2A';c.font=`500 50px ${EN}`;
  const el=wrap(c,F.en,900).slice(0,3);el.forEach((l,i)=>c.fillText(l,W/2,y+i*58));y+=(el.length-1)*58+44;
  c.fillRect(W/2-90,y,180,2);y+=86;c.globalAlpha=1}
 if(has(F.zh)){c.globalAlpha=ease(prog(t,5,5.7));c.fillStyle='#1E1E1E';c.font=`400 50px ${ZH}`;
  const zl=wrap(c,F.zh,900).slice(0,2);zl.forEach((l,i)=>c.fillText(l,W/2,y+i*62));y+=(zl.length-1)*62+80;c.globalAlpha=1}
 if(has(F.who)){c.globalAlpha=ease(prog(t,5.6,6.2));c.fillStyle=INK;c.font=`600 64px ${EN}`;c.fillText(F.who,W/2,y);
  const ww=c.measureText(F.who).width;c.fillRect(W/2-ww/2-110,y-20,60,3);c.fillRect(W/2+ww/2+50,y-20,60,3);c.globalAlpha=1;y+=70}
 if(has(F.bar)){const k=ease(prog(t,6.2,6.9)),by=Math.max(y+20,1560)+(1-k)*40;c.globalAlpha=k;
  c.fillStyle=BAR;rr(c,80,by,920,92,46);c.fill();
  const music=/음악|노래|music|song|play/i.test(F.barLab);c.strokeStyle=INK;c.fillStyle=INK;c.lineWidth=5;c.lineCap='round';
  music?phonesIcon(c,160,by+46):bookIcon(c,160,by+48);
  c.textAlign='left';c.font=`700 44px ${KO}`;c.fillText(F.barLab,212,by+62);
  const lw=c.measureText(F.barLab).width;c.fillRect(212+lw+28,by+24,3,44);let bx=212+lw+62;
  if(music){c.beginPath();c.arc(bx+22,by+46,22,0,7);c.stroke();c.beginPath();c.moveTo(bx+15,by+34);c.lineTo(bx+33,by+46);c.lineTo(bx+15,by+58);c.closePath();c.fill();bx+=62}
  c.font=`500 46px ${EN}`;let bt=F.bar;while(c.measureText(bt).width>960-bx&&bt.length>2)bt=bt.slice(0,-2)+'…';c.fillText(bt,bx,by+60);
  if(music){c.save();c.translate(918,by-12);c.rotate(-.1);c.font='700 64px serif';c.fillText('♫',0,0);c.restore()}
  c.textAlign='center';c.globalAlpha=1}
}

function wline(c,a,b,seed){const n=10;c.beginPath();for(let i=0;i<=n;i++){const k=i/n,j=Math.sin(seed*13.7+i*2.3)*1.2;const px=a[0]+(b[0]-a[0])*k+j,py=a[1]+(b[1]-a[1])*k-j;i?c.lineTo(px,py):c.moveTo(px,py)}c.stroke()}

function page2(c,u,cov,F){
 paper(c);c.textAlign='center';c.textBaseline='alphabetic';c.strokeStyle=INK;c.fillStyle=INK;c.lineCap='round';c.lineJoin='round';
 const A=(a,b)=>ease(prog(u,a,b));
 if(has(F.p2lab)){c.globalAlpha=A(.1,.6);c.font=`700 54px ${KO}`;c.fillText(F.p2lab,W/2,190);const lw=c.measureText(F.p2lab).width;
  c.fillStyle=HL;c.fillRect(W/2-lw/2-14,205,(lw+28)*A(.4,.9),16);c.fillStyle=INK;c.globalAlpha=1}
 // 책: 올린 표지가 있으면 그 이미지, 없으면 손그림 책
 const k=A(.3,1.1),bx=360,by=270+(1-k)*60,bw=360,bh=500;c.globalAlpha=k;
 if(cov&&(cov.naturalWidth||cov.width)){c.save();c.shadowColor='rgba(70,45,20,.25)';c.shadowBlur=30;c.shadowOffsetX=12;c.shadowOffsetY=18;c.fillStyle='#fff';c.fillRect(bx,by,bw,bh);c.restore();cover(c,cov,bx,by,bw,bh,1);
  c.lineWidth=5;c.strokeRect(bx,by,bw,bh)}
 else{c.fillStyle=BAR;c.fillRect(bx,by,bw,bh);c.lineWidth=7;
  wline(c,[bx,by],[bx+bw,by],1);wline(c,[bx+bw,by],[bx+bw,by+bh],2);wline(c,[bx+bw,by+bh],[bx,by+bh],3);wline(c,[bx,by+bh],[bx,by],4);
  c.lineWidth=5;wline(c,[bx+28,by],[bx+28,by+bh],5);wline(c,[bx+bw,by+12],[bx+bw+22,by+30],6);wline(c,[bx+bw+22,by+30],[bx+bw+22,by+bh+18],7);wline(c,[bx+bw+22,by+bh+18],[bx+12,by+bh+18],8);wline(c,[bx+12,by+bh+18],[bx,by+bh],9);
  const sx=bx+bw/2+14,sy=by+320;c.lineWidth=6;c.beginPath();for(let i=0;i<5;i++){const a1=-Math.PI/2+i*2*Math.PI/5,a2=a1+Math.PI/5;c.lineTo(sx+Math.cos(a1)*46,sy+Math.sin(a1)*46);c.lineTo(sx+Math.cos(a2)*19,sy+Math.sin(a2)*19)}c.closePath();c.stroke();
  c.fillStyle=INK;c.font=`700 62px ${KO}`;const tl=wrap(c,F.ctitle||F.btitle,300).slice(0,2);tl.forEach((l,i)=>c.fillText(l,bx+bw/2+14,by+120+i*70));
  if(has(F.csub)){c.font=`500 34px ${EN}`;c.fillText(F.csub,bx+bw/2+14,by+120+(tl.length-1)*70+50)}}
 c.globalAlpha=A(.9,1.4);c.fillStyle=INK;c.font=`700 96px ${KO}`;c.fillText(`『${F.btitle}』`,W/2,930);
 c.globalAlpha=A(1.1,1.6);c.font=`700 44px ${KO}`;c.fillStyle='#4A4440';if(has(F.meta1))c.fillText(F.meta1,W/2,1005);if(has(F.meta2))c.fillText(F.meta2,W/2,1062);
 c.fillStyle=INK;c.fillRect(W/2-90,1110,180,2);
 const pts=String(F.pts||'').split('\n').map(s=>s.trim()).filter(Boolean).slice(0,3);
 c.font=`700 50px ${KO}`;c.textAlign='left';
 pts.forEach((p,i)=>{c.globalAlpha=A(1.4+i*.3,1.9+i*.3);const y=1200+i*84;let s=p;while(c.measureText(s).width>900&&s.length>2)s=s.slice(0,-2)+'…';const w=c.measureText(s).width,x0=W/2-w/2+15;
  c.beginPath();c.arc(x0-30,y-16,8,0,7);c.fill();c.fillText(s,x0,y)});
 c.textAlign='center';
 if(has(F.link)){const yb=1520;c.globalAlpha=A(2.4,3);c.fillStyle=BAR;rr(c,80,yb,920,96,48);c.fill();
  c.strokeStyle=INK;c.lineWidth=5;linkIcon(c,162,yb+48);c.fillStyle=INK;c.textAlign='left';c.font=`700 46px ${KO}`;let s=F.link;while(c.measureText(s).width>760&&s.length>2)s=s.slice(0,-2)+'…';c.fillText(s,214,yb+63);c.textAlign='center'}
 if(has(F.sign)){c.globalAlpha=A(2.8,3.3);c.fillStyle='#6A625C';c.font=`500 40px ${EN},${KO}`;c.fillText(F.sign,W/2,1720)}
 c.globalAlpha=1;
}

const T={id:'hand',owner:1,name:{ko:'손글씨 명언 ★',en:'Handwritten ★'},photos:2,
 get dur(){return P1+(has(F().btitle)?P2:0)},
 fields:[
  {k:'quote',lab:{ko:'① 한글 문장 (마지막 줄에 형광펜)',en:'① Main line (last line highlighted)'},def:{ko:'중요한 일이라면\n성공 가능성이 낮아도\n도전한다',en:'If it matters,\ntry it even when\nthe odds are low'},max:40,area:1},
  {k:'en',lab:{ko:'① 영어 원문 (비우면 생략)',en:'① Original line (optional)'},def:{ko:'When something is important enough,\nyou do it even if the odds are not in your favor.',en:'When something is important enough,\nyou do it even if the odds are not in your favor.'},max:100,area:1},
  {k:'zh',lab:{ko:'① 중국어 (비우면 생략)',en:'① Chinese (optional)'},def:{ko:'如果一件事足够重要，\n即使成功的机会不大，也要去尝试。',en:'如果一件事足够重要，\n即使成功的机会不大，也要去尝试。'},max:40,area:1},
  {k:'who',lab:{ko:'① 말한 사람',en:'① Who said it'},def:{ko:'Elon Musk',en:'Elon Musk'},max:20},
  {k:'barLab',lab:{ko:'① 아래 바 제목 (음악이 들어가면 헤드폰 아이콘)',en:'① Bar label'},def:{ko:'추천 음악',en:'Now playing'},max:8},
  {k:'bar',lab:{ko:'① 아래 바 내용 (비우면 바 없음)',en:'① Bar text (optional)'},def:{ko:'Starman - David Bowie',en:'Starman - David Bowie'},max:30},
  {k:'p2lab',lab:{ko:'② 책 페이지 머리말',en:'② Page 2 label'},def:{ko:'함께 읽을 책',en:'Read along'},max:12},
  {k:'btitle',lab:{ko:'② 책 제목 (비우면 2페이지 없음)',en:'② Book title (empty = no page 2)'},def:{ko:'일론 머스크',en:'Elon Musk'},max:16},
  {k:'ctitle',lab:{ko:'② 그림 표지 글씨 (비우면 책 제목)',en:'② Cover text'},def:{ko:'',en:''},max:12},
  {k:'csub',lab:{ko:'② 그림 표지 아래 글씨',en:'② Cover subtitle'},def:{ko:'Walter Isaacson',en:'Walter Isaacson'},max:20},
  {k:'meta1',lab:{ko:'② 지은이 줄',en:'② Author line'},def:{ko:'월터 아이작슨 지음 · 안진환 옮김',en:'by Walter Isaacson'},max:24},
  {k:'meta2',lab:{ko:'② 출판사 줄',en:'② Publisher line'},def:{ko:'21세기북스 · 2023',en:'Simon & Schuster · 2023'},max:20},
  {k:'pts',lab:{ko:'② 소개 세 줄 (줄마다 하나)',en:'② Three points (one per line)'},def:{ko:'머스크가 직접 인정한 단 하나의 공식 전기\n『스티브 잡스』를 쓴 작가가 곁에서 취재\n“1%의 가능성”에 모든 걸 건 사람의 기록',en:'The only biography Musk endorsed\nBy the author of Steve Jobs\nA life bet on 1% odds'},max:90,area:1},
  {k:'link',lab:{ko:'② 링크 안내 바',en:'② Link bar'},def:{ko:'책 정보 · 구매 링크는 프로필 링크에서',en:'Book link in bio'},max:22},
  {k:'sign',lab:{ko:'② 서명',en:'② Signature'},def:{ko:'— WiseLine —',en:'— WiseLine —'},max:20}],
 draw(c,t,P0,F0){
  const two=has(F0.btitle);
  if(!two||t<P1){page1(c,t,P0[0],F0);const f=two?prog(t,8.5,9):prog(t,8.5,9);c.fillStyle=`rgba(251,250,247,${f})`;c.fillRect(0,0,W,H);return}
  const u=t-P1;page2(c,u,photos[1],F0);
  if(u<.5){c.fillStyle=`rgba(251,250,247,${1-ease(u/.5)})`;c.fillRect(0,0,W,H)}
 }};

const dm=new Image();dm.decoding='async';dm.onload=()=>{dm._ok=1;try{drawTpls()}catch(e){}};dm.src='owner/hand.jpg';
DEMO.hand=[dm];
TPL.push(T);
if(window._wantTpl===TPL.length-1)tplI=TPL.length-1;
const redraw=()=>{try{drawTpls();drawPhotos();drawFields()}catch(e){}};
redraw();
Promise.race([Promise.all(['700 60px "Gaegu"','500 60px "Caveat"','600 60px "Caveat"','400 60px "Ma Shan Zheng"'].map(f=>document.fonts.load(f,'가나다Aa如果'))),new Promise(r=>setTimeout(r,8000))]).then(redraw);
})();
