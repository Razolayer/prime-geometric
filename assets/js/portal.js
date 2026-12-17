"use strict";
const search = document.querySelector("#paperSearch");
const filter = document.querySelector("#availableFilter");
const cards = [...document.querySelectorAll(".paper-card")];
const normalize = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
function update() {
  const term = normalize(search.value.trim());
  const live = filter.getAttribute("aria-pressed") === "true";
  let count = 0;
  for (const card of cards) {
    card.hidden = !normalize(card.textContent).includes(term) || (live && card.dataset.live !== "true");
    if (!card.hidden) count++;
  }
  document.querySelector("#emptyResults").hidden = count !== 0;
}
search.addEventListener("input", update);
filter.addEventListener("click", () => {
  const active = filter.getAttribute("aria-pressed") !== "true";
  filter.setAttribute("aria-pressed", String(active));
  filter.classList.toggle("active", active);
  update();
});
const canvas = document.querySelector("#heroPlot");
function hero() {
  const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(3,window.devicePixelRatio||1);
  if(w<1||h<1)return;
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d);
  const ctx=canvas.getContext("2d");ctx.scale(d,d);
  const side=Math.min(w-64,h-48),m={l:(w-side)/2,r:(w-side)/2,t:16,b:h-16-side},pw=side,ph=side;
  const maxX=18,maxY=18, X=x=>m.l+x/maxX*pw,Y=y=>h-m.b-y/maxY*ph;
  ctx.font="11px Consolas, monospace";ctx.lineWidth=1;
  for(let i=0;i<=18;i++){ctx.strokeStyle=i%3===0?"#304b57":"#20343e";ctx.beginPath();ctx.moveTo(X(i),Y(0));ctx.lineTo(X(i),Y(18));ctx.stroke();ctx.beginPath();ctx.moveTo(X(0),Y(i));ctx.lineTo(X(18),Y(i));ctx.stroke();if(i%3===0){ctx.fillStyle="#91a5b9";ctx.textAlign="center";ctx.fillText(String(i),X(i),Y(0)+16);ctx.textAlign="right";ctx.fillText(String(i),X(0)-7,Y(i)+4);}}
  ctx.strokeStyle="#61778b";ctx.beginPath();ctx.moveTo(X(0),Y(18));ctx.lineTo(X(0),Y(0));ctx.lineTo(X(18),Y(0));ctx.stroke();
  ctx.fillStyle="#b6c7d6";ctx.textAlign="right";ctx.fillText("b",X(18),Y(0)+27);ctx.textAlign="left";ctx.fillText("c",X(0)-18,Y(18)+4);
  ctx.save();ctx.beginPath();ctx.rect(X(0),Y(18),pw,ph);ctx.clip();
  ctx.strokeStyle="#56dcca";ctx.lineWidth=2.5;ctx.beginPath();for(let i=0;i<=350;i++){const b=91/18+(18-91/18)*i/350,c=91/b;if(i===0)ctx.moveTo(X(b),Y(c));else ctx.lineTo(X(b),Y(c));}ctx.stroke();
  ctx.setLineDash([5,5]);ctx.strokeStyle="#74869d88";ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(X(0),Y(0));ctx.lineTo(X(18),Y(18));ctx.stroke();ctx.setLineDash([]);
  for(const [b,c] of [[7,13],[13,7]]){ctx.strokeStyle="#f1bc7688";ctx.setLineDash([4,5]);ctx.beginPath();ctx.moveTo(X(0),Y(c));ctx.lineTo(X(b),Y(c));ctx.lineTo(X(b),Y(0));ctx.stroke();ctx.setLineDash([]);ctx.fillStyle="#f1bc76";ctx.beginPath();ctx.arc(X(b),Y(c),5,0,2*Math.PI);ctx.fill();ctx.font="bold 11px Consolas, monospace";ctx.fillText("("+b+", "+c+")",X(b)+8,Y(c)-10);}
  ctx.restore();
}
new ResizeObserver(hero).observe(canvas);
hero();
