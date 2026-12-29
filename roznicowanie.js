'use strict';
/* Różnicowanie i biochemia – tylko widok psychologa. Reguły autorskie, niewalidowane. */
const PORTRETY=[
 ['Treść myśli',{ocd:'Natrętna, niechciana, wraca wbrew woli: „a jeśli złamałam prawo?”',adhd:'Skaczące myśli, zapominanie; obawa po realnej pomyłce',panika:'Zagrożenie tu i teraz: „umrę”, „stracę kontrolę”',urojenia:'Twierdzenie, nie wątpliwość: „prokuratura już mnie obserwuje”'}],
 ['Pewność i wgląd',{ocd:'Zwykle wątpi i widzi przesadę; wgląd może być jednak słaby lub nieobecny',adhd:'Wgląd zachowany',panika:'Po napadzie zwykle widzi, że zagrożenie było przesadzone',urojenia:'Przekonanie stałe mimo dowodów przeciwnych'}],
 ['Opór',{ocd:'Próbuje myśl odepchnąć lub zneutralizować',adhd:'Brak walki z myślą, trudność w utrzymaniu uwagi',panika:'Walka z objawami ciała',urojenia:'Zwykle nie walczy z myślą, działa zgodnie z nią'}],
 ['Zachowanie',{ocd:'Sprawdzanie, pytanie o zapewnienie, analizowanie; ulga jest krótka',adhd:'Odkładanie, gubienie, pośpiech; sprawdzanie bywa praktyczną kompensacją',panika:'Ucieczka, unikanie, szukanie pomocy medycznej',urojenia:'Zabezpieczanie się, gromadzenie „dowodów”, wycofanie'}],
 ['Przebieg',{ocd:'Codzienne lub falami, często ponad godzinę dziennie',adhd:'Od dzieciństwa, w wielu sytuacjach, także bez lęku',panika:'Nagłe napady ze szczytem w kilka minut',urojenia:'Utrwalone tygodniami lub dłużej, nie tylko w chwili lęku'}],
 ['Pytanie, które rozdziela',{ocd:'„Co się stanie, jeśli tego nie sprawdzisz?”',adhd:'„Czy te trudności były przed 12. rokiem życia?”',panika:'„Czy boisz się samego kolejnego napadu?”',urojenia:'„Na ile procent jest to pewne? Co mogłoby zmienić zdanie?”'}]
];
const KIER={ocd:'OCD',adhd:'ADHD',panika:'Lęk napadowy',urojenia:'Urojenia'};
/* [id, pytanie, kierunek, waga „tak”, tekst gdy „nie” osłabia] */
const PYT=[
 ['o1','Myśli są natrętne i niechciane, a osoba uznaje je za własne','ocd',1,'Myśli nie mają cech natręctw'],
 ['o2','Stawia myślom opór lub próbuje je zneutralizować','ocd',1],
 ['o3','Są powtarzane czynności lub rytuały w myślach, które mają zmniejszyć lęk','ocd',2,'Brak kompulsji w wywiadzie'],
 ['o4','Zajmują ponad godzinę dziennie lub wyraźnie utrudniają życie','ocd',1],
 ['a1','Objawy nieuwagi lub nadruchliwości były przed 12. rokiem życia','adhd',2,'Brak objawów w dzieciństwie'],
 ['a2','Występują w co najmniej dwóch obszarach życia','adhd',1],
 ['a3','Nieuwaga utrzymuje się także w okresach bez lęku','adhd',2,'Nieuwaga tylko w lęku – możliwy skutek natręctw lub lęku'],
 ['p1','Napady osiągają szczyt w ciągu minut','panika',1],
 ['p2','Część napadów pojawia się bez wyzwalacza','panika',1,'Napady zawsze mają wyzwalacz'],
 ['p3','Od co najmniej miesiąca obawia się kolejnych napadów lub zmienia przez nie zachowanie','panika',2],
 ['u1','Przekonanie jest niepodważalne, także po spokojnym omówieniu dowodów','urojenia',2,'Potrafi podważyć swoje przekonanie'],
 ['u2','Uważa, że ktoś celowo obserwuje, prześladuje lub zbiera na nią/niego dowody','urojenia',2],
 ['u3','Odnosi do siebie neutralne zdarzenia, wiadomości lub gesty','urojenia',2],
 ['u4','Słyszy lub widzi coś, czego inni nie słyszą lub nie widzą','urojenia',3],
 ['u5','Tok wypowiedzi jest rozkojarzony lub zachowanie zdezorganizowane','urojenia',2],
 ['r1','Sprawdzono, że nie ma realnych podstaw do obaw prawnych','realne',0],
 ['z1','Nagły początek z dezorientacją, gorączką, drgawkami lub zaburzeniami ruchu','pilne',0]
];
const LABY=[
 ['tsh','TSH','mIU/l','P','Możliwy nadmiar hormonów lub za duża dawka lewotyroksyny: lęk, kołatanie, uczucie gorąca','Możliwa niedoczynność lub za mała dawka: zmęczenie, spowolnienie, słabsza koncentracja'],
 ['ft4','fT4','pmol/l','P','Oceń razem z TSH: możliwa niedoczynność','Oceń razem z TSH: możliwy nadmiar hormonów, lęk, bezsenność'],
 ['ft3','fT3','pmol/l','R','Oceń razem z TSH i fT4','Możliwy nadmiar hormonów tarczycy'],
 ['glukoza','Glukoza','mg/dl','P','Drżenie, poty, kołatanie, głód mogą naśladować napad','Zmęczenie, gorsza koncentracja; diagnostyka u lekarza'],
 ['hba1c','HbA1c','%','P','','Zaburzenia gospodarki węglowodanowej; diagnostyka u lekarza'],
 ['insulina','Insulina na czczo','µIU/ml','R','','Wspiera insulinooporność; nie tłumaczy treści lęku'],
 ['homa','HOMA-IR','','R','','Wspiera insulinooporność; nie tłumaczy treści lęku'],
 ['hb','Hemoglobina','g/dl','P','Niedokrwistość: kołatanie, duszność, zmęczenie','Oceń z lekarzem'],
 ['ferrytyna','Ferrytyna','ng/ml','P','Niedobór żelaza: zmęczenie, niepokój, gorsza koncentracja; może nasilać objawy ADHD','Może rosnąć w stanie zapalnym; oceń z CRP'],
 ['b12','Witamina B12','pg/ml','P','Obniżony nastrój, gorsza pamięć, mrowienia, rzadko objawy psychotyczne',''],
 ['foliany','Kwas foliowy','ng/ml','R','Obniżony nastrój, zmęczenie; oceń z B12',''],
 ['wapn','Wapń','mmol/l','P','Mrowienia, skurcze, lęk','Lęk, obniżony nastrój, splątanie, rzadko psychoza; sprawdza się PTH'],
 ['sod','Sód','mmol/l','P','Splątanie, osłabienie; może go obniżać SSRI/SNRI','Odwodnienie, splątanie'],
 ['potas','Potas','mmol/l','P','Kołatania, zaburzenia rytmu','Zaburzenia rytmu; pilny kontakt z lekarzem'],
 ['magnez','Magnez','mmol/l','R','Drżenie, skurcze, kołatania',''],
 ['crp','CRP','mg/l','R','','Stan zapalny; może zawyżać ferrytynę'],
 ['alt','ALT','U/l','P','','Ważne przy doborze leków'],
 ['kreatynina','Kreatynina','mg/dl','P','','Ważne przy doborze leków'],
 ['prolaktyna','Prolaktyna','ng/ml','R','','Leki przeciwpsychotyczne, niedoczynność tarczycy, stres przy pobraniu'],
 ['fsh','FSH','mIU/ml','R','','Możliwa perimenopauza; pojedynczy wynik nie rozstrzyga, liczy się wiek i cykl'],
 ['metoksy','Metoksykatecholaminy','wg laboratorium','R','','Wymaga pilnej oceny lekarza: możliwy guz chromochłonny lub wynik fałszywie dodatni, np. przez leki']
];
const LABI=Object.fromEntries(LABY.map(l=>[l[0],{n:l[1],j:l[2],g:l[3],nisko:l[4],wysoko:l[5]}]));
const MECH=[
 ['OCD','Pętle korowo-prążkowiowo-wzgórzowe; badane są układy serotoninowy i glutaminergiczny.'],
 ['ADHD','Sieci czołowo-prążkowiowe; dopamina i noradrenalina, na które działają leki.'],
 ['Lęk napadowy','Sieć lęku z ciałem migdałowatym i miejscem sinawym; noradrenalina, serotonina, GABA, wrażliwość na CO₂.'],
 ['Urojenia','Nadmierna aktywność dopaminowa w prążkowiu i nadawanie znaczenia neutralnym bodźcom; badany jest też glutaminian.']
];
/* najnowszy wynik każdego badania: wpis ręczny, potwierdzony dokument, TSH z wywiadu */
function wyniki(p){
 const m={},dod=x=>{if(!LABI[x.id]||!Number.isFinite(x.v))return;const s=m[x.id];if(!s||(x.data||'')>(s.data||'')||((x.data||'')===(s.data||'')&&x.reczny))m[x.id]=x};
 for(const d of p.dokumenty||[])for(const z of d.znal||[])if(z.ok&&z.val!=null)dod({id:z.tag,v:z.val,data:d.data||''});
 const w=p.wywiad||{};if(w.tsh)dod({id:'tsh',v:parseFloat(String(w.tsh).replace(',','.')),data:w.tshData||''});
 for(const l of p.lab||[])dod({...l,reczny:true});
 for(const x of Object.values(m))x.st=x.min==null&&x.max==null?'?':x.min!=null&&x.v<x.min?'nisko':x.max!=null&&x.v>x.max?'wysoko':'norma';
 return m}
function zestaw(p,r){
 const mam=wyniki(p),poz=Object.fromEntries(r.R.map(h=>[h.id,h.pkt])),L=[],stary=x=>!x.data||Date.now()-new Date(x.data)>365*864e5,o=k=>(p.rozn||{})[k]==='tak';
 for(const l of LABY)if(l[3]==='P'&&(!mam[l[0]]||stary(mam[l[0]])))L.push(l[1]+(mam[l[0]]?' (wynik bez daty lub starszy niż rok)':''));
 if(L.some(x=>/^Hemoglobina/.test(x)))L[L.findIndex(x=>/^Hemoglobina/.test(x))]='Morfologia krwi';
 const D=['Ciśnienie i tętno'];
 if(poz.panika>=2||p.epizody.some(e=>(e.cialo||[]).some(x=>['serce','klatka'].includes(x))))D.push('EKG; Holter, jeśli kołatania są napadowe');
 D.push('Metoksykatecholaminy tylko przy napadach z bólem głowy, potami i wysokim ciśnieniem');
 if(poz.meno>=2)D.push('Konsultacja ginekologiczna; FSH tylko, jeśli lekarz uzna to za potrzebne');
 if(poz.urojenia>=2)D.push('Pilna konsultacja psychiatryczna','Badanie toksykologiczne moczu, kwas foliowy','Obrazowanie, EEG lub przeciwciała (np. przeciw NMDAR) według wskazań lekarza');
 return{L,D}}
function zderzenia(p,r){
 const o=k=>(p.rozn||{})[k],P=Object.fromEntries(r.R.map(h=>[h.id,h.pkt])),w=wyniki(p),t=r.tags,z=[];
 if(o('u1')==='tak'&&(o('o3')==='tak'||P.ocd>=4))z.push('OCD czy urojenia: niska podważalność nie rozstrzyga, bo w OCD wgląd też bywa nieobecny. Sprawdź kompulsje, opór, idee odniesienia i omamy. Potrzebna ocena psychiatry.');
 if(P.ocd>=2&&P.adhd>=1)z.push('OCD czy ADHD: natręctwa same obciążają uwagę. Za ADHD przemawia początek w dzieciństwie i nieuwaga także bez lęku. Oba rozpoznania mogą współistnieć.');
 if(P.ocd>=2&&P.panika>=2)z.push('OCD czy lęk napadowy: jeśli napad zawsze wyzwala natrętna myśl, może należeć do obrazu OCD. Napady bez wyzwalacza przemawiają za lękiem napadowym.');
 if(P.urojenia>=2&&(t.stym||t.atomo))z.push('Objawy psychotyczne i lek na ADHD: pilny kontakt z lekarzem prowadzącym. Pacjent nie powinien sam zmieniać dawki.');
 if((w.tsh?.st==='nisko'||w.tsh?.v<.4)&&(P.panika>=1||P.urojenia>=1||P.gad>=1))z.push('Niskie TSH i lęk lub objawy psychotyczne: najpierw wyjaśnij tarczycę, dopiero potem domykaj rozpoznanie.');
 if((p.epizody||[]).some(e=>(e.temat||[]).includes('prawo'))&&o('r1')!=='tak')z.push('Temat prawa: ustal, czy istnieje realna sprawa, wezwanie lub błąd w pracy. Realne zagrożenie nie jest ani obsesją, ani urojeniem.');
 return z}
function roznW(p){const r=przesiew(p,S.okres),z=zderzenia(p,r),a=p.rozn||{};
 return`${r.alarm.map(x=>`<div class="alert"><b>Najpierw to:</b> ${esc(x)}</div>`).join('')}<div class="stat">${Object.entries(KIER).map(([k,n])=>{const h=r.R.find(x=>x.id===k);return`<div><b style="font-size:17px">${n}</b><span class="badge l${h.poz}" style="margin-top:6px">${POZ[h.poz]}</span></div>`}).join('')}</div>
 ${z.length?`<section class="card"><h3>Co się tu nakłada</h3><ul>${z.map(x=>`<li>${x}</li>`).join('')}</ul></section>`:''}
 <form class="card" data-f="rozn"><h3>Wywiad różnicujący</h3><p class="note">Zaznaczasz Ty po rozmowie. Pacjent tego nie widzi. Każda odpowiedź zmienia przesiew.</p>${[...Object.entries(KIER),['realne','Kontekst'],['pilne','Stan nagły']].map(([k,n])=>`<h3 style="margin-top:22px">${n}</h3>${PYT.filter(q=>q[2]===k).map(q=>`<fieldset class="qi" style="margin:0"><legend>${q[1]}</legend>${chips(q[0],{tak:'tak',nie:'nie','':'nie ustalono'},'radio',a[q[0]]||'')}</fieldset>`).join('')}`).join('')}<button class="btn noprint" style="margin-top:16px">Zapisz i przelicz</button></form>
 <section class="card"><h3>Czym się różnią</h3>${PORTRETY.map(([n,o])=>`<details class="item"><summary>${n}</summary><div class="in">${Object.entries(KIER).map(([k,t])=>`<p><b>${t}:</b> ${o[k]}</p>`).join('')}</div></details>`).join('')}</section>`}
const labOpis=x=>{const l=LABI[x.id];return x.st==='nisko'||x.st==='wysoko'?(l[x.st]||'Oceń z lekarzem'):x.st==='?'?'Dodaj zakres z wydruku, żeby ocenić wynik':'W zakresie laboratorium'};
const lz2=v=>String(v).replace('.',',');
function bioW(p){const r=przesiew(p,S.okres),w=Object.values(wyniki(p)).sort((a,b)=>(/nisko|wysoko/.test(b.st)-/nisko|wysoko/.test(a.st))),q=zestaw(p,r);
 return`<section class="card"><h3>Wyniki</h3>${w.map(x=>`<div class="item"><b>${LABI[x.id].n}: ${lz2(x.v)} ${esc(x.j||(x.reczny?'':LABI[x.id].j))}</b> <span class="badge ${/nisko|wysoko/.test(x.st)?'l3':''}">${{nisko:'poniżej zakresu',wysoko:'powyżej zakresu',norma:'w zakresie','?':'bez zakresu'}[x.st]}</span><br><span class="note">${pl(x.data)}${x.min!=null||x.max!=null?` · zakres ${x.min!=null?lz2(x.min):''}–${x.max!=null?lz2(x.max):''}`:''}${x.reczny?'':' · z dokumentu lub wywiadu'}</span><br>${labOpis(x)}${x.reczny?`<br><button class="btn plain noprint" data-a="usunL" data-id="${esc(x.uid)}" style="background:var(--bg);margin-top:8px">Usuń</button>`:''}</div>`).join('')||'<p>Brak wyników. Wpisz je niżej albo wrzuć skan w zakładce Dokumenty.</p>'}</section>
 <form class="card noprint" data-f="lab"><h3>Dodaj wynik</h3><label class="f">Badanie<select name="id" data-c="labId">${LABY.map(l=>`<option value="${l[0]}">${l[1]}</option>`).join('')}</select></label><div class="g2"><label class="f">Wynik<input name="v" required inputmode="decimal" pattern="\\d{1,5}([.,]\\d{1,3})?"></label><label class="f">Jednostka<input name="j" id="labJ" value="${LABY[0][2]}" maxlength="20"></label><label class="f">Zakres od<input name="min" inputmode="decimal" pattern="\\d{1,5}([.,]\\d{1,3})?"></label><label class="f">Zakres do<input name="max" inputmode="decimal" pattern="\\d{1,5}([.,]\\d{1,3})?"></label><label class="f">Data<input type="date" name="data" value="${dzien()}" required></label></div><p class="note">Przepisz zakres z wydruku. Normy różnią się między laboratoriami.</p><button class="btn">Dodaj</button></form>
 <section class="card"><h3>Do omówienia z lekarzem</h3><p class="note">O badaniach i leczeniu decyduje lekarz.</p>${q.L.length?`<b>Brakuje z zestawu podstawowego</b><ul>${q.L.map(x=>`<li>${x}</li>`).join('')}</ul>`:''}<b>Dodatkowo</b><ul>${q.D.map(x=>`<li>${x}</li>`).join('')}</ul><p class="note">Biotyna może zafałszować wyniki tarczycowe. O przerwę w suplementach i porę tabletki z lewotyroksyną przed pobraniem pacjent pyta lekarza lub laboratorium.</p><button class="btn plain noprint" data-a="kopiujBad">Kopiuj listę</button></section>
 <section class="card"><h3>Mechanizmy w skrócie</h3>${MECH.map(([a,b])=>`<p><b>${a}:</b> ${b}</p>`).join('')}<p class="note">To modele badawcze. Nie ma badania krwi, które potwierdza OCD, ADHD, lęk napadowy lub urojenia. Biochemia służy do wykluczania przyczyn somatycznych, a poziomu serotoniny czy dopaminy w mózgu nie da się ocenić z krwi.</p></section>`}
