// node merge-desk.js <living.html> <out.html> <frag1.html> [frag2...]
// Chèn/thay khối <!-- @desk ID --> … <!-- /@desk ID --> vào cuối section của màn ID (trước </section>).
const fs=require('fs');
const [src,out,...frags]=process.argv.slice(2);
let h=fs.readFileSync(src,'utf8');
const rep=[];
for(const fr of frags){
  const t=fs.readFileSync(fr,'utf8');let p=0;
  while(true){
    const i=t.indexOf('<!-- @desk ',p); if(i<0)break;
    const id=t.substr(i+11,3); const end='<!-- /@desk '+id+' -->'; const j=t.indexOf(end,i);
    if(j<0){rep.push(id+' THIẾU MỐC ĐÓNG');break;}
    const block=t.slice(i,j+end.length); p=j+1;
    const sc='<!-- /@screen '+id+' -->'; const k=h.indexOf(sc);
    if(k<0){rep.push(id+' KHÔNG THẤY MÀN');continue;}
    const so=h.lastIndexOf('<!-- @screen '+id+' -->',k);
    let seg=h.slice(so,k);
    const a=seg.indexOf('<!-- @desk '+id+' -->');
    if(a>=0){const b=seg.indexOf('<!-- /@desk '+id+' -->')+('<!-- /@desk '+id+' -->').length;seg=seg.slice(0,a)+block+seg.slice(b);}
    else{const e=seg.lastIndexOf('</section>');seg=seg.slice(0,e)+block+'\n'+seg.slice(e);}
    if(seg.indexOf('Điện thoại + Máy tính')<0){const tag='<span class="scr-ref">· Điện thoại + Máy tính</span>'; if(seg.indexOf('<p class="scr-note">')>=0) seg=seg.replace('<p class="scr-note">',tag+'<p class="scr-note">'); else seg=seg.replace('</header>',tag+'</header>');}
    h=h.slice(0,so)+seg+h.slice(k); rep.push(id+' OK');
  }
}
fs.writeFileSync(out,h); console.log(rep.join('\n'));
