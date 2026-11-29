// ===== Verbeterde versies van vragen =====
// Sleutel = id van de oude vraag. De nieuwe versie vervangt de oude overal en krijgt een eigen id (oud id + '~2'),
// zodat de cijfers van de nieuwe versie opnieuw beginnen. Velden zoals in de gewone vragen (t, q, o, a, u, p ...).
// Voorbeeld:
// 'D.h3.1.m02': { id:'D.h3.1.m02~2', t:'mc', q:'…', o:['goed','fout','fout','fout'], a:0, u:'uitleg' },
const VERBETERD = {
  // 29-11-2026 doorgevoerd na de analyse (Claude Doc "Vraagkwaliteit: analyse en voorstellen")
  'h5.1.02': { id:'h5.1.02~2', t:'koppel', q:'Koppel de voorziening aan de reden waarom de overheid hem regelt.',
    p:[['Straatverlichting','Je kunt niemand uitsluiten, dus niemand betaalt vrijwillig'],['Politie en leger','Alleen de overheid mag geweld gebruiken'],['Rechtspraak','Moet onafhankelijk en eerlijk zijn'],['Onderwijs','Moet betaalbaar blijven voor iedereen']],
    u:'Straatverlichting is een collectief goed: iedereen profiteert, ook wie niet betaalt.' },
  'h5.4.09': { id:'h5.4.09~2', t:'mc', q:'Wie keurt de rijksbegroting goed?',
    o:['De Tweede en Eerste Kamer','De regering','De gemeente','De ECB'], a:0,
    u:'De regering maakt de begroting. De Tweede en Eerste Kamer (samen het parlement) keuren hem goed en controleren de regering.' },
  'h5.3.04': { id:'h5.3.04~2', t:'mc', q:'Wat is de bijstand?',
    o:['Een sociale voorziening','Een werknemersverzekering','Een volksverzekering','Een particuliere verzekering'], a:0,
    u:'De bijstand is een sociale voorziening. Ook iemand die nooit premie betaalde kan hem krijgen.' },
  'h5.x.06': { id:'h5.x.06~2', t:'mc', q:'Waar gaat de 3%-norm van de EU over?',
    o:['Het begrotingstekort','De staatsschuld','De inflatie','De werkloosheid'], a:0,
    u:'Het begrotingstekort mag niet hoger zijn dan 3% van het bbp. De 60%-norm gaat over de staatsschuld.' },
  'h5.x.23': { id:'h5.x.23~2', t:'mc', q:'Welk voorbeeld is een individueel goed van de overheid?',
    o:['Een paspoort','Een dijk','De politie','Straatverlichting'], a:0,
    u:'Een paspoort krijg alleen jij en je betaalt ervoor: een individueel goed. Een dijk beschermt iedereen en je kunt niemand uitsluiten: een collectief goed.' },
};
