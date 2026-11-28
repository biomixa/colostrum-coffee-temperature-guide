(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var Z=[{max:45,n:'Cool to warm',c:'#9cc49a',t:'Below the temperatures tested for heat damage. Stir colostrum in freely.'},
 {max:55,n:'Warm: OK to stir in',c:'#f2d06b',t:'A reasonable place to add colostrum. Lab studies saw no IgG drop in liquid colostrum held at 60°C (140°F), and you are below that.'},
 {max:60,n:'Hot: wait a little',c:'#e59b4f',t:'Liquid colostrum kept its IgG at 60°C (140°F) in the lab, but a cup is not a lab. Give it a few more minutes.'},
 {max:63,n:'Too hot',c:'#d06a3a',t:'At 63°C (145°F) held for 2 hours, IgG fell by about a third in a dairy study. Let it cool first.'},
 {max:999,n:'Too hot',c:'#b23a2e',t:'Hotter than where IgG losses were already measured. Most fresh coffee and tea is here. Let it cool, or add colostrum to cold milk instead.'}];
var P=[['Fridge',4],['Cold brew',8],['Room',21],['Comfortably warm',50],['Latte milk, steamed',63],['Coffee, a few min in a mug',70],['Fresh coffee',85]];
var t=$('t'),U=function(){return document.querySelector('input[name=u]:checked').value};
var toU=function(c){return U()==='F'?c*9/5+32:c},toC=function(v){return U()==='F'?(v-32)*5/9:v};
var show=function(c){return Math.round(toU(c))+'°'+U()};
$('presets').innerHTML=P.map(function(p){return '<label class="bmx-seg"><input type="radio" name="pre" value="'+p[1]+'"><span>'+p[0]+'</span></label>'}).join('');
function zone(c){for(var i=0;i<Z.length;i++)if(c<=Z[i].max)return Z[i]}
function upd(){
  var c=Number(t.value),z=zone(c),other=U()==='F'?Math.round(c)+'°C':Math.round(c*9/5+32)+'°F';
  $('tv').textContent=show(c)+' ('+other+')';t.setAttribute('aria-valuetext',show(c));
  $('z-name').textContent=z.n;$('z-text').textContent=z.t;$('live').textContent=show(c)+': '+z.n;
}
t.addEventListener('input',upd);
$('presets').addEventListener('change',function(e){t.value=e.target.value;upd()});
// cooling
var cf=$('cool'),E=cf.elements,last=U();
function setDefaults(){E.t0.value=Math.round(toU(85));E.tt.value=Math.round(toU(55));E.ta.value=Math.round(toU(21))}
function conv(){var nu=U();if(nu===last)return;['t0','tt','ta','m1','m2'].forEach(function(k){var v=E[k].value;if(v!==''){var c=last==='F'?(Number(v)-32)*5/9:Number(v);E[k].value=Math.round(nu==='F'?c*9/5+32:c)}});
  last=nu;document.querySelectorAll('.u').forEach(function(i){i.textContent='°'+nu});upd();cool()}
document.querySelectorAll('input[name=u]').forEach(function(r){r.addEventListener('change',conv)});
function cool(){
  var t0=toC(Number(E.t0.value)),tt=toC(Number(E.tt.value)),ta=toC(Number(E.ta.value)),k=Number(E.k.value),src='';
  var m1=E.m1.value,m2=E.m2.value,mm=Number(E.mm.value);
  if(m1!==''&&m2!==''&&mm>0){var a=toC(Number(m1))-ta,b=toC(Number(m2))-ta;if(a>0&&b>0&&b<a){k=Math.log(a/b)/mm;src=' (using your measured cooling rate)'}}
  var o=$('c-out');
  if([t0,tt,ta].some(isNaN)||E.t0.value===''||E.tt.value===''){o.textContent='—';return}
  if(tt<=ta){o.textContent='Below room temperature';$('c-sub').textContent='A cup never cools below the room on its own. Use ice or cold milk.';return}
  if(t0<=tt){o.textContent='Ready now';$('c-sub').textContent='It is already at or below your target.';return}
  var min=Math.log((t0-ta)/(tt-ta))/k;
  o.textContent=min<90?'About '+Math.max(1,Math.round(min))+' min':'Over an hour and a half';
  $('c-sub').textContent='Rough estimate'+src+'. Cups, volume and milk change it; a thermometer is the real test.';
}
cf.addEventListener('input',cool);cf.addEventListener('change',cool);
setDefaults();upd();cool();
})();
