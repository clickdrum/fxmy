// ---------- Themen ----------
// Kategorie: v = Verb, t = Rest nach dem Objekt, e = Verb am Nebensatzende, i = [Kurzname, Objekt]
// ord: Reihenfolge-Kategorie mit Vergleichssätzen (lt = früher/kleiner, gt = später/größer, adj = genau eins davor; dat = Fall nach „vor“)
const nm=(k,s)=>({k,name:1,i:s.split(',').map(x=>[x,x])});
const it=s=>s.split(',').map(x=>x.split('=')).map(([a,b])=>[a,b]);
const WER={wer:1,nom:'die Person',dat:'der Person',rel:'die',one:'eine Person',other:'die andere'};
// v (optional): Fassung des Themas. Erhöhen, wenn sich Inhalte ändern, damit alte Spielstände verfallen.
// Bei diesen Themen kommen in je zwei aufeinanderfolgenden Rätseln alle Personen vor.
const T=[
{id:'spiele',v:3,n:'Spielenachmittag',d:'Wer spielt was und holt wie viele Punkte?',N:WER,c:[
 nm('Name','Desi,Philip,Harry,Sabine,Jan,Nic,Felix,Nathi'),
 {k:'Punkte',v:'holt',t:'',e:' holt',ord:1,lt:'holt weniger Punkte als',gt:'holt mehr Punkte als',adj:'holt genau 10 Punkte weniger als',i:it('10 P.=10 Punkte,20 P.=20 Punkte,30 P.=30 Punkte,40 P.=40 Punkte,50 P.=50 Punkte,60 P.=60 Punkte')},
 {k:'Spiel',v:'spielt',t:'',e:' spielt',i:it('Schach=Schach,Mühle=Mühle,Dame=Dame,Domino=Domino,Halma=Halma,Skat=Skat,Rommé=Rommé,Go=Go')},
 {k:'Snack',v:'knabbert',t:'',e:' knabbert',i:it('Chips=die Chips,Nüsse=die Nüsse,Popcorn=das Popcorn,Kekse=die Kekse,Brezeln=die Brezeln,Trauben=die Trauben,Oliven=die Oliven,Datteln=die Datteln')},
 {k:'Figur',v:'nimmt',t:'',e:' nimmt',i:it('rot=die rote Figur,blau=die blaue Figur,gelb=die gelbe Figur,grün=die grüne Figur,weiß=die weiße Figur,schwarz=die schwarze Figur')},
 {k:'Getränk',v:'trinkt',t:'',e:' trinkt',i:it('Kakao=den Kakao,Limo=die Limo,Tee=den Tee,Saft=den Saft,Kaffee=den Kaffee,Wasser=das Wasser,Eistee=den Eistee')},
 {k:'Platz',v:'sitzt',t:'',e:' sitzt',i:it('Sofa=auf dem Sofa,Sessel=im Sessel,Teppich=auf dem Teppich,Hocker=auf dem Hocker,Bank=auf der Bank,Kissen=auf dem Kissen')}]},
{id:'essen',v:3,n:'Familienessen',d:'Wer kocht, wer bringt was mit?',N:WER,c:[
 nm('Name','Desi,Philip,Harry,Sabine,Jan,Nic,Felix,Nathi'),
 {k:'Ankunft',v:'kommt',t:'',e:' kommt',ord:1,lt:'kommt früher als',gt:'kommt später als',adj:'kommt genau eine Viertelstunde vor',dat:1,i:it('17:30=um 17:30 Uhr,17:45=um 17:45 Uhr,18:00=um 18:00 Uhr,18:15=um 18:15 Uhr,18:30=um 18:30 Uhr,18:45=um 18:45 Uhr')},
 {k:'Gericht',v:'kocht',t:'',e:' kocht',i:it('Braten=den Braten,Lasagne=die Lasagne,Suppe=die Suppe,Auflauf=den Auflauf,Knödel=die Knödel,Gulasch=das Gulasch,Pizza=die Pizza,Risotto=das Risotto')},
 {k:'Getränk',v:'trinkt',t:'',e:' trinkt',i:it('Wasser=das Wasser,Saft=den Saft,Wein=den Wein,Bier=das Bier,Schorle=die Schorle,Tee=den Tee')},
 {k:'Dabei',v:'bringt',t:' mit',e:' mitbringt',i:it('Blumen=die Blumen,Kuchen=den Kuchen,Brot=das Brot,Salat=den Salat,Eis=das Eis,Pralinen=die Pralinen,Käse=den Käse,Spiele=die Spiele')},
 {k:'Aufgabe',v:'übernimmt',t:'',e:' übernimmt',i:it('Tisch=das Tischdecken,Abwasch=den Abwasch,Einkauf=den Einkauf,Musik=die Musik,Kerzen=die Kerzen,Müll=den Müll')},
 {k:'Nachtisch',v:'isst',t:'',e:' isst',i:it('Pudding=den Pudding,Tiramisu=das Tiramisu,Sorbet=das Sorbet,Strudel=den Strudel,Obst=das Obst,Waffeln=die Waffeln')}]},
{id:'hunde',n:'Hundewiese',d:'Wer führt welchen Hund wann aus?',N:WER,c:[
 nm('Name','Anna,Ben,Clara,David,Emil,Frieda'),
 {k:'Uhrzeit',v:'kommt',t:'',e:' kommt',ord:1,lt:'kommt früher als',gt:'kommt später als',adj:'kommt genau eine Stunde vor',dat:1,i:it('8 Uhr=um 8 Uhr,9 Uhr=um 9 Uhr,10 Uhr=um 10 Uhr,11 Uhr=um 11 Uhr,12 Uhr=um 12 Uhr,13 Uhr=um 13 Uhr')},
 {k:'Hund',v:'führt',t:' aus',e:' ausführt',i:it('Dackel=den Dackel,Pudel=den Pudel,Mops=den Mops,Collie=den Collie,Boxer=den Boxer,Spitz=den Spitz')},
 {k:'Spielzeug',v:'wirft',t:'',e:' wirft',i:it('Ball=den Ball,Stock=den Stock,Frisbee=die Frisbee,Seil=das Seil,Ente=die Quietscheente,Ring=den Ring')},
 {k:'Leine',v:'hält',t:'',e:' hält',i:it('rot=die rote Leine,blau=die blaue Leine,gelb=die gelbe Leine,grün=die grüne Leine,braun=die braune Leine,schwarz=die schwarze Leine')}]},
{id:'cafe',n:'Kaffeehaus',d:'Bestellungen, Plätze und Rechnungen',N:WER,c:[
 nm('Gast','Greta,Hannes,Ida,Jakob,Klara,Leon'),
 {k:'Rechnung',v:'zahlt',t:'',e:' zahlt',ord:1,lt:'zahlt weniger als',gt:'zahlt mehr als',adj:'zahlt genau einen Euro weniger als',i:it('6 €=6 Euro,7 €=7 Euro,8 €=8 Euro,9 €=9 Euro,10 €=10 Euro,11 €=11 Euro')},
 {k:'Getränk',v:'trinkt',t:'',e:' trinkt',i:it('Espresso=den Espresso,Kakao=den Kakao,Tee=den Tee,Mokka=den Mokka,Saft=den Saft,Limo=die Limo')},
 {k:'Kuchen',v:'isst',t:'',e:' isst',i:it('Strudel=den Apfelstrudel,Mohn=den Mohnkuchen,Käse=den Käsekuchen,Torte=die Sachertorte,Gugelhupf=den Gugelhupf,Waffel=die Waffel')},
 {k:'Platz',v:'sitzt',t:'',e:' sitzt',i:it('Fenster=am Fenster,Theke=an der Theke,Kamin=am Kamin,Terrasse=auf der Terrasse,Empore=auf der Empore,Tür=an der Tür')}]},
{id:'huette',n:'Berghütte',d:'Wer kam wann und auf welchem Weg?',N:WER,c:[
 nm('Name','Vroni,Lukas,Resi,Toni,Marie,Xaver'),
 {k:'Ankunft',v:'kommt',t:' an',e:' ankommt',ord:1,lt:'erreicht die Hütte früher als',gt:'erreicht die Hütte später als',adj:'erreicht die Hütte genau eine Stunde vor',dat:1,i:it('12 Uhr=um 12 Uhr,13 Uhr=um 13 Uhr,14 Uhr=um 14 Uhr,15 Uhr=um 15 Uhr,16 Uhr=um 16 Uhr,17 Uhr=um 17 Uhr')},
 {k:'Weg',v:'nimmt',t:'',e:' nimmt',i:it('Klamm=den Klammweg,Grat=den Gratweg,Wald=den Waldweg,Seil=die Seilbahn,Alm=den Almweg,See=den Seeweg')},
 {k:'Brotzeit',v:'isst',t:'',e:' isst',i:it('Knödel=die Knödel,Suppe=die Suppe,Speck=das Speckbrot,Käse=das Käsebrot,Schmarrn=den Kaiserschmarrn,Radi=den Radi')},
 {k:'Rucksack',v:'trägt',t:'',e:' trägt',i:it('rot=den roten Rucksack,blau=den blauen Rucksack,grün=den grünen Rucksack,gelb=den gelben Rucksack,grau=den grauen Rucksack,lila=den lila Rucksack')}]},
{id:'garten',n:'Kleingarten',d:'Beete, Parzellen und tierischer Besuch',N:WER,c:[
 nm('Name','Olga,Paul,Rosa,Sven,Tilda,Udo'),
 {k:'Parzelle',v:'pachtet',t:'',e:' pachtet',ord:1,lt:'hat eine niedrigere Parzellennummer als',gt:'hat eine höhere Parzellennummer als',adj:'hat eine um genau eins niedrigere Parzellennummer als',i:it('Nr. 1=Parzelle 1,Nr. 2=Parzelle 2,Nr. 3=Parzelle 3,Nr. 4=Parzelle 4,Nr. 5=Parzelle 5,Nr. 6=Parzelle 6')},
 {k:'Ernte',v:'erntet',t:'',e:' erntet',i:it('Kürbis=den Kürbis,Bohnen=die Bohnen,Tomaten=die Tomaten,Lauch=den Lauch,Gurken=die Gurken,Rüben=die Rüben')},
 {k:'Tier',v:'beobachtet',t:'',e:' beobachtet',i:it('Igel=den Igel,Amsel=die Amsel,Kröte=die Kröte,Biene=die Biene,Fuchs=den Fuchs,Meise=die Meise')},
 {k:'Gerät',v:'benutzt',t:'',e:' benutzt',i:it('Spaten=den Spaten,Harke=die Harke,Karre=die Schubkarre,Schere=die Gartenschere,Hacke=die Hacke,Kanne=die Gießkanne')}]},
{id:'floh',n:'Flohmarkt',d:'Fundstücke, Preise und Heimwege',N:WER,c:[
 nm('Name','Wanda,Yusuf,Zoe,Anton,Berta,Carlo'),
 {k:'Preis',v:'zahlt',t:'',e:' zahlt',ord:1,lt:'zahlt weniger als',gt:'zahlt mehr als',adj:'zahlt genau 10 Euro weniger als',i:it('10 €=10 Euro,20 €=20 Euro,30 €=30 Euro,40 €=40 Euro,50 €=50 Euro,60 €=60 Euro')},
 {k:'Fund',v:'kauft',t:'',e:' kauft',i:it('Uhr=die Standuhr,Vase=die Vase,Lampe=die Lampe,Radio=das Radio,Spiegel=den Spiegel,Globus=den Globus')},
 {k:'Stand',v:'handelt',t:'',e:' handelt',i:it('Eingang=am Eingang,Brunnen=am Brunnen,Linde=unter der Linde,Kirche=vor der Kirche,Tor=am Tor,Brücke=auf der Brücke')},
 {k:'Heimweg',v:'fährt',t:' heim',e:' heimfährt',i:it('Rad=mit dem Rad,Bus=mit dem Bus,Tram=mit der Tram,Taxi=mit dem Taxi,Roller=mit dem Roller,Zug=mit dem Zug')}]},
{id:'hafen',n:'Alter Hafen',d:'Schiffe, Ladung und Heimathäfen',N:{nom:'das Schiff',dat:'dem Schiff',rel:'das',one:'ein Schiff',other:'das andere'},c:[
 nm('Schiff','Albatros,Nordstern,Sturmvogel,Seerose,Triton,Morgenrot'),
 {k:'Tag',v:'ankert',t:'',e:' ankert',ord:1,lt:'ankert früher als',gt:'ankert später als',adj:'ankert genau einen Tag vor',dat:1,i:it('Mo=am Montag,Di=am Dienstag,Mi=am Mittwoch,Do=am Donnerstag,Fr=am Freitag,Sa=am Samstag')},
 {k:'Ladung',v:'bringt',t:'',e:' bringt',i:it('Kaffee=den Kaffee,Seide=die Seide,Zimt=den Zimt,Salz=das Salz,Holz=das Holz,Wein=den Wein')},
 {k:'Herkunft',v:'kommt',t:'',e:' kommt',i:it('Lissabon=aus Lissabon,Oslo=aus Oslo,Genua=aus Genua,Riga=aus Riga,Dublin=aus Dublin,Tunis=aus Tunis')},
 {k:'Flagge',v:'hisst',t:'',e:' hisst',i:it('rot=die rote Flagge,blau=die blaue Flagge,weiß=die weiße Flagge,gelb=die gelbe Flagge,grün=die grüne Flagge,schwarz=die schwarze Flagge')}]},
{id:'museum',n:'Museumsnacht',d:'Der Diamant ist weg. Wer war wo?',N:WER,c:[
 nm('Gast','Agathe,Bruno,Celia,Doktor X,Edgar,Flora'),
 {k:'Uhrzeit',v:'kam',t:'',e:' kam',ord:1,lt:'kam früher als',gt:'kam später als',adj:'kam genau eine Stunde vor',dat:1,i:it('18 Uhr=um 18 Uhr,19 Uhr=um 19 Uhr,20 Uhr=um 20 Uhr,21 Uhr=um 21 Uhr,22 Uhr=um 22 Uhr,23 Uhr=um 23 Uhr')},
 {k:'Raum',v:'war',t:'',e:' war',i:it('Rittersaal=im Rittersaal,Galerie=in der Galerie,Archiv=im Archiv,Keller=im Keller,Kuppel=in der Kuppel,Garten=im Garten')},
 {k:'Kostüm',v:'erschien',t:'',e:' erschien',i:it('Pirat=als Pirat,Vampir=als Vampir,Clown=als Clown,Ritter=als Ritter,Gespenst=als Gespenst,Roboter=als Roboter')},
 {k:'Objekt',v:'trug',t:' bei sich',e:' bei sich trug',i:it('Schirm=den Schirm,Lupe=die Lupe,Koffer=den Koffer,Lampe=die Lampe,Buch=das Buch,Fächer=den Fächer')}]},
{id:'all',n:'Raumstation',d:'Startfenster, Ziele und Bordroboter',N:WER,c:[
 nm('Crew','Nova,Orion,Lyra,Atlas,Vega,Juno'),
 {k:'Start',v:'startet',t:'',e:' startet',ord:1,lt:'startet früher als',gt:'startet später als',adj:'startet genau einen Tag vor',dat:1,i:it('Tag 1=an Tag 1,Tag 2=an Tag 2,Tag 3=an Tag 3,Tag 4=an Tag 4,Tag 5=an Tag 5,Tag 6=an Tag 6')},
 {k:'Ziel',v:'fliegt',t:'',e:' fliegt',i:it('Mars=zum Mars,Venus=zur Venus,Saturn=zum Saturn,Titan=zum Titan,Mond=zum Mond,Merkur=zum Merkur')},
 {k:'Roboter',v:'repariert',t:'',e:' repariert',i:it('Blip=den Roboter Blip,Zork=den Roboter Zork,Pixel=den Roboter Pixel,Bolt=den Roboter Bolt,Gizmo=den Roboter Gizmo,Knirps=den Roboter Knirps')},
 {k:'Anzug',v:'trägt',t:'',e:' trägt',i:it('weiß=den weißen Anzug,orange=den orangen Anzug,silbern=den silbernen Anzug,blau=den blauen Anzug,golden=den goldenen Anzug,grün=den grünen Anzug')}]}
];
const DIFF=[
 {n:'Leicht',c:3,s:4,w:{pos:3,neg:3,either:2,neither:3,less:2,adj:2,cross:0},maxPos:3,maxCross:0},
 {n:'Mittel',c:3,s:5,w:{pos:1,neg:3,either:2,neither:3,less:3,adj:2,cross:1},maxPos:2,maxCross:1},
 {n:'Schwer',c:4,s:4,w:{pos:1,neg:3,either:2,neither:3,less:3,adj:2,cross:2},maxPos:2,maxCross:2},
 {n:'Knifflig',c:4,s:5,w:{pos:1,neg:3,either:2,neither:3,less:4,adj:2,cross:3},maxPos:2,maxCross:3}];

// ---------- Zufall mit festem Startwert ----------
function rng(str){let h=1779033703^str.length;for(let i=0;i<str.length;i++){h=Math.imul(h^str.charCodeAt(i),3432918353);h=h<<13|h>>>19}
 return()=>{h|=0;h=h+0x6D2B79F5|0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const shuf=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=r()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);

// ---------- Sätze ----------
// Elemente sind durchnummeriert: Kategorie*Anzahl+Position
function talk(P){
 const n=P.s,C=x=>P.cats[x/n|0],O=x=>C(x).i[x%n][1],L=x=>C(x).i[x%n][0],W=P.N;
 const ref=(x,dat)=>C(x).name?L(x):`${dat?W.dat:W.nom}, ${W.rel} ${O(x)}${C(x).e}`;
 const S=x=>C(x).name?L(x):W.wer?`Wer ${O(x)}${C(x).e},`:cap(ref(x))+',';
 const ordr=(a,b)=>C(b).name?[b,a]:[a,b];
 const yes=(a,b)=>{[a,b]=ordr(a,b);return`${S(a)} ${C(b).v} ${O(b)}${C(b).t}.`};
 const no=(a,b)=>{[a,b]=ordr(a,b);return`${S(a)} ${C(b).v} nicht ${O(b)}${C(b).t}.`};
 const clue=c=>{const[a,b,d,e]=c.x;switch(c.t){
  case'pos':return yes(a,b);case'neg':return no(a,b);
  case'either':case'neither':{const[p,q]=c.t=='either'?['entweder','oder']:['weder','noch'];
   return C(b).name?`${cap(p)} ${L(b)} ${q} ${L(d)} ${C(a).v} ${O(a)}${C(a).t}.`:`${S(a)} ${C(b).v} ${p} ${O(b)} ${q} ${O(d)}${C(b).t}.`}
  case'less':return c.r?`${S(b)} ${P.cats[c.o].gt} ${ref(a)}.`:`${S(a)} ${P.cats[c.o].lt} ${ref(b)}.`;
  case'adj':return`${S(a)} ${P.cats[c.o].adj} ${ref(b,P.cats[c.o].dat)}.`;
  case'cross':return`Von ${L(a)} und ${L(b)} ${C(d).v} ${W.one} ${O(d)}${C(d).t} und ${W.other} ${C(e).v} ${O(e)}${C(e).t}.`}};
 return{C,O,L,S,yes,no,clue}}

// ---------- Schlussfolgern ----------
// K[i*N+j]: 0 offen, 1 ausgeschlossen, 2 bestätigt. once: beim ersten Fund aufhören (für Tipps).
function deduce(P,K,clues,once){
 const n=P.s,c=P.cats.length,N=n*c,say=once&&talk(P);let found=null,changed;
 const g=(i,j)=>(i/n|0)==(j/n|0)?(i==j?2:1):K[i*N+j];
 let cells=[];
 const put=(i,j,v)=>{if((i/n|0)==(j/n|0)||K[i*N+j])return;K[i*N+j]=K[j*N+i]=v;changed=1;cells.push([i,j,v]);
  if(v==2&&!once){const ci=(i/n|0)*n,cj=(j/n|0)*n;for(let k=0;k<n;k++){if(ci+k!=i)put(ci+k,j,1);if(cj+k!=j)put(i,cj+k,1)}}};
 const done=(f,cl)=>{if(once&&cells.length){found={cells,text:f(),clue:cl};return true}cells=[];return false};
 do{changed=0;
  if(once)for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(g(i,j)==2&&i!=j){const cj=(j/n|0)*n;for(let k=0;k<n;k++)if(cj+k!=j)put(i,cj+k,1);
   if(done(()=>say.yes(i,j)+' Damit fallen die anderen Felder in dieser Reihe weg.'))return found}
  for(let q=0;q<clues.length;q++){const cl=clues[q],[a,b,d,e]=cl.x;let f=()=>'Das steht direkt in Hinweis '+(q+1)+'.';
   if(cl.t=='pos')put(a,b,2);
   else if(cl.t=='neg')put(a,b,1);
   else if(cl.t=='neither'){put(a,b,1);put(a,d,1)}
   else if(cl.t=='either'){const cb=(b/n|0)*n;for(let k=0;k<n;k++)if(cb+k!=b&&cb+k!=d)put(a,cb+k,1);f=()=>'Nach Hinweis '+(q+1)+' bleiben nur zwei Möglichkeiten. Alles andere in dieser Reihe fällt weg.'}
   else if(cl.t=='cross'){
    const cn=(a/n|0)*n;for(let k=0;k<n;k++)if(cn+k!=a&&cn+k!=b){put(cn+k,d,1);put(cn+k,e,1)}put(d,e,1);
    f=()=>'Hinweis '+(q+1)+' spricht von zwei Verschiedenen. Beide Merkmale gehören zu diesen zwei, aber nie zusammen.';
    if(done(f,q))return found;
    if(g(a,d)==1||g(b,e)==1||g(a,e)==2||g(b,d)==2){put(a,e,2);put(b,d,2)}
    else if(g(a,e)==1||g(b,d)==1||g(a,d)==2||g(b,e)==2){put(a,d,2);put(b,e,2)}
    f=()=>'In Hinweis '+(q+1)+' ist eine der beiden Verteilungen schon ausgeschlossen. Also gilt die andere.'}
   else{const o=cl.o*n,ok=(i,j)=>cl.t=='adj'?j==i+1:i<j;put(a,b,1);
    for(let i=0;i<n;i++){let x=0,y=0;for(let j=0;j<n;j++){if(ok(i,j)&&g(b,o+j)!=1)x=1;if(ok(j,i)&&g(a,o+j)!=1)y=1}
     if(!x)put(a,o+i,1);if(!y)put(b,o+i,1)}
    f=()=>'Hinweis '+(q+1)+' legt eine Reihenfolge fest: '+say.L(a)+' liegt vor '+say.L(b)+'. Diese Felder sind deshalb nicht möglich.'}
   if(done(f,q))return found}
  for(let i=0;i<N;i++)for(let k=0;k<c;k++)if(k!=(i/n|0)){let m=-1,z=0;for(let j=k*n;j<k*n+n;j++)if(g(i,j)!=1){z++;m=j}
   if(z==1&&g(i,m)!=2){put(i,m,2);if(done(()=>'Bei „'+say.L(i)+'“ ist in der Kategorie '+P.cats[k].k+' nur noch „'+say.L(m)+'“ übrig.'))return found}}
  for(let i=0;i<N;i++)for(let j=0;j<N;j++)if(i!=j&&g(i,j)==2)for(let k=0;k<N;k++)if((k/n|0)!=(i/n|0)&&(k/n|0)!=(j/n|0)&&g(j,k)&&!g(i,k)){const v=g(j,k);put(i,k,v);
   if(done(()=>say.yes(i,j)+' '+(v==2?say.yes(j,k):say.no(j,k))+' Also: '+(v==2?say.yes(i,k):say.no(i,k))))return found}
  if(!changed)for(let i=0;i<N&&!changed;i++)for(let j=i+1;j<N&&!changed;j++)if(!g(i,j)&&(i/n|0)!=(j/n|0))for(let k=0;k<c;k++)if(k!=(i/n|0)&&k!=(j/n|0)){
   let any=0;for(let m=k*n;m<k*n+n;m++)if(g(i,m)!=1&&g(j,m)!=1)any=1;
   if(!any){put(i,j,1);if(done(()=>'Vergleiche „'+say.L(i)+'“ und „'+say.L(j)+'“ in der Kategorie '+P.cats[k].k+': Nichts passt zu beiden. Also: '+say.no(i,j)))return found;break}}
 }while(changed);
 return found}
const solved=(P,K)=>{const n=P.s,N=n*P.cats.length;for(let i=0;i<n;i++)for(let k=1;k<P.cats.length;k++){let y=0;for(let j=0;j<n;j++)if(K[i*N+k*n+j]==2)y=1;if(!y)return false}return true};

// ---------- Rätsel erzeugen ----------
function make(id){
 const[tid,di,nr]=id.split('|'),th=T.find(t=>t.id==tid),D=DIFF[+di],r=rng(id),n=D.s;
 const cats=[th.c[0],th.c[1],...shuf(th.c.slice(2),r).slice(0,D.c-2)].map(c=>{const o={...c};
  if(c.ord){const s=r()*(c.i.length-n+1)|0;o.i=c.i.slice(s,s+n)}else if(c.name&&th.v&&+nr){ // Paare 1+2, 3+4 …: Das zweite Rätsel beginnt mit den noch fehlenden Personen
   const p=shuf(c.i,rng(tid+di+'paar'+((+nr+1)/2|0))),q=+nr%2?p:[...p.slice(n),...p.slice(0,n)];o.i=shuf(q.slice(0,n),r)}
  else o.i=shuf(c.i,r).slice(0,n);return o});
 const c=cats.length,N=n*c,P={id,th,d:+di,N:th.N,s:n,cats};
 const sol=cats.map((_,k)=>k?shuf([...Array(n).keys()],r):[...Array(n).keys()]); // sol[k][person]=Position
 P.sol=sol;P.X=new Uint8Array(N*N).fill(1);for(let p=0;p<n;p++)for(let a=0;a<c;a++)for(let b=0;b<c;b++)P.X[(a*n+sol[a][p])*N+b*n+sol[b][p]]=2;
 const R=m=>r()*m|0,at=(k,p)=>k*n+sol[k][p],bag=Object.entries(D.w).flatMap(([k,w])=>Array(w).fill(k));
 const cand=()=>{const t=bag[R(bag.length)],ps=shuf([...Array(n).keys()],r),[p,q,u]=ps,ks=shuf([...Array(c).keys()],r),[a,b]=ks;
  if(t=='pos')return{t,x:[at(a,p),at(b,p)]};if(t=='neg')return{t,x:[at(a,p),at(b,q)]};
  if(t=='either'||t=='neither'){if(cats[a].name)return{t,x:[at(a,p),...shuf([at(b,t=='either'?p:u),at(b,q)],r)]};
   return{t,x:[at(a,p),...shuf([at(b,t=='either'?p:u),at(b,q)],r)]}}
  if(t=='cross'){const z=shuf([...Array(c-1).keys()].map(i=>i+1),r);return{t,x:[...shuf([at(0,p),at(0,q)],r),at(z[0],p),at(z[1],q)]}}
  const o=1,k=()=>{let z;do z=R(c);while(z==o);return z},by=[...ps].sort((x,y)=>sol[o][x]-sol[o][y]);
  if(t=='adj'){const i=R(n-1);return{t,o,x:[at(k(),by[i]),at(k(),by[i+1])]}}
  const i=R(n-1),j=i+1+R(n-1-i);return{t,o,r:r()<.5,x:[at(k(),by[i]),at(k(),by[j])]}};
 let best=null;const test=q=>{const K=new Uint8Array(N*N);deduce(P,K,q);return solved(P,K)};
 for(let tr=0;tr<5;tr++){let cl=[],pos=0,cr=0;const K=new Uint8Array(N*N);let guard=0;
  while(!solved(P,K)&&guard++<600){const q=cand();if(q.t=='pos'&&pos>=D.maxPos||q.t=='cross'&&cr>=D.maxCross)continue;const b=K.slice();deduce(P,K,[...cl,q]);
   if(K.some((v,i)=>v!=b[i])){cl.push(q);if(q.t=='pos')pos++;if(q.t=='cross')cr++}}
  if(!solved(P,K))continue;
  for(const q of shuf(cl,r).sort((a,b)=>(b.t=='pos')-(a.t=='pos'))){const l=cl.filter(x=>x!=q);if(test(l))cl=l}
  const sc=cl.length+(+di<1&&cl.length<4?5:0);if(!best||sc<best.sc)best={sc,cl}}
 P.clues=shuf(best.cl,r);P.txt=P.clues.map(talk(P).clue);return P}
