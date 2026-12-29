'use strict';
const SLOW={
 cialo:{goraco:'uderzenie gorąca',serce:'kołatanie serca',poty:'poty',drzenie:'drżenie',dusznosc:'duszność',klatka:'ucisk w klatce',zawroty:'zawroty głowy',mdlosci:'mdłości',mrowienie:'mrowienie',odrealnienie:'poczucie odrealnienia'},
 temat:{praca:'praca',blad:'że zrobiłam/em coś źle',prawo:'kłopoty z prawem',zdrowie:'zdrowie',bliscy:'bliscy',pieniadze:'pieniądze',ocena:'ocena innych',strata:'utrata kontroli',brak:'bez konkretnej myśli'},
 pierwsze:{mysl:'myśl',cialo:'objaw w ciele',razem:'naraz',nw:'nie wiem'},
 szczyt:{szybko:'do 10 minut',wolno:'narastało dłużej',nw:'nie wiem'},
 trwanie:{k10:'do 10 min',k30:'10–30 min',k60:'30–60 min',dlugo:'ponad godzinę'},
 przed:{kawa:'kawa, energetyk',glod:'ponad 4 h bez jedzenia',posilek:'do 3 h po posiłku',sen:'mało snu',stres:'stresująca sytuacja',lek:'niedawno wzięty lek',alkohol:'alkohol (dziś lub wczoraj)',wysilek:'wysiłek',nic:'nic szczególnego'},
 ulga:{sprawdzanie:'sprawdzałam/em coś ponownie',pytanie:'prosiłam/em o zapewnienie',analiza:'analizowałam/em w myślach',szukanie:'szukałam/em informacji, przepisów',unikanie:'odłożyłam/em, uniknęłam/em',oddech:'oddech, uziemienie',ruch:'ruch, spacer',rozmowa:'zwykła rozmowa z kimś',lek:'lek doraźny',nic:'nic, przeszło samo'},
 powrot:{nie:'nie wróciło tego dnia',h:'wróciło po kilku godzinach',m:'wróciło po kilku minutach',nw:'nie wiem'}
};
const OP=['wcale nie','kilka dni','więcej niż połowę dni','niemal codziennie'];
const TESTY={
 gad7:{t:'Kwestionariusz lęku (GAD-7)',krotko:'GAD-7',q:'Jak często w ciągu ostatnich 2 tygodni dokuczały Panu(i) następujące problemy?',o:OP,max:21,progi:[[0,'minimalne'],[5,'łagodne'],[10,'umiarkowane'],[15,'ciężkie']],
  p:['Czuł(a) się Pan(i) podenerwowany(a), niespokojny(a), mocno spięty(a)','Nie mógł(a) Pan(i) przestać się martwić albo zapanować nad tym','Za bardzo się Pan(i) martwił(a) różnymi rzeczami','Miał(a) Pan(i) trudności z relaksowaniem się','Był(a) Pan(i) tak niespokojny(a), że nie mógł(a) usiedzieć na miejscu','Łatwo stawał(a) się Pan(i) rozdrażniony(a) lub poirytowany(a)','Obawiał(a) się Pan(i), tak jakby miało się stać coś strasznego']},
 phq9:{t:'Kwestionariusz nastroju (PHQ-9)',krotko:'PHQ-9',q:'Jak często w ciągu ostatnich 2 tygodni dokuczały Panu/Pani następujące problemy?',o:OP,max:27,progi:[[0,'minimalne'],[5,'łagodne'],[10,'umiarkowane'],[15,'umiarkowanie ciężkie'],[20,'ciężkie']],
  p:['Niewielkie zainteresowanie lub odczuwanie przyjemności z wykonywania czynności','Uczucie smutku, przygnębienia lub beznadziejności','Kłopoty z zaśnięciem lub przerywany sen, albo zbyt długi sen','Uczucie zmęczenia lub brak energii','Brak apetytu lub przejadanie się','Poczucie niezadowolenia z siebie – lub uczucie, że jest się do niczego, albo że zawiódł/zawiodła Pan/Pani siebie lub rodzinę','Problemy ze skupieniem się, na przykład przy czytaniu gazety lub oglądaniu telewizji','Poruszanie się lub mówienie tak wolno, że inni mogliby to zauważyć? Albo wręcz przeciwnie – niemożność usiedzenia w miejscu lub podenerwowanie powodujące ruchliwość znacznie większą niż zwykle','Myśli, że lepiej byłoby umrzeć, albo chęć zrobienia sobie jakiejś krzywdy']},
 mysli:{t:'Pytania o powracające myśli',krotko:'Pytania o myśli (autorskie)',wlasne:1,q:'Jak często w ciągu ostatnich 2 tygodni zdarzało się, że:',o:OP,max:18,
  p:['wracała myśl o popełnionym błędzie lub winie, mimo braku dowodów','wracała obawa przed konsekwencjami prawnymi, mimo braku realnego powodu','potrzebne było wielokrotne sprawdzanie tego, co już zrobione','potrzebne było zapewnienie od innych, że wszystko jest w porządku','trwało długie odtwarzanie i analizowanie zdarzeń w głowie','takie myśli lub sprawdzanie zajmowały łącznie ponad godzinę w ciągu dnia']},
 napady:{t:'Pytania o napady lęku',krotko:'Pytania o napady (autorskie)',wlasne:1,q:'Jak często w ciągu ostatnich 2 tygodni zdarzało się, że:',o:OP,max:12,
  p:['silny lęk pojawiał się nagle i osiągał szczyt w kilka minut','napad pojawiał się bez wyraźnego powodu','towarzyszyła Ci obawa przed kolejnym napadem','unikasz miejsc lub sytuacji z obawy przed napadem']}
};
const suma=r=>r.a.reduce((x,y)=>x+y,0);
const prog=r=>{const t=TESTY[r.id];if(!t.progi)return'';let s='';for(const[a,b]of t.progi)if(suma(r)>=a)s=b;return s};
/* Wykrywanie w tekście dokumentów: [etykieta, wzorzec, znacznik] */
const WZORCE=[
 ['ADHD',/\badhd\b|zesp\w+ nadpobudliwości|hiperkinetyczn/gi,'adhd'],
 ['Zaburzenia obsesyjno-kompulsyjne',/obsesyjno[- ]kompulsyjn\w*|natręctw\w*|\bocd\b/gi,'ocd'],
 ['Zaburzenie lękowe uogólnione',/lęk\w* uogólnion\w*|uogólnion\w+ lęk\w*|\bgad\b(?!-)/gi,'gad'],
 ['Lęk napadowy',/lęk\w* napadow\w*|napad\w* paniki|zaburzeni\w+ paniczn\w+/gi,'panika'],
 ['Depresja',/depresj\w+|depresyjn\w+/gi,'depresja'],
 ['Zaburzenie dwubiegunowe',/dwubiegunow\w+|\bchad\b|hipomani\w+/gi,'chad'],
 ['Trauma / PTSD',/\bptsd\b|stres\w* pourazow\w+|traum\w+/gi,'ptsd'],
 ['Spektrum autyzmu',/spektrum autyzmu|asperger\w*|\basd\b/gi,'asd'],
 ['Niedoczynność tarczycy',/niedoczynnoś\w+ tarczycy|hashimoto/gi,'tarczyca'],
 ['Nadczynność tarczycy',/nadczynnoś\w+ tarczycy|graves\w*/gi,'nadczynnosc'],
 ['Insulinooporność',/insulinoopornoś\w+/gi,'ir'],
 ['Menopauza / perimenopauza',/(peri)?menopauz\w+|przekwitani\w+/gi,'meno'],
 ['Lewotyroksyna',/euthyrox|eutyrox|letrox|lewotyroksyn\w*|levothyrox\w*/gi,'lewo'],
 ['SSRI / SNRI',/sertralin\w*|escitalopram\w*|citalopram\w*|fluoksetyn\w*|paroksetyn\w*|fluwoksamin\w*|wenlafaksyn\w*|duloksetyn\w*|asertin|zoloft|parogen|efectin/gi,'ssri'],
 ['Benzodiazepina',/alprazolam\w*|xanax|afobam|lorazepam\w*|lorafen|diazepam\w*|relanium|klonazepam\w*|clonazepam\w*|bromazepam\w*/gi,'benzo'],
 ['Lek stymulujący',/metylofenidat\w*|concerta|medikinet|lisdeksamfetamin\w*|elvanse/gi,'stym'],
 ['Atomoksetyna',/atomoksetyn\w*|strattera/gi,'atomo'],
 ['Hydroksyzyna / pregabalina / buspiron',/hydroksyzyn\w*|hydroxyzin\w*|pregabalin\w*|buspiron\w*|spamilan/gi,'inneleki']
];
const LAB=[['TSH','tsh'],['fT4|FT4','ft4'],['fT3|FT3','ft3'],['Glukoza','glukoza'],['Insulina','insulina'],['HOMA-?IR','homa'],['HbA1c','hba1c'],['Ferrytyna','ferrytyna'],['Hemoglobina','hb'],['Witamina B12','b12'],['Kwas foliowy','foliany'],['Wapń(?: całkowity)?','wapn'],['Sód','sod'],['Potas','potas'],['Magnez','magnez'],['CRP','crp'],['ALT','alt'],['Kreatynina','kreatynina'],['Prolaktyna','prolaktyna'],['FSH','fsh']];
function wykryj(txt){
 const out=[],seen=new Set();const add=(o)=>{const k=o.tag+'|'+o.co;if(!seen.has(k)){seen.add(k);out.push(o)}};
 const kont=(i,n)=>txt.slice(Math.max(0,i-60),i+n+60).replace(/\s+/g,' ').trim();
 const L='[\\p{L}\\d]';
 for(const[co,wz,tag]of WZORCE){const re=new RegExp(wz.source.replace(/\\w/g,L).replace(/\\b/g,`(?:(?<!${L})(?=${L})|(?<=${L})(?!${L}))`).replace(/(?<!\[-?) (?!\])/g,'\\s+'),'giu');const hits=[...txt.matchAll(re)];if(!hits.length)continue;
  const neg=h=>{const pre=txt.slice(Math.max(0,h.index-90),h.index).split(/[.;:]\s|\n(?=\s*[\n\p{Lu}])/u).pop(),po=txt.slice(h.index+h[0].length,h.index+h[0].length+45).split(/[.;,]\s|\n(?=\s*[\n\p{Lu}])/u)[0];return/(nie stwierdz|wyklucz|brak |bez cech|nie potwierdz|nie wykaz|nie spełnia|zaprzecza|w kierunku|podejrzeni|matk|ojc|rodzin)/i.test((pre+' '+po).replace(/\s+/g,' '))};
  const h=hits.find(x=>!neg(x))||hits[0];add({co,tag,kont:kont(h.index,h[0].length),uwaga:neg(h)})}
 for(const h of txt.matchAll(/\b(F\d{2}(?:\.\d{1,2})?|E(?:0[0-7]|1[0-6]|28|66|88)(?:\.\d)?|6[A-E]\d[0-9A-Z](?:\.[0-9A-Z]{1,2})?)\b/g))add({co:'Kod '+h[1],tag:'kod',kont:kont(h.index,h[0].length)});
 for(const[n,tag]of LAB){const h=new RegExp('(?:^|[^\\p{L}\\d])(?:'+n+')(?![\\p{L}\\d])[^\\d\\n]{0,40}([<>]?\\s?\\d{1,4}(?:[.,]\\d{1,3})?)','iu').exec(txt);
  if(h)add({co:n.split('|')[0].replace('-?','-').replace(/\(.*\)\?/,'')+': '+h[1].trim(),tag,val:parseFloat(h[1].replace(/[<>\s]/g,'').replace(',','.')),kont:kont(h.index,h[0].length)})}
 return out.map((o,i)=>({...o,id:i,ok:false}));
}
