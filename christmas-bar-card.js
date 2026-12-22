/* Christmas Bar floating reservation card: shows Dec 22 until Wed Dec 23, 2026 8:00 PM ET, dismissible per session. */
(function(){
  var KEY='xmasBarCardDismissed_20261222';
  var START=Date.parse('2026-12-22T00:00:00-05:00');
  var WED=Date.parse('2026-12-23T00:00:00-05:00');
  var END=Date.parse('2026-12-23T20:00:00-05:00');
  var TICKETS='https://buytickets.at/passengerrailchristmasbar/2511895';
  var self=document.currentScript;
  var BASE=self&&self.src?self.src.replace(/[^\/]*$/,''):'';
  function now(){return Date.now();}
  function dismissed(){try{return sessionStorage.getItem(KEY)==='1';}catch(e){return false;}}
  var card=null,timer=null;
  function remove(){if(timer){clearTimeout(timer);timer=null;}if(card&&card.parentNode){card.parentNode.removeChild(card);}card=null;}
  function build(text){
    card=document.createElement('aside');
    card.className='xbcard';card.id='xbcard';
    card.setAttribute('role','complementary');
    card.setAttribute('aria-labelledby','xbcard-h');
    card.innerHTML='<div class="xb-top" aria-hidden="true"></div>'+
      '<button type="button" class="xb-x" aria-label="Close Christmas Bar notice">&times;</button>'+
      '<div class="xb-in">'+
      '<span class="xb-kicker">Passenger &amp; Rail Christmas Bar</span>'+
      '<p class="xb-h" id="xbcard-h">Christmas Bar Reservations Open</p>'+
      '<p class="xb-d"></p>'+
      '<a class="xb-cta" target="_blank" rel="noopener noreferrer">Reserve Christmas Bar</a></div>';
    card.querySelector('.xb-d').textContent=text;
    card.querySelector('.xb-cta').href=TICKETS;
    card.querySelector('.xb-x').addEventListener('click',function(){try{sessionStorage.setItem(KEY,'1');}catch(e){}remove();});
    document.body.appendChild(card);
    requestAnimationFrame(function(){requestAnimationFrame(function(){if(card)card.classList.add('in');});});
  }
  function update(){
    var t=now();
    if(t<START||t>=END||dismissed()){remove();return;}
    var text=(t>=WED)?'Tonight (Wed 12/23), 4\u20138 PM (last reservation at 8 PM).':'Tonight (Tue 12/22) & Tomorrow (Wed 12/23), 4\u20138 PM (last reservation at 8 PM).';
    if(!card)build(text);else card.querySelector('.xb-d').textContent=text;
    if(timer)clearTimeout(timer);
    var next=Math.min(END,t<WED?WED:END);
    if(next>t)timer=setTimeout(update,Math.min(next-t+1000,2147483000));
  }
  function start(){
    if(!document.querySelector('link[data-xbcard]')){var l=document.createElement('link');l.rel='stylesheet';l.href=BASE+'christmas-bar-card.css?v=20261222b';l.setAttribute('data-xbcard','');document.head.appendChild(l);}
    update();
    document.addEventListener('visibilitychange',function(){if(!document.hidden)update();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
