/* IndiGo-consistent mockup library. Light UI, navy type, gold for the Stretch product. */
(function(){
const NV='#0A1A6B', IN='#2B3DD6', GD='#C9A227', GDL='#F7EFD9', BGL='#F2F4FA', LN='#DCE2F0',
      TX='#0A0E1C', MU='#6B7490', WH='#FFFFFF', RD='#C8324F', GR='#0F8F6B';
const e=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const r=(x,y,w,h,f,rx,st)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx||0}" fill="${f}"${st?` stroke="${st}" stroke-width="1"`:''}/>`;
const t=(x,y,s,sz,f,b,a)=>`<text x="${x}" y="${y}" font-size="${sz}" fill="${f}"${b?' font-weight="bold"':''}${a?` text-anchor="${a}"`:''}>${e(s)}</text>`;
const ln=(x1,y1,x2,y2,c)=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c||LN}" stroke-width="1"/>`;
const pill=(x,y,w,h,f,s,sz,c)=>r(x,y,w,h,f,h/2)+t(x+w/2,y+h/2+sz*0.35,s,sz,c,true,'middle');

function ph(inner,label){
  return `<svg viewBox="0 0 300 600" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" role="img" aria-label="${e(label||'mockup')}">
  ${r(0,0,300,600,'#E8ECF6',26)}${r(6,6,288,588,WH,22)}
  ${r(6,6,288,34,WH,22)}${t(20,27,'9:41',11,TX,true)}${t(280,27,'5G',10,MU,false,'end')}
  ${inner}</svg>`;
}
function br(title,inner,label){
  return `<svg viewBox="0 0 520 330" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif" role="img" aria-label="${e(label||'mockup')}">
  ${r(0,0,520,330,'#E8ECF6',14)}${r(8,8,504,314,WH,10)}
  ${r(8,8,504,30,BGL,10)}<circle cx="26" cy="23" r="4" fill="#D9DEEC"/><circle cx="40" cy="23" r="4" fill="#D9DEEC"/><circle cx="54" cy="23" r="4" fill="#D9DEEC"/>
  ${r(74,15,250,16,WH,8,LN)}${t(84,26,title,9,MU)}
  ${inner}</svg>`;
}
const logo=(x,y)=>t(x,y,'IndiGo',13,NV,true);
const nav=y=>r(8,y,504,1,LN);

const A={};
A['trip-card']=()=>ph(`${logo(20,64)}${t(20,96,'My trips',17,TX,true)}
 ${r(20,112,260,120,WH,12,LN)}${t(34,136,'DEL  ·····  BOM',13,TX,true)}${t(34,156,'6E 6022 · Fri 09 Oct · 1 pax',10,MU)}
 ${ln(34,170,266,170)}${t(34,190,'Economy · Seat 24C',10,MU)}
 ${r(34,200,232,22,GDL,11)}${t(44,215,'Upgrade to Stretch from ₹3,000',10,GD,true)}
 ${r(20,244,260,120,WH,12,LN)}${t(34,268,'BOM  ·····  DEL',13,TX,true)}${t(34,288,'6E 6109 · Mon 12 Oct · 1 pax',10,MU)}
 ${ln(34,302,266,302)}${t(34,322,'Economy · Seat 18A',10,MU)}${t(34,348,'Upgrade not available on this flight',10,MU)}
 ${pill(20,392,260,34,NV,'View upgrade price',12,WH)}
 ${t(20,452,'Proposed',9,GD,true)}${t(20,468,'A priced upgrade strip on every',10,MU)}${t(20,482,'eligible trip card.',10,MU)}`,'trip card with upgrade strip');

A['home-tile']=()=>ph(`${logo(20,64)}${t(20,96,'Good morning, Ankit',16,TX,true)}
 ${r(20,112,260,84,NV,12)}${t(34,138,'Your flight to Mumbai',12,WH,true)}${t(34,158,'Fri 09 Oct · 14:00 · DEL T1',10,'#C3CBEA')}
 ${r(34,168,110,20,GD,10)}${t(89,182,'Upgrade ₹3,000',9,NV,true,'middle')}
 ${t(20,226,'For this trip',12,MU,true)}
 ${r(20,238,124,92,WH,12,LN)}${t(34,264,'Stretch',12,GD,true)}${t(34,282,'Extra space,',9,MU)}${t(34,294,'meal, 30 kg',9,MU)}${t(34,316,'from ₹3,000',10,TX,true)}
 ${r(156,238,124,92,WH,12,LN)}${t(170,264,'Seat',12,IN,true)}${t(170,282,'Pick your',9,MU)}${t(170,294,'row',9,MU)}${t(170,316,'from ₹400',10,TX,true)}
 ${t(20,370,'Proposed',9,GD,true)}${t(20,386,'An eligible-trip tile on the home',10,MU)}${t(20,400,'screen, before any navigation.',10,MU)}`,'home screen tile');

A['checkin-nudge']=()=>br('goindigo.in/web-check-in',`${logo(24,60)}${t(24,86,'Select passengers for web check-in',13,TX,true)}
 ${r(24,98,472,46,BGL,8,LN)}${t(38,126,'MR Test Test · DEL → BOM · 6E 6022',11,TX)}
 ${r(24,154,472,70,GDL,8,'#E8DCB4')}${t(38,178,'Upgrade to Stretch before you check in',12,GD,true)}
 ${t(38,198,'₹3,000 more than you paid · extra space, meal, 30 kg, priority',10,TX)}
 ${pill(366,164,116,28,NV,'See my price',10,WH)}${t(38,214,'Upgrading after check-in means undoing it first.',9,MU)}
 ${pill(24,236,472,30,IN,'Check - in',12,WH)}
 ${t(24,292,'Proposed — the upgrade module sits above the hotel slot, not below it.',9,MU)}`,'check-in page with upgrade module');

A['email-banner']=()=>br('Booking confirmed — 6E 6022',`${r(24,52,472,54,NV,8)}${t(40,78,'Booking confirmed',14,WH,true)}${t(40,96,'PNR G7QFNF · DEL → BOM · Fri 09 Oct',10,'#C3CBEA')}
 ${t(24,130,'Hi Ankit, your Economy seat is confirmed.',11,TX)}
 ${r(24,146,472,78,GDL,8,'#E8DCB4')}${t(40,172,'Make it Stretch for ₹3,000 more',13,GD,true)}
 ${t(40,192,'Extra legroom, a meal, 30 kg baggage and priority boarding.',10,TX)}
 ${pill(40,200,138,26,NV,'Upgrade in one tap',9,WH)}${t(190,217,'Price held until check-in opens.',9,MU)}
 ${t(24,252,'Manage booking   ·   Add baggage   ·   Web check-in',10,IN)}
 ${t(24,292,'Proposed — a priced banner and a deep link that skips PNR re-entry.',9,MU)}`,'confirmation email banner');

A['whatsapp-card']=()=>ph(`${r(6,40,288,34,'#075E54')}${t(20,62,'IndiGo 6E',12,WH,true)}${t(280,62,'online',9,'#B9E0D8',false,'end')}
 ${r(6,74,288,460,'#ECE5DD')}
 ${r(20,92,232,96,WH,10)}${t(34,116,'Your DEL → BOM flight',11,TX,true)}${t(34,134,'Fri 09 Oct, 14:00',10,MU)}
 ${ln(34,146,238,146)}${t(34,166,'Stretch seats are open on this flight.',10,TX)}${t(34,180,'₹3,000 more than you paid.',10,GD,true)}
 ${r(20,194,232,30,'#F7F9FC',8,LN)}${t(136,214,'See my upgrade price',11,IN,true,'middle')}
 ${r(20,230,232,30,'#F7F9FC',8,LN)}${t(136,250,'Not this time',11,MU,false,'middle')}
 ${t(34,284,'Check-in opens tomorrow. Upgrading',9,MU)}${t(34,297,'after that means undoing check-in.',9,MU)}
 ${t(20,360,'Proposed',9,GD,true)}${t(20,376,'Eligibility-aware WhatsApp ask,',10,MU)}${t(20,390,'sent before check-in opens.',10,MU)}`,'WhatsApp upgrade card');

A['push']=()=>ph(`${r(6,40,288,200,'#101A3A')}${t(150,120,'Fri 27 Nov',13,'#9AA6CC',false,'middle')}${t(150,160,'14:07',38,WH,true,'middle')}
 ${r(20,256,260,92,WH,14)}${t(36,282,'IndiGo',10,MU,true)}${t(264,282,'now',9,MU,false,'end')}
 ${t(36,306,'Stretch is open on tomorrow’s flight',11,TX,true)}${t(36,324,'₹3,000 more than you paid. Upgrade before',10,MU)}${t(36,338,'check-in opens tonight.',10,MU)}
 ${t(20,392,'Proposed',9,GD,true)}${t(20,408,'One push per trip, timed to the',10,MU)}${t(20,422,'departure, not the send date.',10,MU)}`,'push notification');

A['price-anchor']=()=>ph(`${logo(20,64)}${t(20,94,'Upgrade to Stretch',16,TX,true)}
 ${r(20,110,260,150,WH,12,LN)}
 ${t(34,134,'You paid for this flight',10,MU)}${t(266,134,'₹5,200',13,TX,true,'end')}
 ${t(34,158,'Seat 24C and meal, already bought',10,MU)}${t(266,158,'− ₹1,200',12,GR,true,'end')}
 ${ln(34,172,266,172)}
 ${t(34,196,'Upgrade to Stretch',11,TX,true)}${t(266,198,'+ ₹3,000',17,GD,true,'end')}
 ${t(34,222,'Extra legroom · meal · 30 kg · priority',9,MU)}
 ${r(34,232,232,16,GDL,8)}${t(42,244,'Full Stretch benefits until 24 hrs out',8,GD)}
 ${r(20,276,260,92,BGL,12,LN)}${t(34,300,'What changes',11,TX,true)}
 ${t(34,320,'Boarding pass reissued automatically',9,MU)}${t(34,336,'Original fare rules still apply',9,MU)}${t(34,352,'Same price on app, web and check-in',9,MU)}
 ${pill(20,392,260,36,NV,'Confirm upgrade  ·  ₹3,000',12,WH)}
 ${t(20,466,'Proposed',9,GD,true)}${t(20,482,'The fee anchored to what they',10,MU)}${t(20,496,'already paid, with add-ons credited.',10,MU)}`,'anchored price screen');

A['price-from']=()=>ph(`${logo(20,64)}${t(20,94,'DEL → BOM',16,TX,true)}${t(20,114,'Fri 09 Oct · 4 flights',10,MU)}
 ${[0,1,2].map((i)=>{const y=132+i*108;return r(20,y,260,96,WH,12,LN)+t(34,y+26,['06:00','14:00','21:45'][i]+'  →  '+['08:25','16:25','23:55'][i],12,TX,true)
 +t(34,y+44,'Non-stop · 2h 25m',9,MU)+t(266,y+26,['₹4,899','₹5,200','₹4,450'][i],12,TX,true,'end')
 +r(34,y+56,170,22,GDL,11)+t(44,y+71,'Stretch from '+['₹3,400','₹3,000','₹2,600'][i],9,GD,true)
 +t(266,y+71,i===2?'4 seats left':'',9,RD,true,'end')}).join('')}
 ${t(20,492,'Proposed',9,GD,true)}${t(20,508,'A from-price on every eligible',10,MU)}${t(20,522,'flight, before any PNR is entered.',10,MU)}`,'from-price on flight cards');

A['sticky-cta']=()=>ph(`${logo(20,64)}${t(20,94,'Upgrade to Stretch',16,TX,true)}
 ${r(20,110,260,56,WH,12,LN)}${t(34,134,'DEL → BOM · 09 Oct · 1 pax',11,TX,true)}${t(34,152,'PNR G7QFNF',9,MU)}
 ${t(20,192,'Your price',11,TX,true)}${t(266,194,'₹3,000',16,GD,true,'end')}
 ${t(20,214,'₹3,000 more than the ₹5,200 you paid',9,MU)}
 ${r(20,230,260,40,BGL,10,LN)}${t(34,255,'Seat 1D, aisle — change',10,IN)}
 ${r(20,282,260,96,WH,10,LN)}${t(34,304,'What is included',10,TX,true)}${t(34,324,'Extra legroom and charging outlet',9,MU)}${t(34,340,'Complimentary meal and beverage',9,MU)}${t(34,356,'30 kg baggage · priority boarding',9,MU)}
 ${r(20,390,260,28,WH,8,LN)}${t(34,409,'Terms and conditions',9,MU)}${t(266,409,'+',11,MU,true,'end')}
 ${r(6,520,288,74,WH,0)}${ln(6,520,294,520)}
 ${t(24,548,'Total payable',9,MU)}${t(24,570,'₹3,000',16,TX,true)}${pill(150,536,128,34,NV,'Confirm upgrade',11,WH)}
 ${t(20,500,'Proposed — sticky confirm bar',9,GD,true)}`,'sticky confirm bar');

A['soft-state']=()=>ph(`${logo(20,64)}${t(20,94,'Upgrade to Stretch',16,TX,true)}
 ${r(20,114,260,120,WH,12,IN)}<circle cx="44" cy="140" r="9" fill="${IN}"/><circle cx="44" cy="140" r="3.5" fill="${WH}"/>
 ${t(62,145,'Pay by card or UPI',12,TX,true)}${t(62,166,'₹3,000 · instant confirmation',10,MU)}
 ${r(62,178,120,20,GDL,10)}${t(72,192,'Recommended',9,GD,true)}
 ${t(62,220,'Visa ending 4417',10,MU)}
 ${r(20,250,260,92,BGL,12,LN)}<circle cx="44" cy="276" r="9" fill="none" stroke="#C3CBDE" stroke-width="1.5"/>
 ${t(62,281,'Pay with BluChips',12,MU,true)}${t(62,302,'You have 0 BluChips. Earn them on',9,MU)}${t(62,316,'this trip and use them next time.',9,MU)}
 ${r(62,324,96,18,WH,9,LN)}${t(110,337,'How it works',8,IN,false,'middle')}
 ${pill(20,372,260,36,NV,'Confirm upgrade  ·  ₹3,000',12,WH)}
 ${t(20,446,'Proposed',9,GD,true)}${t(20,462,'A zero balance is a state, not a',10,MU)}${t(20,476,'red error with a support address.',10,MU)}`,'non-blocking loyalty state');

A['reason-remedy']=()=>ph(`${logo(20,64)}${t(20,94,'Upgrade to Stretch',16,TX,true)}
 ${r(20,114,260,148,'#FFF8F9',12,'#F2D6DC')}
 ${t(34,142,'Not available on this flight',12,TX,true)}
 ${t(34,166,'This aircraft has no Stretch cabin, so',10,MU)}${t(34,182,'there is nothing to upgrade into.',10,MU)}
 ${ln(34,196,266,196)}
 ${t(34,218,'What you can do',10,TX,true)}
 ${t(34,238,'6E 6022 at 14:00 has Stretch seats',9,IN)}${t(34,254,'Change flight · fare difference applies',9,IN)}
 ${r(20,278,260,70,BGL,12,LN)}${t(34,302,'Still want more room?',10,TX,true)}${t(34,322,'Seat 1A with extra legroom · ₹900',9,MU)}
 ${pill(186,308,80,24,WH,'Add seat',9,IN)}
 ${t(20,392,'Proposed',9,GD,true)}${t(20,408,'Every refusal names a reason and',10,MU)}${t(20,422,'offers a next step.',10,MU)}`,'reason and remedy state');

A['seatmap-delta']=()=>ph(`${logo(20,64)}${t(20,94,'Choose your seat',16,TX,true)}
 ${r(20,110,260,62,GDL,10,'#E8DCB4')}${t(34,134,'Stretch rows 1–3 are open',11,GD,true)}${t(34,154,'₹3,000 covers the seat, a meal and 30 kg',9,TX)}
 ${(()=>{let o='';for(let rw=0;rw<3;rw++)for(let c=0;c<4;c++){const x=70+c*44+(c>1?18:0),y=190+rw*34;o+=r(x,y,34,26,rw<1?GD:'#F3E6C6',5);}return o;})()}
 ${t(150,174,'STRETCH',8,GD,true,'middle')}
 ${ln(20,296,280,296)}${t(150,314,'ECONOMY',8,MU,true,'middle')}
 ${(()=>{let o='';for(let rw=0;rw<4;rw++)for(let c=0;c<6;c++){const x=52+c*34+(c>2?14:0),y=326+rw*28;o+=r(x,y,26,20,(rw===1&&c===3)?IN:'#E7ECF7',4);}return o;})()}
 ${t(20,470,'You picked 24C · ₹400',10,MU)}${t(20,490,'Add ₹2,600 more for Stretch 1D',10,GD,true)}
 ${pill(20,506,260,32,NV,'Move me to Stretch',11,WH)}`,'seat map with Stretch delta');

A['boarding-pass']=()=>ph(`${logo(20,64)}${t(20,94,'Boarding pass reissued',15,TX,true)}
 ${r(20,112,260,236,WH,14,LN)}${r(20,112,260,52,NV,14)}${t(36,144,'STRETCH · 6E 6022',12,WH,true)}
 ${t(36,190,'DEL',22,TX,true)}${t(266,190,'BOM',22,TX,true,'end')}${t(150,186,'→',14,GD,false,'middle')}
 ${t(36,212,'14:00 · T1',9,MU)}${t(266,212,'16:25 · T2',9,MU,false,'end')}
 ${ln(36,228,264,228)}
 ${t(36,250,'SEAT',8,MU)}${t(36,268,'1D',15,TX,true)}${t(120,250,'GROUP',8,MU)}${t(120,268,'Priority',13,TX,true)}${t(220,250,'BAG',8,MU)}${t(220,268,'30 kg',13,TX,true)}
 ${r(36,286,228,46,GDL,8)}${t(48,306,'Your earlier pass is void. This one',9,GD)}${t(48,322,'replaced it automatically.',9,GD)}
 ${r(20,364,124,30,WH,8,LN)}${t(82,384,'Add to wallet',9,IN,false,'middle')}
 ${r(156,364,124,30,WH,8,LN)}${t(218,384,'Send to WhatsApp',9,IN,false,'middle')}
 ${t(20,440,'Proposed',9,GD,true)}${t(20,456,'No manual undo of check-in.',10,MU)}`,'reissued boarding pass');

A['multi-pax']=()=>ph(`${logo(20,64)}${t(20,94,'Who is upgrading?',16,TX,true)}
 ${[['Ankit Sharma','Seat available','ok'],['Priya Sharma','Seat available','ok'],['Rohan Sharma','No seat on this flight','no']].map((p,i)=>{
   const y=116+i*78; const ok=p[2]==='ok';
   return r(20,y,260,66,WH,12,LN)+r(34,y+18,30,30,ok?GDL:'#F6F7FA',15)+t(49,y+38,p[0][0],13,ok?GD:MU,true,'middle')
   +t(76,y+34,p[0],11,TX,true)+t(76,y+52,p[1],9,ok?GR:RD)
   +(ok?r(238,y+22,26,26,GD,13)+t(251,y+40,'✓',12,WH,true,'middle'):t(264,y+40,'—',12,MU,true,'end'));}).join('')}
 ${r(20,356,260,66,BGL,12,LN)}${t(34,380,'2 of 3 can move to Stretch',11,TX,true)}${t(34,400,'Upgrade both for ₹5,400, or none at all.',9,MU)}
 ${pill(20,438,260,34,NV,'Upgrade 2 passengers',11,WH)}
 ${t(20,500,'Proposed',9,GD,true)}${t(20,516,'Per-passenger availability stated',10,MU)}${t(20,530,'before payment, not after.',10,MU)}`,'per-passenger availability');

A['payment']=()=>ph(`${logo(20,64)}${t(20,94,'Payment',16,TX,true)}
 ${r(20,112,260,80,'#FFF8F9',12,'#F2D6DC')}${t(34,138,'That payment did not go through',11,TX,true)}${t(34,160,'Your bank declined it. Your Stretch seat',9,MU)}${t(34,176,'is held for 10 more minutes.',9,MU)}
 ${r(20,206,260,44,WH,10,LN)}${t(34,233,'UPI · ankit@okaxis',10,TX)}${t(266,233,'Retry',10,IN,true,'end')}
 ${r(20,258,260,44,WH,10,LN)}${t(34,285,'Card ending 4417',10,TX)}${t(266,285,'Use this',10,IN,true,'end')}
 ${r(20,310,260,44,WH,10,LN)}${t(34,337,'Pay in 3 · ₹1,000 a month',10,TX)}${t(266,337,'Choose',10,IN,true,'end')}
 ${pill(20,382,260,34,NV,'Try again · ₹3,000',11,WH)}
 ${t(20,446,'Proposed',9,GD,true)}${t(20,462,'Upgrade-specific failure handling,',10,MU)}${t(20,476,'with the seat held during retry.',10,MU)}`,'payment retry');

A['content-doc']=()=>br('goindigo.in/indigo-stretch/terms-and-conditions',`${logo(24,60)}${t(24,88,'IndiGoStretch — upgrading an existing booking',13,TX,true)}
 ${r(24,100,472,64,'#FFF8F9',6,'#F2D6DC')}${t(38,122,'Before',9,RD,true)}
 <text x="38" y="140" font-size="10" fill="${MU}" text-decoration="line-through">To upgrade, cancel the existing booking and create a new<tspan x="38" dy="15">one. Cancellation fee plus fare difference applies.</tspan></text>
 ${r(24,176,472,76,'#F1FAF6',6,'#C9E9DC')}${t(38,198,'After',9,GR,true)}
 ${t(38,218,'Upgrade an Economy booking to IndiGoStretch on the app or website up to 6 hours',10,TX)}
 ${t(38,234,'before departure. You pay an upgrade fee. No cancellation, no rebooking.',10,TX)}
 ${t(24,276,'Also corrected: Fees & Charges, travel information, and the BluChip earn-and-burn answer.',9,MU)}
 ${t(24,292,'Proposed — one governed answer, identical on every page.',9,MU)}`,'terms and conditions rewrite');

A['dashboard']=()=>br('U2S funnel — live',`${t(24,60,'Upgrade funnel',13,TX,true)}${t(496,60,'Last 28 days',9,MU,false,'end')}
 ${[['Eligible PNRs','100',100,IN],['Nudge opened','38',38,IN],['Price viewed','21',21,IN],['Confirm tapped','15',15,GD],['Paid','12.6',12.6,GD],['Re-checked in','11.4',11.4,GR]].map((s,i)=>{
   const y=80+i*38; return t(24,y+14,s[0],10,MU)+r(140,y+2,330,16,BGL,8)+r(140,y+2,330*s[2]/100,16,s[3],8)+t(486,y+14,s[1],10,TX,true,'end');}).join('')}
 ${r(24,308,0,0,WH)}${t(24,314,'Split by channel · device · days to departure · cohort · sector',9,MU)}`,'funnel dashboard');

A['experiment']=()=>br('Experiment — entry point placement',`${t(24,60,'Batch 1 · App entry point',13,TX,true)}
 ${r(24,76,228,170,WH,8,LN)}${t(40,100,'Control',10,MU,true)}${t(40,122,'Entry point in Profile',10,TX)}
 ${r(40,136,196,70,BGL,6)}${t(138,176,'deep scroll',10,MU,false,'middle')}
 ${t(40,228,'Conversion  3.0%',11,RD,true)}
 ${r(268,76,228,170,WH,8,IN)}${t(284,100,'Variant A',10,IN,true)}${t(284,122,'Tile on My Trips card',10,TX)}
 ${r(284,136,196,70,GDL,6)}${t(382,176,'one tap',10,GD,true,'middle')}
 ${t(284,228,'Conversion  —  measuring',11,MU,true)}
 ${t(24,276,'Primary metric: price-view to confirm. MDE 1.5pp. Decision rule set before launch.',9,MU)}
 ${t(24,298,'Proposed — ship, measure, decide on a cadence.',9,MU)}`,'A/B experiment');

A['cohort']=()=>br('Cohorts — propensity to upgrade',`${t(24,60,'Who to ask, and when',13,TX,true)}
 ${[['Repeat upgrader','0.41','D-7','high'],['2-pax PNR','0.28','D-5','high'],['Business traveller','0.22','D-2','mid'],['Red-eye','0.19','D-1','mid'],['Solo female','0.17','D-3','mid'],['3–6 pax PNR','0.07','D-7','low']].map((c,i)=>{
   const y=78+i*36; const col=c[3]==='high'?GD:(c[3]==='mid'?IN:'#AEB7CE');
   return r(24,y,472,30,i%2?'#FAFBFE':WH,6)+t(40,y+20,c[0],10,TX,true)+r(200,y+10,Number(c[1])*300,10,col,5)
   +t(420,y+20,c[1],10,MU,false,'end')+t(482,y+20,c[2],10,GD,true,'end');}).join('')}
 ${t(24,312,'Proposed — campaign intensity and price flex driven by score, not by averages.',9,MU)}`,'cohort propensity');

A['calendar']=()=>br('Nudge calendar — keyed to departure',`${t(24,60,'One ask per flyer per trip',13,TX,true)}
 ${ln(24,118,496,118)}
 ${[['D-7','Email',70],['D-5','WhatsApp',148],['D-3','WhatsApp',226],['D-2','Push',304],['D-1','WhatsApp',382],['T-6h','App',452]].map((p,i)=>{
   const key=p[0]==='D-2'; const x=p[2];
   return `<circle cx="${x}" cy="118" r="${key?7:5}" fill="${key?GD:IN}"/>`+t(x,100,p[0],key?11:10,key?GD:TX,true,'middle')+t(x,142,p[1],8,MU,false,'middle');}).join('')}
 ${r(24,164,472,46,GDL,8,'#E8DCB4')}${t(38,184,'Check-in opens at D-2',10,GD,true)}${t(38,202,'After it opens, upgrading means undoing check-in. The ask has to land before that.',9,TX)}
 ${t(24,240,'Suppressed: sold-out cabins, already upgraded, opted out, frequency-capped.',9,MU)}
 ${t(24,292,'Proposed — the send is scheduled against departure, never against a send date.',9,MU)}`,'nudge calendar');

A['ooh']=()=>br('Campaign — awareness',`${r(24,52,472,150,NV,8)}
 ${t(48,100,'You are already booked.',18,WH,true)}${t(48,130,'You are three taps from the front.',18,GD,true)}
 ${t(48,164,'Upgrade to IndiGoStretch from ₹3,000',11,'#C3CBEA')}
 ${r(380,140,92,26,GD,13)}${t(426,158,'6E · Stretch',9,NV,true,'middle')}
 ${t(24,228,'Airport OOH at DEL, BOM and BLR · in-app Explore · creator explainers · retargeting',10,MU)}
 ${t(24,250,'70% of upgrades already come from the DEL–BOM–BLR triangle.',10,TX)}
 ${t(24,292,'Proposed — make the upgrade a behaviour people know exists.',9,MU)}`,'awareness campaign');

A['agent-portal']=()=>br('IndiGo travel partner portal',`${t(24,60,'Booking G7QFNF · DEL → BOM',13,TX,true)}
 ${r(24,76,472,40,BGL,6,LN)}${t(40,101,'1 pax · Economy · Fri 09 Oct 14:00 · check-in opens in 6 hrs',10,TX)}
 ${r(24,128,472,74,GDL,8,'#E8DCB4')}${t(40,152,'Upgrade to Stretch available',12,GD,true)}
 ${t(40,172,'₹3,000 per passenger · commission applies · confirmed instantly',10,TX)}
 ${pill(366,138,114,26,NV,'Upgrade now',10,WH)}${t(40,192,'Opens with the check-in window.',9,MU)}
 ${t(24,232,'Agents hold the PNR on a large share of bookings and cannot transact the upgrade today.',10,MU)}
 ${t(24,292,'Proposed — agent, corporate and OTA access to the same inventory.',9,MU)}`,'agent portal');

A['research']=()=>br('Research plan — U2S',`${t(24,60,'Closing the evidence gap',13,TX,true)}
 ${[['Depth interviews','10–12 upgraders and abandoners'],['Post-trip survey','Eligible PNRs, 5 questions'],['Review mining','Play and App Store, incl. Hinglish'],['Usability test','The post-check-in transition']].map((s,i)=>{
   const y=78+i*52; return r(24,y,472,44,WH,8,LN)+r(24,y,4,44,IN,2)+t(44,y+20,s[0],11,TX,true)+t(44,y+36,s[1],9,MU);}).join('')}
 ${t(24,304,'Public voice-of-customer on this journey is effectively zero — so we generate it.',9,MU)}`,'research plan');

A['ops-flow']=()=>br('Late upgrades and catering',`${t(24,60,'Where the two systems meet',13,TX,true)}
 ${r(24,80,140,64,WH,8,LN)}${t(94,106,'Upgrade sold',10,TX,true,'middle')}${t(94,124,'11% inside 6 hrs',9,MU,false,'middle')}
 ${t(182,116,'→',14,MU,false,'middle')}
 ${r(200,80,140,64,WH,8,LN)}${t(270,106,'Catering locked',10,TX,true,'middle')}${t(270,124,'at D-6 hours',9,MU,false,'middle')}
 ${t(358,116,'→',14,MU,false,'middle')}
 ${r(376,80,120,64,'#FFF8F9',8,'#F2D6DC')}${t(436,106,'Meal shortfall',10,RD,true,'middle')}${t(436,124,'risk',9,MU,false,'middle')}
 ${r(24,166,472,64,GDL,8,'#E8DCB4')}${t(40,190,'The fix is one design, not two',11,GD,true)}
 ${t(40,210,'D-x pricing tier and the 1:1 meal buffer specified together, red-eye buffered hardest.',10,TX)}
 ${t(24,292,'Proposed — a named joint owner across Growth and Catering.',9,MU)}`,'catering dependency');

window.MOCKUPS=A;
})();
