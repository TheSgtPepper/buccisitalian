/* Holiday floating card (Dec 23-25, 2026), dismissible per session.
   Until Wed Dec 23, 2026 8:00 PM ET: Gift Cards + Christmas Bar Tonight.
   Wed Dec 23, 8:00 PM ET -> Fri Dec 25, 2026 11:59 PM ET: Gift Cards only.
   After Fri Dec 25, 2026 11:59 PM ET: hidden. */
(function(){
  var KEY='buccisHolidayCardDismissed_20261223';
  var XB_END=Date.parse('2026-12-23T20:00:00-05:00');
  var END=Date.parse('2026-12-26T00:00:00-05:00');
  var GIFTS='https://order.toasttab.com/egiftcards/buccis-italian-scratch-kitchen-320-west-center-street';
  var TICKETS='https://buytickets.at/passengerrailchristmasbar/2511895';
  var self=document.currentScript;
  var BASE=self&&self.src?self.src.replace(/[^\/]*$/,''):'';
  function now(){return Date.now();}
  function dismissed(){try{return sessionStorage.getItem(KEY)==='1';}catch(e){return false;}}
  var card=null,timer=null,mode=null;
  function remove(){if(timer){clearTimeout(timer);timer=null;}if(card&&card.parentNode){card.parentNode.removeChild(card);}card=null;mode=null;}
  function build(both){
    card=document.createElement('aside');
    card.className='xbcard'+(both?' xb-both':' xb-gconly');card.id='xbcard';
    card.setAttribute('role','complementary');
    card.setAttribute('aria-label',both?'Gift cards and Christmas Bar':'Gift cards');
    var gc='<div class="xb-sec xb-gc">'+
      '<span class="xb-kicker">Bucci\u2019s Italian Scratch Kitchen</span>'+
      '<p class="xb-h" id="xbcard-h">Last-Minute Gift Cards</p>'+
      '<p class="xb-d">Instant e-gift cards online <span class="xb-sub">(physical cards at the restaurant)</span></p>'+
      '<a class="xb-cta" target="_blank" rel="noopener noreferrer" href="'+GIFTS+'" aria-label="Buy Gift Cards (opens in a new tab)">Buy Gift Cards</a></div>';
    var xb=both?'<div class="xb-sec xb-cb">'+
      '<span class="xb-kicker">Passenger &amp; Rail Christmas Bar</span>'+
      '<p class="xb-h" id="xbcard-h2">Christmas Bar Tonight</p>'+
      '<p class="xb-d">Wed 12/23, 4\u20138 PM <span class="xb-sub">(last reservation at 8 PM)</span></p>'+
      '<a class="xb-cta xb-cta2" target="_blank" rel="noopener noreferrer" href="'+TICKETS+'" aria-label="Reserve Christmas Bar (opens in a new tab)">Reserve Christmas Bar</a></div>':'';
    card.innerHTML='<div class="xb-top" aria-hidden="true"></div>'+
      '<button type="button" class="xb-x" aria-label="Close '+(both?'gift card and Christmas Bar':'gift card')+' notice">&times;</button>'+
      '<div class="xb-in">'+gc+xb+'</div>';
    card.querySelector('.xb-x').addEventListener('click',function(){try{sessionStorage.setItem(KEY,'1');}catch(e){}remove();});
    document.body.appendChild(card);
    requestAnimationFrame(function(){requestAnimationFrame(function(){if(card)card.classList.add('in');});});
    mode=both?'both':'gc';
  }
  function update(){
    var t=now();
    if(t>=END||dismissed()){remove();return;}
    var both=t<XB_END, want=both?'both':'gc';
    if(card&&mode!==want)remove();
    if(!card)build(both);
    if(timer)clearTimeout(timer);
    var next=both?XB_END:END;
    if(next>t)timer=setTimeout(update,Math.min(next-t+1000,2147483000));
  }
  function start(){
    if(!document.querySelector('link[data-xbcard]')){var l=document.createElement('link');l.rel='stylesheet';l.href=BASE+'christmas-bar-card.css?v=20261223';l.setAttribute('data-xbcard','');document.head.appendChild(l);}
    update();
    document.addEventListener('visibilitychange',function(){if(!document.hidden)update();});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start);else start();
})();
