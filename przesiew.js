'use strict';
/* Jawne reguły przesiewowe. To podpowiedzi dla psychologa, nie walidowany test i nie diagnoza. */
function przesiew(p,dni){
 const od=dni?Date.now()-dni*864e5:0,E=(p.epizody||[]).filter(e=>+new Date(e.kiedy)>=od),D=(p.dni||[]).filter(d=>+new Date(d.data)>=od);
 const w=p.wywiad||{},n=E.length,tags={},lab={};
 for(const d of [...(p.dokumenty||[])].sort((a,b)=>(a.data||'').localeCompare(b.data||'')))for(const z of d.znal||[])if(z.ok){tags[z.tag]=d.data||'bez daty';if(z.val!=null)lab[z.tag]={v:z.val,data:d.data}}
 for(const k of w.fakty||[])tags[k]=tags[k]||'wywiad';
 const BW=wyniki(p);if(BW.tsh)lab.tsh=BW.tsh;
 const ost=id=>(p.testy||[]).filter(t=>t.id===id&&+new Date(t.data)>=od).sort((a,b)=>b.data.localeCompare(a.data))[0];
 const ile=(k,v)=>E.filter(e=>(Array.isArray(e[k])?e[k]:[e[k]]).some(x=>[].concat(v).includes(x))).length;
 const pr=x=>n?x/n:0,ff=(x)=>x+' z '+n+' epizodów';
 const wiek=w.rok?new Date().getFullYear()-w.rok:null;
 const R=[];
 const nowy=(id,t,nast)=>{const h={id,t,pkt:0,za:[],przeciw:[],brak:[],nast,plus(c,k,s){if(c){this.pkt+=k;this.za.push(s)}},minus(c,s){if(c)this.przeciw.push(s)},luka(c,s){if(c)this.brak.push(s)}};R.push(h);return h};
 const g=ost('gad7'),f=ost('phq9'),m=ost('mysli'),a=ost('napady');
 let h=nowy('ocd','Obsesje i kompulsje (OCD)','Wywiad o kompulsjach jawnych i myślowych, czasie i oporze wobec nich; Y-BOCS lub OCI-R z Twoich zasobów. Uwaga na wielokrotne zapewnianie.');
 const wina=ile('temat',['blad','prawo']),rytu=ile('ulga',['sprawdzanie','pytanie','analiza','szukanie']),wraca=ile('powrot',['h','m']);
 h.plus(n>=3&&pr(wina)>=.5,1,'Powtarza się temat winy, błędu lub prawa: '+ff(wina));
 h.plus(n>=3&&pr(rytu)>=.5,2,'Sprawdzanie, dopytywanie, analizowanie lub szukanie informacji: '+ff(rytu));
 h.plus(n>=3&&pr(wraca)>=.5,1,'Ulga krótkotrwała, lęk wraca tego samego dnia: '+ff(wraca));
 if(m){h.plus(m.a[2]+m.a[3]+m.a[4]>=5,1,'Pytania o myśli: częste sprawdzanie, zapewnienia lub analizowanie');h.plus(m.a[5]>=2,1,'Myśli lub sprawdzanie ponad godzinę dziennie przez większość dni')}
 h.plus(tags.ocd,2,'OCD w potwierdzonym dokumencie lub wywiadzie');h.minus(n>=3&&rytu===0,'Brak zachowań o charakterze kompulsji w epizodach');h.luka(!m,'Brak wypełnionych pytań o powracające myśli');
 h=nowy('gad','Lęk uogólniony (GAD)','Ustal, czy zamartwianie obejmuje wiele obszarów i trwa co najmniej 6 miesięcy.');
 const tem=new Set(E.flatMap(e=>e.temat||[]).filter(x=>x!=='brak')),wys=D.filter(d=>d.lek>=5).length;
 h.plus(g&&suma(g)>=10,2,g&&'GAD-7: '+suma(g)+'/21 (próg przesiewowy 10)');h.plus(tem.size>=4,1,'Wiele obszarów zamartwiania: '+[...tem].map(x=>SLOW.temat[x]).join(', '));
 h.plus(D.length>=7&&wys/D.length>.5,1,'Lęk 5/10 lub więcej w większości dni: '+wys+' z '+D.length);h.plus(tags.gad,2,'GAD w potwierdzonym dokumencie lub wywiadzie');
 h.minus(g&&suma(g)<5,'GAD-7 w zakresie minimalnym');h.minus(n>=3&&tem.size<=2,'Lęk skupiony na wąskim temacie');h.luka(!g,'Brak GAD-7 w tym okresie');h.luka(D.length<7,'Mniej niż 7 wpisów dziennych');
 h=nowy('panika','Lęk napadowy','Zapytaj o napady bez wyzwalacza, lęk przed kolejnym i unikanie przez co najmniej miesiąc.');
 const pan=E.filter(e=>(e.cialo||[]).length>=4&&e.szczyt==='szybko').length,bez=E.filter(e=>(e.temat||[]).includes('brak')||(e.przed||[]).includes('nic')).length,cp=ile('pierwsze','cialo');
 h.plus(pan>=2,2,'Co najmniej 4 objawy z ciała i szczyt do 10 minut: '+ff(pan));h.plus(n>=3&&pr(bez)>=.3,1,'Epizody bez uchwytnego wyzwalacza: '+ff(bez));h.plus(n>=3&&pr(cp)>=.5,1,'Najpierw objaw z ciała: '+ff(cp));
 h.plus(a&&a.a[2]+a.a[3]>=3,1,'Obawa przed kolejnym napadem lub unikanie');h.plus(tags.panika,2,'Lęk napadowy w potwierdzonym dokumencie lub wywiadzie');h.minus(n>=3&&pan===0,'Epizody nie mają typowego obrazu napadu paniki');h.luka(!a,'Brak wypełnionych pytań o napady');
 h=nowy('depresja','Obniżony nastrój / depresja','Zapytaj o czas trwania, funkcjonowanie i wcześniejsze epizody, także podwyższonego nastroju (ChAD).');
 h.plus(f&&suma(f)>=10,f&&suma(f)>=15?4:2,f&&'PHQ-9: '+suma(f)+'/27 (próg przesiewowy 10)');const nisN=D.filter(d=>d.nastroj<=3).length;h.plus(D.length>=7&&nisN/D.length>.5,1,'Nastrój 3/10 lub niżej w większości dni: '+nisN+' z '+D.length);h.plus(tags.depresja,1,'Depresja w potwierdzonym dokumencie lub wywiadzie');h.minus(f&&suma(f)<5,'PHQ-9 w zakresie minimalnym');h.luka(!f,'Brak PHQ-9 w tym okresie');
 h=nowy('tarczyca','Tarczyca / dawka lewotyroksyny','Lekarz: TSH i fT4, ocena dawki. Pacjent nie zmienia dawki sam.');
 const gor=ile('cialo',['goraco','poty']),ser=ile('cialo',['serce','drzenie']);
 h.plus(tags.lewo,1,'Przyjmuje lewotyroksynę');h.plus(n>=3&&pr(gor)>=.5,1,'Uderzenia gorąca lub poty: '+ff(gor));h.plus(n>=3&&pr(ser)>=.5,1,'Kołatanie serca lub drżenie: '+ff(ser));
 if(lab.tsh){const ls=lab.tsh.st,nis=ls==='?'?lab.tsh.v<.4:ls==='nisko',wys=ls==='?'?lab.tsh.v>4.5:ls==='wysoko';h.plus(nis,3,'TSH '+lab.tsh.v+' ('+(lab.tsh.data||'bez daty')+') – nisko; porównaj z normą laboratorium');h.plus(wys,1,'TSH '+lab.tsh.v+' – wysoko; porównaj z normą laboratorium');h.minus(!nis&&!wys,'TSH '+lab.tsh.v+(ls==='?'?' w typowym zakresie':' w zakresie laboratorium'));h.luka(!lab.tsh.data||Date.now()-new Date(lab.tsh.data)>182*864e5,'TSH bez daty lub starsze niż 6 miesięcy')}else h.luka(true,'Brak wyniku TSH');
 h.plus(tags.nadczynnosc,2,'Nadczynność tarczycy w dokumencie lub wywiadzie');
 if(w.plec!=='m'){h=nowy('meno','Perimenopauza','Zapytaj o cykl, sen i nocne poty; rozważ konsultację ginekologiczną. Przy ADHD objawy mogą pojawiać się wcześniej.');
 const np=D.filter(d=>d.nocnePoty).length;h.plus(wiek>=40||(wiek>=35&&tags.adhd),1,'Wiek ok. '+wiek+' lat'+(tags.adhd?' i ADHD':''));h.plus(n>=3&&pr(gor)>=.5,1,'Uderzenia gorąca lub poty: '+ff(gor));h.plus(np>=3,1,'Nocne poty: '+np+' dni');h.plus((w.fakty||[]).includes('cykl'),1,'Nieregularne miesiączki (wywiad)');h.plus(tags.meno,2,'Potwierdzone w dokumencie lub wywiadzie');h.minus(wiek!=null&&wiek<35,'Wiek poniżej 35 lat');h.luka(wiek==null,'Brak roku urodzenia')}
 h=nowy('glukoza','Wahania glukozy','Pomiar glukozy w trakcie epizodu; wynik ocenia lekarz.');
 const gl=E.filter(e=>e.glukoza&&e.glukoza<70).length,gm=E.filter(e=>e.glukoza).length,gd=ile('przed',['glod','posilek']);
 h.plus(tags.ir,1,'Insulinooporność');h.plus(n>=3&&pr(gd)>=.5,1,'Epizody przy długiej przerwie lub po posiłku: '+ff(gd));h.plus(gl,3,'Glukoza poniżej 70 mg/dl w epizodzie: '+gl+' raz(y)');h.minus(gm>=2&&!gl,'Pomiary w trakcie epizodów bez niskiej glukozy');h.luka(!gm,'Brak pomiarów glukozy w trakcie epizodów');
 h=nowy('leki','Leki, kofeina, alkohol, sen','Przegląd leków z lekarzem: dawki, pory, odstawianie, lęk z odbicia.');
 const uz=ile('przed',['kawa','alkohol','lek']),sn=D.filter(d=>d.sen&&d.sen<6).length;
 h.plus(n>=3&&pr(uz)>=.4,1,'Kofeina, alkohol lub lek przed epizodem: '+ff(uz));h.plus(tags.stym||tags.atomo,1,'Lek na ADHD – możliwe kołatanie serca, pobudzenie');h.plus(tags.benzo,1,'Benzodiazepina – możliwy lęk między dawkami');h.plus(tags.ssri,1,'SSRI/SNRI – możliwe poty, przejściowy wzrost lęku na początku');h.plus(D.length>=7&&sn/D.length>.4,1,'Sen poniżej 6 godzin: '+sn+' z '+D.length+' dni');h.luka(!w.leki,'Brak listy leków w wywiadzie');
 h=nowy('adhd','ADHD jako czynnik podtrzymujący','Oddziel realne pomyłki od przewidywanych; praca nad organizacją i samokrytyką.');
 h.plus(tags.adhd,1,'Rozpoznane ADHD');h.plus(tags.adhd&&n>=3&&pr(ile('temat',['praca','blad']))>=.5,1,'Lęk dotyczy pracy i pomyłek: '+ff(ile('temat',['praca','blad'])));
 h=nowy('urojenia','Urojenia / objawy psychotyczne','Ocena psychiatry. Zapytaj o pewność w procentach, idee odniesienia, omamy, używki i sen. Sam brak wglądu nie odróżnia urojeń od OCD.');
 h.minus(m&&n>=3&&pr(rytu)>=.5,'Częste sprawdzanie i szukanie zapewnienia bardziej przypominają kompulsje');h.luka(['u1','u2','u3','u4'].some(k=>!(p.rozn||{})[k]),'Niepełny wywiad o pewności przekonań, ideach odniesienia i omamach');
 h=nowy('biochemia','Niedobory i inne odchylenia w badaniach','Omówienie z lekarzem; odchylenie może nasilać objawy, ale samo ich nie wyjaśnia.');
 for(const x of Object.values(BW))if(x.id!=='tsh'&&(x.st==='nisko'||x.st==='wysoko'))h.plus(true,2,LABI[x.id].n+' '+x.v+' – '+(x.st==='nisko'?'poniżej':'powyżej')+' zakresu. '+(LABI[x.id][x.st]||''));
 h.luka(!BW.ferrytyna,'Brak ferrytyny');h.luka(!BW.b12,'Brak witaminy B12');
 for(const[k,t,kier,waga,nie]of PYT){const o=(p.rozn||{})[k],c=R.find(x=>x.id===kier);if(!c)continue;c.plus(o==='tak',waga,'Wywiad: '+t.charAt(0).toLowerCase()+t.slice(1));c.minus(o==='nie'&&nie,'Wywiad: '+nie)}
 const alarm=[],rz=p.rozn||{};
 if(rz.z1==='tak')alarm.push('Nagły początek z dezorientacją, gorączką, drgawkami lub zaburzeniami ruchu: pilna ocena na SOR lub 112. Możliwa przyczyna neurologiczna, zakaźna lub toksyczna.');
 if(['u2','u3','u4','u5'].some(k=>rz[k]==='tak')||rz.u1==='tak')alarm.push('Możliwe objawy psychotyczne: pilna konsultacja psychiatryczna. Zapytaj też o nakazujące głosy i bezpieczeństwo.');
 if(BW.sod&&BW.sod.v<125)alarm.push('Sód '+BW.sod.v+': pilny kontakt z lekarzem.');
 if(BW.potas&&(BW.potas.v<3||BW.potas.v>6))alarm.push('Potas '+BW.potas.v+': pilny kontakt z lekarzem.');
 if(BW.metoksy&&BW.metoksy.st==='wysoko')alarm.push('Metoksykatecholaminy powyżej zakresu: pilna ocena lekarza.');
 const f9=(p.testy||[]).filter(t=>t.id==='phq9').sort((x,y)=>y.data.localeCompare(x.data))[0];
 if(f9&&f9.a[8]>0)alarm.push('PHQ-9, pozycja 9 (myśli o śmierci lub krzywdzie): „'+OP[f9.a[8]]+'”, '+f9.data+'. Oceń ryzyko samobójcze bezpośrednio w rozmowie.');
 const kl=E.filter(e=>(e.cialo||[]).includes('klatka')).length;if(kl)alarm.push('Ucisk w klatce: '+ff(kl)+'. Potrzebna ocena lekarska, zanim uznacie to za lęk.');
 if(lab.tsh&&lab.tsh.v<.1)alarm.push('TSH poniżej 0,1 – pilny kontakt z lekarzem prowadzącym.');
 R.forEach(r=>r.poz=r.pkt>=4?3:r.pkt>=2?2:r.pkt?1:0);R.sort((x,y)=>y.pkt-x.pkt);
 return{R,alarm,tags,n,dni:D.length};
}
const POZ=['brak przesłanek w danych','pojedyncze przesłanki','umiarkowane przesłanki','wyraźne przesłanki'];
