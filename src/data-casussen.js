// ===== Casussen per hoofdstuk (economie 4 mavo) =====
// Na de proeftoets van een hoofdstuk (of brons op alle levels) gaan de casussen open: een casus op toetsniveau met hulpstappen
// en een casus op examenniveau, en daarna echte examenopgaven over hetzelfde onderwerp (gezocht via de eindtermen, zie CASUS_EXAMEN).
// De trainer zelf staat in gedeeld/casustrainer.js; deze site gebruikt SITE.casus = {soort:'wereld'} (wereld h1 = hoofdstuk 1).
// Bedrijven, personen en getallen zijn verzonnen. Velden: zie gedeeld/casustrainer.js.
const cR=(q,a,eh,u,x)=>Object.assign({t:'reken',q,a,eh,u},x||{});
const cM=(q,goed,fout,u,x)=>Object.assign({t:'mc',q,o:[goed].concat(fout),a:0,u},x||{});
const cO=(q,pnt,model,x)=>Object.assign({t:'open',q,pnt,model},x||{});
const cK=(q,p,u,x)=>Object.assign({t:'koppel',q,p,u},x||{});

const CASUSSEN=[
// ---------------- H1 Hoe welvarend ben jij? ----------------
{id:'m1a',hfd:1,lv:'toets',ic:'📱',titel:'Noor spaart voor een telefoon',sub:'Inkomen, schaarste en keuzes',
 ctx:`Noor (16) heeft een bijbaan in de supermarkt. Ze verdient € 9 per uur en werkt 6 uur per week. Van haar ouders krijgt ze € 40 zakgeld per maand.
Noor wil een nieuwe telefoon van € 420. Ze wil ook graag mee op vakantie met vrienden, maar daar heeft ze dan geen geld meer voor.`,
 vragen:[
  cR('Bereken hoeveel Noor per maand met haar bijbaan verdient. Reken met 4 weken per maand.',216,'€','€ 9 × 6 uur = € 54 per week. € 54 × 4 = € 216 per maand.',{e:'K3.t',hint:'Eerst per week: loon per uur × aantal uren. Dan × 4.'}),
  cR('Noor spaart alleen haar loon. Hoeveel weken moet ze werken voor de telefoon? Rond af naar boven op hele weken.',8,'weken','€ 420 / € 54 = 7,8. Na 7 weken heeft ze nog te weinig, dus 8 weken.',{e:'K3.r',hint:'Deel de prijs door wat ze per week verdient.'}),
  cM('Noor moet kiezen tussen de telefoon en de vakantie. Waardoor komt dat?','Haar geld is schaars: ze kan niet alles tegelijk kopen',['De winkel heeft te weinig telefoons op voorraad','Haar behoeften worden steeds kleiner als ze ouder wordt','Telefoons worden elk jaar goedkoper door nieuwe modellen'],'Schaarste: je hebt meer behoeften dan je met je middelen (geld, tijd) kunt vervullen. Daarom moet je kiezen.',{e:'4A.1'}),
  cO('Noor kiest voor de telefoon. Leg uit wat ze daarvoor opgeeft.',1,`• Ze kan niet mee op vakantie: dat is wat ze opoffert door voor de telefoon te kiezen (1p)`,{e:'4A.1'}),
 ]},
{id:'m1b',hfd:1,lv:'examen',ic:'🛒',titel:'Wordt het gezin Jansen armer?',sub:'Prijsindex en koopkracht',
 ctx:`Het netto-inkomen van het gezin Jansen en het prijsindexcijfer:
Jaar | Prijsindexcijfer (2023 = 100) | Netto-inkomen per maand
2023 | 100 | € 3.000
2024 | 104 | € 3.090
2025 | 107 | € 3.150`,
 vragen:[
  cR('Bereken met hoeveel procent het netto-inkomen is gestegen van 2023 tot 2025.',5,'%','(€ 3.150 − € 3.000) / € 3.000 × 100% = 5%.',{e:'K3.v',tol:0.05}),
  cM('Is de koopkracht van het gezin in 2025 hoger of lager dan in 2023?','Lager, want de prijzen stegen meer dan het inkomen',['Hoger, want het inkomen is met € 150 toegenomen','Gelijk, want inkomen en prijzen stegen allebei','Hoger, want het indexcijfer ligt boven de 100'],'De prijzen stegen met 7%, het inkomen met 5%. Het gezin kan dus minder kopen: de koopkracht daalt.',{e:'V1.5'}),
  cR('Bereken het indexcijfer van de koopkracht in 2025 (2023 = 100). Rond af op één decimaal.',98.1,'','Indexcijfer inkomen = 105. Koopkracht = 105 / 107 × 100 = 98,1.',{e:'V1.5',tol:0.05,hint:'Koopkracht = indexcijfer inkomen / prijsindexcijfer × 100.'}),
  cO('Noem twee dingen die het gezin Jansen kan doen om toch evenveel te blijven kopen.',2,`• Goedkopere producten of merken kopen, of prijzen vergelijken (1p)
• Meer inkomen verdienen, bijvoorbeeld meer uren werken (1p)`,{e:'4A.6'}),
 ]},
// ---------------- H2 Geld genoeg ----------------
{id:'m2a',hfd:2,lv:'toets',ic:'🛵',titel:'Mila leent voor een scooter',sub:'Sparen en lenen',
 ctx:`Mila wil een scooter van € 2.400. Ze heeft € 600 gespaard. De rest leent ze met een persoonlijke lening.
Ze betaalt de lening terug in 24 maanden. Elke maand betaalt ze € 82 (aflossing en rente samen).`,
 vragen:[
  cR('Hoeveel geld moet Mila lenen?',1800,'€','€ 2.400 − € 600 = € 1.800.',{e:'4A.5'}),
  cR('Bereken hoeveel Mila in totaal terugbetaalt.',1968,'€','24 × € 82 = € 1.968.',{e:'4A.5',hint:'Aantal maanden × bedrag per maand.'}),
  cR('Bereken hoeveel de lening Mila kost (de rente).',168,'€','€ 1.968 − € 1.800 = € 168.',{e:'4A.5',hint:'Wat ze terugbetaalt min wat ze heeft geleend.'}),
  cM('Mila koopt ook een helm via "achteraf betalen". Waarom is dat riskant?','Je koopt makkelijk meer dan je eigenlijk kunt betalen',['Je betaalt dan altijd een hogere prijs dan in de winkel','Achteraf betalen is in Nederland verboden voor jongeren','Je krijgt het product pas na het betalen geleverd'],'Bij achteraf betalen voel je de uitgave niet meteen. Zo stapelen kleine schulden zich makkelijk op.',{e:'4A.7'}),
 ]},
{id:'m2b',hfd:2,lv:'examen',ic:'🏠',titel:'De begroting van Sem en Lotte',sub:'Huishoudbudget',
 ctx:`Sem en Lotte maken een begroting per maand:
Post | Bedrag per maand
Inkomsten: nettoloon Sem | € 2.450
Inkomsten: nettoloon Lotte | € 1.250
Inkomsten: kinderbijslag | € 120
Uitgaven: huur | € 1.150
Uitgaven: vaste lasten (energie, verzekeringen) | € 640
Uitgaven: boodschappen | € 780
Uitgaven: overige uitgaven | € 1.050`,
 vragen:[
  cR('Bereken hoeveel Sem en Lotte per maand overhouden.',200,'€','Inkomsten: € 3.820. Uitgaven: € 3.620. Over: € 200.',{e:'4A.8'}),
  cR('Bereken de huur als percentage van de inkomsten. Rond af op één decimaal.',30.1,'%','€ 1.150 / € 3.820 × 100% = 30,1%.',{e:'K3.r',tol:0.05}),
  cM('Welke uitgave is een vaste last?','De premie van de zorgverzekering',['De boodschappen bij de supermarkt','Een avondje uit eten in de stad','Nieuwe kleding voor de kinderen'],'Vaste lasten zijn elke maand ongeveer even hoog en moeilijk te veranderen, zoals huur en verzekeringen.',{e:'4A.8'}),
  cO('Lotte gaat minder werken. Haar nettoloon daalt met € 400 per maand. Leg uit wat het gezin kan doen om niet in de min te komen. Noem twee manieren.',2,`• Bezuinigen op uitgaven die je zelf kunt veranderen, zoals boodschappen of overige uitgaven (1p)
• Spaargeld gebruiken, of overstappen naar goedkopere energie of verzekeringen (1p)`,{e:'4A.8'}),
 ]},
// ---------------- H3 Ben jij ondernemend? ----------------
{id:'m3a',hfd:3,lv:'toets',ic:'🍦',titel:'Jesse en zijn ijskraam',sub:'Kosten, opbrengst en winst',
 ctx:`Jesse verkoopt ijsjes op de markt. De huur van de kraam kost € 60 per dag. Elk ijsje kost hem € 0,80 aan inkoop.
Hij verkoopt een ijsje voor € 2,50. Op een zonnige dag verkoopt hij 150 ijsjes. (Btw laten we hier weg.)`,
 vragen:[
  cR('Bereken de totale opbrengst op een zonnige dag.',375,'€','150 × € 2,50 = € 375.',{e:'5A.1',hint:'Opbrengst = aantal × prijs.'}),
  cR('Bereken de totale kosten op die dag.',180,'€','Vast: € 60. Variabel: 150 × € 0,80 = € 120. Totaal: € 180.',{e:'5A.1',hint:'Vaste kosten + variabele kosten.'}),
  cR('Bereken de winst op die dag.',195,'€','€ 375 − € 180 = € 195.',{e:'5A.1'}),
  cM('Welke kosten zijn vaste kosten voor Jesse?','De huur van de kraam',['De inkoop van het ijs','De bekertjes per ijsje','De slagroom op de ijsjes'],'Vaste kosten blijven gelijk, hoeveel je ook verkoopt. De huur betaalt Jesse ook als hij niets verkoopt.',{e:'5A.1'}),
  cR('Hoeveel ijsjes moet Jesse op een dag minstens verkopen om geen verlies te maken? Rond af naar boven.',36,'ijsjes','Per ijsje houdt hij € 2,50 − € 0,80 = € 1,70 over. € 60 / € 1,70 = 35,3, dus 36 ijsjes.',{e:'5A.1',hint:'Hoeveel verdient hij per ijsje na de inkoop? Hoeveel van die bedragen heeft hij nodig voor de huur?'}),
 ]},
{id:'m3b',hfd:3,lv:'examen',ic:'🚲',titel:'Fietsenwinkel Ruud',sub:'Btw, winst en concurrentie',
 ctx:`Ruud heeft een fietsenwinkel. Het is een eenmanszaak. Een elektrische fiets kost in zijn winkel € 847 inclusief 21% btw.
Ruud koopt deze fiets in voor € 500 (zonder btw).
Volgend jaar opent een grote fietsenketen een winkel in dezelfde straat.`,
 vragen:[
  cR('Bereken hoeveel btw er in de prijs van € 847 zit.',147,'€','Prijs zonder btw: € 847 / 1,21 = € 700. Btw: € 847 − € 700 = € 147.',{e:'5A.1'}),
  cR('Bereken hoeveel winst Ruud per fiets maakt (zonder btw).',200,'€','€ 700 − € 500 = € 200.',{e:'5A.1'}),
  cM('Wat betekent het voor Ruud dat hij een eenmanszaak heeft?','Ruud moet schulden van de zaak ook met zijn eigen geld betalen',['Ruud moet de winst van de zaak delen met de aandeelhouders','Ruud mag de zaak niet zonder toestemming van de bank verkopen','Ruud betaalt geen belasting over de winst van de zaak'],'Bij een eenmanszaak is de eigenaar met zijn privévermogen aansprakelijk voor de schulden van het bedrijf.',{e:'5A.1'}),
  cO('Leg uit wat de nieuwe fietsenketen kan doen met de prijs van fietsen in de straat.',2,`• Er komen meer aanbieders, dus meer concurrentie (1p)
• Winkels moeten dan hun prijs verlagen om klanten te houden (1p)`,{e:'5A.1'}),
 ]},
// ---------------- H4 Werk aan de winkel ----------------
{id:'m4a',hfd:4,lv:'toets',ic:'🥖',titel:'Bakkerij De Korrel',sub:'Arbeidsproductiviteit en soorten arbeid',
 ctx:`Bij bakkerij De Korrel maken 4 werknemers samen 1.200 broden per dag. Eén werknemer kneedt het deeg, één vormt de broden, één bakt en één pakt in.
De bakkerij koopt een nieuwe machine. Daarna maken dezelfde 4 werknemers 1.500 broden per dag.`,
 vragen:[
  cR('Bereken de arbeidsproductiviteit per werknemer vóór de nieuwe machine.',300,'broden','1.200 / 4 = 300 broden per werknemer per dag.',{e:'5A.2',hint:'Productie gedeeld door het aantal werknemers.'}),
  cR('Bereken met hoeveel procent de arbeidsproductiviteit stijgt door de machine.',25,'%','Na: 1.500 / 4 = 375. (375 − 300) / 300 × 100% = 25%.',{e:'K3.v'}),
  cM('Wat laat de bakkerij zien over arbeidsverdeling?','Elke werknemer doet een vast deel van het werk',['Iedere werknemer maakt zelf een heel brood','De bakker verdeelt de winst over de werknemers','Werknemers wisselen elke dag van werkgever'],'Arbeidsverdeling: het werk wordt opgesplitst in taken. Iedereen wordt goed in zijn eigen taak.',{e:'5A.2'}),
  cM('Welk werk is onbetaalde arbeid?','Opa past elke woensdag op zijn kleinkind',['Een oppas past op en krijgt € 10 per uur','Een zzp\'er bouwt een website voor een bakker','Een stagiair krijgt een stagevergoeding'],'Onbetaalde arbeid is werk waar je geen loon voor krijgt, zoals oppassen in de familie of vrijwilligerswerk.',{e:'5A.3'}),
 ]},
{id:'m4b',hfd:4,lv:'examen',ic:'🏭',titel:'Werkloos in Westdorp',sub:'Werkloosheid en omscholing',
 ctx:`In de gemeente Westdorp:
Groep | Aantal
Beroepsbevolking | 48.000
Werkzame beroepsbevolking | 45.600
Een grote fabriek in Westdorp gaat robots gebruiken. 300 werknemers verliezen hun baan. In de zorg in Westdorp zijn veel vacatures.`,
 vragen:[
  cR('Bereken het aantal werklozen in Westdorp.',2400,'','48.000 − 45.600 = 2.400.',{e:'5A.4'}),
  cR('Bereken het werkloosheidspercentage.',5,'%','2.400 / 48.000 × 100% = 5%.',{e:'5A.4',tol:0.05,hint:'Werklozen gedeeld door de beroepsbevolking.'}),
  cM('Welke soort werkloosheid ontstaat er door de robots?','Structurele werkloosheid',['Conjuncturele werkloosheid','Frictiewerkloosheid','Seizoenswerkloosheid'],'De banen verdwijnen blijvend door een verandering in de economie (techniek). Dat is structurele werkloosheid.',{e:'5A.4'}),
  cO('Leg uit hoe omscholing deze werklozen kan helpen.',2,`• Werklozen leren een nieuw beroep waar veel vraag naar is, zoals in de zorg (1p)
• Ze passen dan bij de vacatures en vinden makkelijker werk (1p)`,{e:'5A.4'}),
 ]},
// ---------------- H5 Hoe werkt de overheid? ----------------
{id:'m5a',hfd:5,lv:'toets',ic:'🏛️',titel:'De begroting van Zuidland',sub:'Ontvangsten, uitgaven en schuld',
 ctx:`De overheid van het land Zuidland maakt een begroting:
Post | Bedrag (miljard euro)
Ontvangsten | 420
Uitgaven | 440
Staatsschuld aan het begin van het jaar | 480`,
 vragen:[
  cR('Bereken het begrotingstekort in miljard euro.',20,'miljard','€ 440 − € 420 = € 20 miljard.',{e:'V1.1',hint:'Uitgaven min ontvangsten.'}),
  cR('Bereken de staatsschuld aan het eind van het jaar in miljard euro.',500,'miljard','De overheid leent het tekort: € 480 + € 20 = € 500 miljard.',{e:'V1.1'}),
  cM('Welk voorbeeld is een collectief goed?','Een dijk die het land tegen water beschermt',['Een broodje dat je bij de bakker koopt','Een abonnement op een streamingdienst','Een kaartje voor een concert in de stad'],'Een collectief goed is er voor iedereen tegelijk. Je kunt niemand uitsluiten. Daarom betaalt de overheid het.',{e:'6.1'}),
  cO('Noem een manier waarop de overheid het tekort kleiner kan maken.',1,`• De belastingen verhogen of minder geld uitgeven (1p)`,{e:'6.2'}),
 ]},
{id:'m5b',hfd:5,lv:'examen',ic:'🧾',titel:'Pieter verliest zijn baan',sub:'Sociale zekerheid',
 ctx:`Pieter verdiende € 3.000 bruto per maand. Hij verliest zijn baan en krijgt een WW-uitkering.
De eerste 2 maanden krijgt hij 75% van zijn laatste loon, daarna 70%.
In het land stijgt de werkloosheid dit jaar sterk.`,
 vragen:[
  cR('Bereken Pieters WW-uitkering in de eerste maand (bruto).',2250,'€','75% × € 3.000 = € 2.250.',{e:'6.3'}),
  cR('Bereken de WW-uitkering vanaf de derde maand (bruto).',2100,'€','70% × € 3.000 = € 2.100.',{e:'6.3'}),
  cM('Wat voor soort sociale zekerheid is de WW?','Een werknemersverzekering',['Een volksverzekering','Een sociale voorziening','Een particuliere verzekering'],'Voor de WW betalen werknemers en werkgevers premie. Alleen wie werknemer was, kan een WW-uitkering krijgen.',{e:'6.3'}),
  cM('Voor wie is de bijstand bedoeld?','Mensen die te weinig geld hebben om van te leven',['Iedereen die de AOW-leeftijd heeft bereikt','Werknemers die net hun baan hebben verloren','Ouders met kinderen jonger dan 18 jaar'],'De bijstand is een sociale voorziening: het vangnet voor wie geen ander inkomen heeft.',{e:'6.3'}),
  cO('De werkloosheid stijgt. Leg uit wat er gebeurt met de uitgaven én met de ontvangsten van de overheid.',2,`• De uitgaven stijgen: er moeten meer uitkeringen worden betaald (1p)
• De ontvangsten dalen: minder mensen werken, dus er wordt minder loonbelasting betaald (1p)`,{e:'6.2'}),
 ]},
// ---------------- H6 Iedereen betaalt belasting ----------------
{id:'m6a',hfd:6,lv:'toets',ic:'💶',titel:'Hoeveel belasting betaalt Sara?',sub:'Belastingschijven',
 ctx:`In het land Belastië geldt deze inkomstenbelasting:
Belastbaar inkomen | Tarief
Tot € 38.000 | 36%
Boven € 38.000 | 49%
Sara heeft een belastbaar inkomen van € 50.000 per jaar.`,
 vragen:[
  cR('Bereken hoeveel belasting Sara betaalt over de eerste € 38.000.',13680,'€','36% × € 38.000 = € 13.680.',{e:'V1.2'}),
  cR('Bereken hoeveel belasting Sara betaalt over het deel boven € 38.000.',5880,'€','€ 50.000 − € 38.000 = € 12.000. 49% × € 12.000 = € 5.880.',{e:'V1.2',hint:'Eerst: welk deel van haar inkomen valt in de tweede schijf?'}),
  cR('Bereken Sara\'s gemiddelde belastingtarief. Rond af op één decimaal.',39.1,'%','Totaal € 13.680 + € 5.880 = € 19.560. € 19.560 / € 50.000 × 100% = 39,1%.',{e:'V1.2',tol:0.05,hint:'Totale belasting gedeeld door het hele inkomen.'}),
  cM('Het tarief stijgt als je meer verdient. Wat betekent dat?','Wie meer verdient, betaalt een groter deel van het inkomen',['Iedereen betaalt hetzelfde bedrag aan belasting per jaar','Wie meer verdient, betaalt een kleiner deel van het inkomen','Alleen mensen met een eigen bedrijf betalen belasting'],'Een progressief tarief: hogere inkomens betalen een groter percentage. Zo worden de inkomensverschillen kleiner.',{e:'V1.3'}),
 ]},
{id:'m6b',hfd:6,lv:'examen',ic:'⚖️',titel:'Hoe eerlijk is de verdeling?',sub:'Inkomensverschillen',
 ctx:`De inkomensverdeling in een land:
Groep huishoudens | Deel van alle huishoudens | Deel van het totale inkomen
Laagste inkomens | 20% | 7%
Hoogste inkomens | 20% | 38%
De regering wil de huurtoeslag verhogen.`,
 vragen:[
  cR('Hoeveel keer zo groot is het deel van het inkomen van de hoogste groep als dat van de laagste groep? Rond af op één decimaal.',5.4,'keer','38 / 7 = 5,4.',{e:'V1.3',tol:0.05}),
  cM('Wat is nivellering?','Inkomensverschillen worden kleiner gemaakt',['Inkomensverschillen worden groter gemaakt','Alle inkomens stijgen met hetzelfde bedrag','De overheid verlaagt alle uitkeringen'],'Nivelleren = de verschillen tussen hoge en lage inkomens kleiner maken, bijvoorbeeld met belastingen en toeslagen.',{e:'V1.3'}),
  cO('Leg uit hoe een hogere huurtoeslag de inkomensverschillen kleiner maakt.',2,`• Alleen huishoudens met een laag inkomen krijgen huurtoeslag (1p)
• Hun besteedbaar inkomen stijgt, terwijl dat van hoge inkomens gelijk blijft (1p)`,{e:'V1.3'}),
  cM('Welke belasting is een indirecte belasting?','Btw',['Loonbelasting','Inkomstenbelasting','Vennootschapsbelasting'],'Btw betaal je via de prijs van een product. De winkel draagt het af aan de overheid. Dat is indirect.',{e:'V1.2'}),
 ]},
// ---------------- H7 Nederland en het buitenland ----------------
{id:'m7a',hfd:7,lv:'toets',ic:'🚢',titel:'Nederland handelsland',sub:'Import, export en wederuitvoer',
 ctx:`Gegevens over de handel van Nederland in één jaar:
Post | Bedrag (miljard euro)
Export | 650
Import | 590
Een kwart van de Nederlandse export gaat naar Duitsland.`,
 vragen:[
  cR('Bereken het verschil tussen export en import in miljard euro.',60,'miljard','€ 650 − € 590 = € 60 miljard.',{e:'7.1'}),
  cR('Bereken de export naar Duitsland in miljard euro.',162.5,'miljard','25% × € 650 = € 162,5 miljard.',{e:'K3.r',tol:0.05,hint:'Een kwart = 25%.'}),
  cM('Wat is wederuitvoer?','Goederen die Nederland invoert en zonder bewerking weer uitvoert',['Goederen die in Nederland gemaakt en hier ook verkocht worden','Goederen die Nederland invoert en hier zelf helemaal opmaakt','Goederen die Nederland uitvoert en later weer terugkoopt'],'Bij wederuitvoer komen goederen binnen (bijvoorbeeld via Rotterdam) en gaan ze bijna meteen door naar een ander land.',{e:'7.1'}),
  cO('Duitsland krijgt een recessie en koopt minder. Leg uit wat dit doet met de werkgelegenheid in Nederland.',1,`• Nederlandse bedrijven verkopen minder aan Duitsland, dus ze hebben minder werknemers nodig: de werkgelegenheid daalt (1p)`,{e:'7.1'}),
 ]},
{id:'m7b',hfd:7,lv:'examen',ic:'💱',titel:'Tom gaat naar Amerika',sub:'Euro, EU en wisselkoers',
 ctx:`Tom reist naar de Verenigde Staten. Hij boekt een hotel van $ 132 per nacht. De wisselkoers is: € 1 = $ 1,10.
Een maand later is de wisselkoers: € 1 = $ 1,00.`,
 vragen:[
  cR('Bereken hoeveel euro één nacht in het hotel kost bij de eerste wisselkoers.',120,'€','$ 132 / 1,10 = € 120.',{e:'7.2',hint:'Je hebt dollars en wilt euro\'s: deel door de koers.'}),
  cR('Hoeveel euro duurder is een nacht bij de nieuwe wisselkoers?',12,'€','Nu: $ 132 / 1,00 = € 132. € 132 − € 120 = € 12 duurder.',{e:'7.2'}),
  cM('Wat is een voordeel van de euro als je binnen de eurozone reist?','Je hoeft geen geld te wisselen als je in de eurozone reist',['Alle producten kosten in elk euroland precies hetzelfde','Je betaalt in de eurozone nooit meer btw dan 9 procent','Bedrijven mogen alleen nog binnen de eurozone verkopen'],'Met één munt hoef je niet te wisselen, betaal je geen wisselkosten en kun je prijzen makkelijk vergelijken.',{e:'7.2'}),
  cM('Welk voorbeeld past bij het vrije verkeer van personen in de EU?','Een Pool mag zonder werkvergunning in Nederland werken',['Een Amerikaan mag zonder visum altijd in de EU blijven','Elk EU-land moet dezelfde belastingtarieven gebruiken','Producten uit China komen zonder invoerrechten de EU in'],'Inwoners van EU-landen mogen in elk EU-land wonen en werken.',{e:'7.2'}),
  cO('De dollar wordt duurder. Leg uit waarom dat goed is voor Nederlandse bedrijven die naar Amerika exporteren.',2,`• Voor Amerikanen worden Nederlandse producten goedkoper in dollars (1p)
• Ze kopen dan meer, dus de export naar Amerika stijgt (1p)`,{e:'7.2'}),
 ]},
// ---------------- H8 Ontwikkelingslanden ----------------
{id:'m8a',hfd:8,lv:'toets',ic:'🌍',titel:'Nederland en Malawi',sub:'Verschillen in welvaart',
 ctx:`Twee landen vergeleken:
Land | Bbp per inwoner (dollar) | Levensverwachting (jaar) | Kinderen op de basisschool
Nederland | 62.000 | 82 | 99%
Malawi | 600 | 63 | 75%`,
 vragen:[
  cR('Hoeveel keer zo groot is het bbp per inwoner in Nederland als in Malawi? Rond af op een heel getal.',103,'keer','62.000 / 600 = 103.',{e:'7.3',tol:0.5}),
  cM('Welk kenmerk past bij een ontwikkelingsland?','Een groot deel van de bevolking werkt in de landbouw',['De meeste mensen werken in de dienstensector','Bijna alle kinderen gaan naar een universiteit','De bevolking groeit niet of wordt kleiner'],'In ontwikkelingslanden werken veel mensen in de landbouw, vaak voor eigen gebruik. De bevolking groeit snel.',{e:'7.3'}),
  cO('Leg uit hoe beter onderwijs kan helpen om de vicieuze cirkel van armoede te doorbreken.',2,`• Mensen met een betere opleiding kunnen productiever werken of beter betaald werk vinden (1p)
• Met een hoger inkomen kunnen ze meer uitgeven aan eten, zorg en onderwijs voor hun kinderen (1p)`,{e:'7.4'}),
 ]},
{id:'m8b',hfd:8,lv:'examen',ic:'☕',titel:'Koffie uit Ethiopië',sub:'Hulp en eerlijke handel',
 ctx:`Abebe is koffieboer in Ethiopië. Hij verkoopt 1.500 kilo koffie per jaar voor € 2,00 per kilo.
Als hij meedoet met een fairtrade-keurmerk, krijgt hij minstens € 2,60 per kilo.`,
 vragen:[
  cR('Bereken hoeveel euro Abebe per jaar meer verdient met fairtrade.',900,'€','1.500 × (€ 2,60 − € 2,00) = € 900.',{e:'7.5',hint:'Verschil per kilo × aantal kilo.'}),
  cK('Koppel elk voorbeeld aan de soort hulp.',[['Na een aardbeving stuurt Nederland tenten en water','Noodhulp'],['Een bank leent een boerin geld voor een waterpomp','Microkrediet'],['Nederland betaalt mee aan nieuwe scholen','Structurele hulp']],'Noodhulp helpt direct na een ramp. Een microkrediet is een kleine lening om zelf iets op te bouwen. Structurele hulp verbetert het land op lange termijn.',{e:'7.5'}),
  cM('De EU schaft de invoerrechten op koffie af. Waarom helpt dat ontwikkelingslanden?','Hun koffie wordt goedkoper in de EU, dus ze verkopen meer',['Ze krijgen dan meer geld als gift van de Europese Unie','Ze hoeven dan zelf geen belasting meer te heffen','Hun munt wordt dan meteen evenveel waard als de euro'],'Zonder invoerrechten is hun product goedkoper in de EU. Ze kunnen dan meer exporteren en verdienen meer.',{e:'7.4'}),
  cO('Noem een voordeel en een nadeel van voedselhulp op lange termijn.',2,`• Voordeel: mensen hebben direct genoeg te eten (1p)
• Nadeel: boeren in het land verkopen minder, of het land wordt afhankelijk van hulp (1p)`,{e:'7.5'}),
 ]},
];

// echte examenopgaven per hoofdstuk: regex op de eindtermcode (en de tekst) van de examenvragen
const CASUS_EXAMEN = {
  1:'^(4A\\.[1-3]|V1\\.5)\\b', 2:'^4A\\.[4-8]\\b', 3:'^5A\\.1\\b', 4:'^5A\\.[2-4]\\b',
  5:'^(6\\.[1-3]|V1\\.1)\\b', 6:'^V1\\.[23]\\b', 7:'^7\\.[12]\\b', 8:'^7\\.[3-5]\\b'
};
