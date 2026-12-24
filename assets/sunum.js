"use strict";
(() => {
 const player=document.querySelector("[data-presentation]");
 if(!player) return;
 const slides=[
 "Tutum, Yatırım ve Türk Malları Haftası",
 "Yerli Malı Kavramının Evrimi",
 "TÜBİTAK Bilge: Türkçe Düşünen Yapay Zekâ",
 "Pardus: Özgür ve Güvenli Dijital Kalkanımız",
 "Togg: Mobilite Deneyimini Yeniden Tanımlamak",
 "Millî Trenler: Demirağların Yeni Çağı",
 "Altay",
 "Fırtına 2",
 "MİLGEM",
 "TCG Anadolu",
 "İnsansız Hava Araçları",
 "Bayraktar Kızılelma",
 "Bağımsızlık Ağımız",
 "Köklerimizi Korumak: Coğrafi İşaretler",
 "Yeni Yüzyılın Türk Malları"
 ];
 const dlg=document.getElementById("sunum-buyuk");
 const views=[player,dlg];
 let index=0;
 function show(n){
  index=Math.min(slides.length-1,Math.max(0,n));
  for(const el of views){
   const img=el.querySelector("[data-slide-img]");
   img.src="assets/sunum/slide-"+String(index+1).padStart(2,"0")+".webp";
   img.alt=slides[index]+" — sunum slaytı "+(index+1);
   el.querySelector("[data-slide-label]").textContent=slides[index];
   el.querySelector("[data-slide-count]").textContent=(index+1)+" / "+slides.length;
   el.querySelector("[data-prev]").disabled=index===0;
   el.querySelector("[data-next]").disabled=index===slides.length-1;
   el.querySelector("[data-jump]").value=String(index);
  }
 }
 for(const el of views){
  el.querySelector("[data-prev]").addEventListener("click",()=>show(index-1));
  el.querySelector("[data-next]").addEventListener("click",()=>show(index+1));
  const select=el.querySelector("[data-jump]");
  slides.forEach((title,i)=>{const option=document.createElement("option");option.value=String(i);option.textContent=(i+1)+". slayt";select.append(option);});
  select.addEventListener("change",()=>show(Number(select.value)));
  el.addEventListener("keydown",event=>{
   if(event.target.matches("select,input"))return;
   if(event.key==="ArrowLeft"){event.preventDefault();show(index-1);}
   if(event.key==="ArrowRight"){event.preventDefault();show(index+1);}
  });
 }
 player.querySelector("[data-expand]").addEventListener("click",()=>{
  if(typeof dlg.showModal==="function") dlg.showModal();
  else window.open(player.querySelector("[data-slide-img]").src,"_blank","noopener");
 });
 dlg.querySelector("[data-close]").addEventListener("click",()=>dlg.close());
 dlg.addEventListener("click",event=>{if(event.target===dlg)dlg.close();});
 show(0);
 for(const controls of document.querySelectorAll("[data-slide-controls]"))controls.hidden=false;
})();
