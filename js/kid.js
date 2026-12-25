(function(){
var ac;
function muted(){try{return localStorage.getItem('eqMute')==='1'}catch(e){}try{return parent.eqMuted===true}catch(e){return false}}
function tone(f,t,d,type,v,to){
  if(muted())return;
  try{
    ac=ac||new (window.AudioContext||window.webkitAudioContext)();
    if(ac.state==='suspended')ac.resume();
    var o=ac.createOscillator(),g=ac.createGain(),s=ac.currentTime+t;
    o.type=type||'sine';o.frequency.setValueAtTime(f,s);
    if(to)o.frequency.exponentialRampToValueAtTime(to,s+d);
    g.gain.setValueAtTime(v||.2,s);g.gain.exponentialRampToValueAtTime(.001,s+d);
    o.connect(g);g.connect(ac.destination);o.start(s);o.stop(s+d);
  }catch(e){}
}
var S={
  button:function(){tone(420,0,.14,'triangle',.3,840)},
  pick:function(){tone(880,0,.08,'sine',.2);tone(1320,.06,.1,'sine',.15)},
  select:function(){tone(660,0,.09,'square',.07);tone(990,.08,.12,'square',.07)},
  key:function(){tone(1200,0,.035,'sine',.08)},
  again:function(){tone(700,0,.2,'triangle',.2,250)},
  check:function(){[523,659,784].forEach(function(f,i){tone(f,i*.1,.18,'triangle',.22)})},
  win:function(){[523,659,784,1047,784,1047].forEach(function(f,i){tone(f,i*.11,.22,'triangle',.25)})},
  retry:function(){tone(392,0,.18,'triangle',.22);tone(330,.18,.3,'triangle',.22)}
};
function stars(){
  for(var i=0;i<22;i++){(function(i){
    var e=document.createElement('span');e.className='kstar';e.textContent=['⭐','🎉','🌟','🎈'][i%4];
    e.style.left=Math.random()*90+'%';e.style.top=(Math.random()*80-20)+'px';e.style.animationDelay=Math.random()*.5+'s';
    document.body.appendChild(e);setTimeout(function(){e.remove()},2300);
  })(i)}
}
document.addEventListener('click',function(ev){
  var el=ev.target.closest&&ev.target.closest('button,input[type=button],input[type=submit],[onclick]');
  if(!el||el===document.body)return;
  var txt=(el.textContent||el.value||'').trim();
  el.classList.remove('kpop');void el.offsetWidth;el.classList.add('kpop');
  if(/හරි\s*වැරදි/.test(txt)){
    /* the page's own check() has already run: read its score, if it shows one */
    setTimeout(function(){
      var m=document.getElementById('marks'),n=m&&(m.textContent.match(/(\d+(\.\d+)?)\s*%/)||[])[1];
      if(n===undefined)S.check();
      else if(+n>=99){S.win();stars()}
      else S.retry();
    },30);
  }
  else if(/නැවත|මකන්න/.test(txt))S.again();
  else if(el.tagName==='BUTTON'||el.tagName==='INPUT')S.button();
  else S.pick();
},false);
document.addEventListener('change',function(e){if(e.target.tagName==='SELECT')S.select()},true);
document.addEventListener('input',function(e){if(e.target.tagName==='INPUT')S.key()},true);
})();
