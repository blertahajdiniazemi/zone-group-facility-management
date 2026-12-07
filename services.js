/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE GROUP FACILITY MANAGEMENT — SKEDARI I PËRMBAJTJES
   =====================================================================
   Ky është skedari që ndryshoni ju. Këtu janë numri i telefonit,
   shërbimet, sistemet teknike, llojet e objekteve dhe të gjitha
   etiketat e ndërfaqes.

   Asgjë tjetër në faqe nuk ka nevojë të preket për të ndryshuar
   përmbajtjen.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. KONTAKTI
   DISPLAY_PHONE  — ashtu si e sheh vizitori. Formatoni si të doni.
   CALL_PHONE     — ashtu si thirret. Vetëm shifra, me kod shteti.
   WHATSAPP       — vetëm shifra, pa + dhe pa hapësira.
   --------------------------------------------------------------------- */
const DISPLAY_PHONE = "+383 49 588 211";
const CALL_PHONE    = "+38349588211";
const WHATSAPP      = "38349588211";
const EMAIL         = "info@zonegroup-ks.com";

const CITY          = "Kosovë";
const LAST_UPDATED  = "Gusht 2026";

/* ---------------------------------------------------------------------
   2. ETIKETAT E NDËRFAQES
   Ndryshoni vetëm nëse doni fjalëzim tjetër në tërë faqen.
   --------------------------------------------------------------------- */
const TEXT = {
  butoniOferta:     "Kërko ofertë",
  butoniDetajet:    "Shiko detajet",
  butoniThirr:      "Telefono direkt",
  shikoDetajet:     "Shiko detajet për",
  perfshin:         "Çfarë përfshin",
  pyetjeShpeshta:   "Mirë për",
  mbyll:            "Mbyll",
  sherbime:         "shërbime",
  sherbimNjejes:    "shërbim",
  aktive:           "fusha shërbimi",
  bosh:             "Asnjë shërbim në këtë kategori. Telefononi",
  boshFund:         "dhe na tregoni çfarë ju nevojitet për objektin tuaj.",
  shtoFoto:         "SHTO FOTO",
  kerkoPerObjekt:   "Kërko ofertë për këtë shërbim"
};

/* ---------------------------------------------------------------------
   3. SHËRBIMET
   Secili bllok është një kartelë. Kopjoni një bllok nga { deri te }
   për të shtuar një shërbim të ri; fshini bllokun për ta hequr.

   category — duhet të përputhet saktësisht me një nga butonat e filtrit
              në index.html: "Mirëmbajtje", "Pastrim", "Menaxhim".
   --------------------------------------------------------------------- */
const services = [

  {
    title: "Mirëmbajtje teknike",
    category: "Mirëmbajtje",
    label: "Baza operative",
    headline: "Objekti funksional, çdo ditë.",
    summary: "Kontrolle periodike, diagnostikim dhe ndërhyrje të planifikuara që i mbajnë sistemet e objektit në punë.",
    details: "Mirëmbajtja teknike është shtylla e punës sonë. Bëjmë kontrolle të rregullta të sistemeve kryesore të objektit, evidentojmë gjendjen e tyre dhe ndërhyjmë para se një problem i vogël të kthehet në ndërprerje. Çdo ndërhyrje dokumentohet, që ju ta keni të qartë çfarë është kontrolluar, çfarë është riparuar dhe çfarë duhet ndjekur më tej.",
    scope: [
      "Kontrolle periodike të sistemeve",
      "Diagnostikim i defekteve",
      "Ndërhyrje teknike dhe riparime",
      "Zëvendësim komponentësh",
      "Koordinim me servise të specializuara",
      "Raportim teknik pas çdo ndërhyrjeje"
    ],
    good: ["Ndërtesa banimi", "Zyra", "Objekte komerciale", "Hotele"],
    image: "images/mirembajtje-teknike.svg"
  },

  {
    title: "Mirëmbajtje preventive",
    category: "Mirëmbajtje",
    label: "Sipas planit",
    headline: "Problemet parandalohen para se të bëhen ndërprerje.",
    summary: "Plan mirëmbajtjeje me inspektime, testime dhe kontrolle të caktuara në kalendar — jo vetëm kur diçka prishet.",
    details: "Mirëmbajtja preventive do të thotë se puna kryhet sipas një plani, jo sipas rastësisë. Përgatisim një kalendar kontrollesh të përshtatur për objektin tuaj dhe e ndjekim atë. Qëllimi është vazhdimësia e funksionimit dhe jetëgjatësia e pajisjeve — jo premtime numerike që nuk mund të vërtetohen.",
    scope: [
      "Inspektime sipas planit",
      "Kontrolle dhe testime teknike",
      "Pastrim teknik i pajisjeve",
      "Lubrifikim dhe rregullime",
      "Zëvendësim i pjesëve të konsumuara",
      "Evidentim i gjendjes në çdo cikël"
    ],
    good: ["Komplekse rezidenciale", "Qendra tregtare", "Klinika", "Institucione"],
    image: "images/hvac.svg"
  },

  {
    title: "Servisim dhe ndërhyrje teknike",
    category: "Mirëmbajtje",
    label: "Reagim i organizuar",
    headline: "Kur ka problem, reagimi duhet të jetë i organizuar.",
    summary: "Nga evidentimi i defektit deri te testimi pas riparimit — një rrugë e qartë, e dokumentuar, me përgjegjësi të njohur.",
    details: "Defektet ndodhin edhe në objektet më të mirëmbajtura. Ajo që bën ndryshimin është mënyra si trajtohen. Çdo kërkesë regjistrohet, merr prioritet sipas ndikimit në objekt, dhe ndiqet deri në mbyllje. Nëse puna kërkon një servis të specializuar ose të licencuar, e koordinojmë ne dhe mbetemi pika juaj e vetme e kontaktit.",
    scope: [
      "Evidentim dhe regjistrim i defektit",
      "Diagnostikim dhe përcaktim i prioritetit",
      "Planifikim i ndërhyrjes",
      "Riparim dhe testim pas ndërhyrjes",
      "Dokumentim i punës së kryer",
      "Koordinim me servise të specializuara"
    ],
    good: ["Hotele", "Restorante", "Objekte komerciale", "Depo"],
    image: "images/servisim.svg"
  },

  {
    title: "Mirëmbajtje elektrike",
    category: "Mirëmbajtje",
    label: "Rutinë dhe kontroll",
    headline: "Ndriçim dhe pajisje që punojnë pa befasi.",
    summary: "Kontroll rutinë i ndriçimit, i tabelave dhe i pajisjeve të përbashkëta, me evidentim të problemeve që kërkojnë specialist.",
    details: "Kryejmë mirëmbajtje rutinë elektrike: kontroll të ndriçimit, të tabelave dhe të pajisjeve të përbashkëta, si dhe zëvendësim komponentësh standardë. Për punë që kërkojnë licencë të specializuar, i identifikojmë, i raportojmë dhe koordinojmë me servise të licencuara — nuk i kryejmë vetë pa autorizimin përkatës.",
    scope: [
      "Kontroll dhe mirëmbajtje e ndriçimit",
      "Kontrolle vizuale të tabelave",
      "Zëvendësim i komponentëve standardë",
      "Identifikim i problemeve elektrike",
      "Mirëmbajtje e pajisjeve të përbashkëta",
      "Koordinim me elektricistë të licencuar"
    ],
    good: ["Ndërtesa banimi", "Zyra", "Parkingje", "Hapësira publike"],
    image: "images/mirembajtje-elektrike.svg"
  },

  {
    title: "Pastrim profesional",
    category: "Pastrim",
    label: "Standard i përditshëm",
    headline: "Hapësira të pastra. Standard i qëndrueshëm çdo ditë.",
    summary: "Pastrim i përditshëm dhe periodik sipas një plani të shkruar, me kontroll cilësie dhe ekip të njëjtë për objektin tuaj.",
    details: "Pastrimi te ne nuk është punë e rastit. Për çdo objekt përgatitet një plan me hapësirat, frekuencën dhe standardin e pritur, dhe puna kontrollohet përballë atij plani. Kjo është arsyeja pse rezultati duket i njëjtë të hënën dhe të premten.",
    scope: [
      "Pastrim i përditshëm dhe periodik",
      "Pastrim i zyrave dhe i hapësirave komerciale",
      "Pastrim i hapësirave të përbashkëta",
      "Pastrim i thellë sipas planit",
      "Pastrim pas punimeve",
      "Mirëmbajtje e sipërfaqeve"
    ],
    good: ["Zyra", "Qendra tregtare", "Klinika", "Shkolla"],
    image: "images/pastrim-profesional.svg"
  },

  {
    title: "Kujdes i hapësirave të përbashkëta",
    category: "Pastrim",
    label: "Përvoja e objektit",
    headline: "Çdo hapësirë ndikon në përvojën e objektit.",
    summary: "Hyrje, korridore, shkallë, ashensorë, parkingje dhe oborre — hapësirat që i sheh çdo banor dhe çdo vizitor.",
    details: "Hapësirat e përbashkëta janë përshtypja e parë e objektit dhe zakonisht të parat që lihen pas dore. Ne i trajtojmë si një njësi të vetme: pastrim, ndriçim, gjendje e sipërfaqeve dhe funksionim i pajisjeve, të ndjekura me të njëjtin plan si pjesa teknike e objektit.",
    scope: [
      "Hyrje dhe recepsione",
      "Korridore dhe shkallë",
      "Kontroll i gjendjes së ashensorëve",
      "Parkingje dhe oborre",
      "Hapësira teknike",
      "Ambienti i jashtëm"
    ],
    good: ["Komplekse rezidenciale", "Ndërtesa banimi", "Zyra", "Hotele"],
    image: "images/hapesira-te-perbashketa.svg"
  },

  {
    title: "Menaxhim i objekteve",
    category: "Menaxhim",
    label: "Pika e koordinimit",
    headline: "Një partner për funksionimin e përditshëm të objektit.",
    summary: "Koordinojmë mirëmbajtjen, pastrimin, serviset dhe kontraktorët — ju keni një numër për të gjitha.",
    details: "Në vend që të mbani lidhje veç e veç me pastruesin, elektricistin, servisin e ashensorit dhe firmën e ngrohjes, ne bëhemi pika operative e koordinimit për objektin. Ne planifikojmë, mbikëqyrim dhe raportojmë; ju merrni një bashkëbisedues dhe një pamje të qartë të gjendjes.",
    scope: [
      "Koordinim i mirëmbajtjes dhe i pastrimit",
      "Menaxhim i kërkesave për shërbim",
      "Planifikim i ndërhyrjeve",
      "Mbikëqyrje e shërbimeve në objekt",
      "Koordinim i kontraktorëve",
      "Menaxhim i hapësirave të përbashkëta"
    ],
    good: ["Komplekse rezidenciale", "Qendra tregtare", "Hotele", "Institucione"],
    image: "images/menaxhim-objektesh.svg"
  },

  {
    title: "Inspektime dhe raportim",
    category: "Menaxhim",
    label: "Transparencë",
    headline: "Më shumë transparencë për gjendjen e objektit.",
    summary: "Inspektime sipas listave të kontrollit dhe raporte periodike që tregojnë çfarë u kontrollua, çfarë u rregullua dhe çfarë vjen radhën.",
    details: "Pa raportim, mirëmbajtja është e padukshme derisa diçka prishet. Ne punojmë me lista kontrolli për çdo objekt dhe dorëzojmë raporte periodike me gjendjen, ndërhyrjet e kryera dhe rekomandimet teknike. Ku është e nevojshme, raporti shoqërohet me dokumentim fotografik.",
    scope: [
      "Inspektime sipas listave të kontrollit",
      "Evidentim i problemeve të hasura",
      "Status i ndërhyrjeve të hapura",
      "Raporte periodike të gjendjes",
      "Rekomandime teknike me prioritete",
      "Dokumentim fotografik ku është e nevojshme"
    ],
    good: ["Institucione", "Qendra tregtare", "Objekte industriale", "Zyra"],
    image: "images/inspektime-raportim.svg"
  }

];

/* ---------------------------------------------------------------------
   4. SISTEMET TEKNIKE
   Shfaqen në seksionin "Sistemet që mbulojmë".
   --------------------------------------------------------------------- */
const systems = [
  { name: "HVAC — ngrohje, ftohje, ventilim", note: "Fan coil units, filtra, pajisje mekanike, sisteme kontrolli." },
  { name: "Instalime elektrike",              note: "Ndriçim, tabela, pajisje të përbashkëta, komponentë standardë." },
  { name: "Ujë dhe sanitari",                 note: "Rrjedhje, rubineteri, nyje sanitare, kontrolle periodike." },
  { name: "Pompa dhe sisteme mekanike",       note: "Kontroll funksionimi, pastrim teknik, lubrifikim, testim." },
  { name: "Ndriçim i brendshëm dhe i jashtëm", note: "Zëvendësim burimesh, kontroll i ndezjes, gjendje e trupave." },
  { name: "Dyer dhe hyrje",                   note: "Mekanizma, mbyllës automatikë, rregullime dhe lubrifikim." }
];

/* ---------------------------------------------------------------------
   5. LLOJET E OBJEKTEVE
   --------------------------------------------------------------------- */
const buildingTypes = [
  "Ndërtesa banimi", "Komplekse rezidenciale", "Zyra", "Hotele",
  "Qendra tregtare", "Restorante", "Klinika", "Shkolla",
  "Institucione", "Objekte publike", "Depo", "Objekte industriale",
  "Parkingje", "Objekte komerciale"
];

/* ---------------------------------------------------------------------
   6. RRJEDHA E KËRKESAVE
   --------------------------------------------------------------------- */
const workflow = [
  { step: "Kërkesa",    note: "Njoftimi vjen me telefon, email ose nga ekipi në objekt." },
  { step: "Regjistrimi", note: "Kërkesa shkruhet me vend, përshkrim dhe kohë." },
  { step: "Prioriteti", note: "Vlerësohet ndikimi në funksionimin e objektit." },
  { step: "Ndërhyrja",  note: "Caktohet ekipi dhe koha; puna kryhet." },
  { step: "Kontrolli",  note: "Testohet rezultati dhe verifikohet zgjidhja." },
  { step: "Mbyllja",    note: "Dokumentohet dhe raportohet te klienti." }
];

/* ---------------------------------------------------------------------
   7. HAPAT — "Si funksionon?"
   --------------------------------------------------------------------- */
const steps = [
  { title: "Na kontaktoni",        note: "Një telefonatë ose një kërkesë ofertë është e mjaftueshme për të filluar." },
  { title: "Analizojmë nevojat",   note: "Kuptojmë llojin e objektit, madhësinë dhe çfarë ju mungon sot." },
  { title: "Inspektojmë objektin", note: "Shohim sistemet dhe hapësirat nga afër përpara se të premtojmë ndonjë gjë." },
  { title: "Përgatisim planin",    note: "Ju dorëzojmë një plan shërbimi me përfshirjen, frekuencën dhe çmimin." },
  { title: "Organizojmë punën",    note: "Caktohet ekipi, kalendari i mirëmbajtjes dhe plani i pastrimit." },
  { title: "Menaxhojmë kërkesat",  note: "Ndërhyrjet e përditshme ndiqen nga kërkesa deri në mbyllje." },
  { title: "Raportojmë gjendjen",  note: "Merrni raporte periodike me punët e kryera dhe rekomandimet." },
  { title: "Përmirësojmë planin",  note: "Plani rishikohet sipas asaj që tregon objekti me kalimin e kohës." }
];

/* ---------------------------------------------------------------------
   8. PSE ZONE FACILITY MANAGEMENT
   --------------------------------------------------------------------- */
const reasons = [
  { title: "Një pikë kontakti",      note: "Një numër për mirëmbajtjen, pastrimin dhe serviset — jo pesë firma të veçanta." },
  { title: "Mirëmbajtje e planifikuar", note: "Puna ndjek një kalendar të shkruar, jo kujtesën e askujt." },
  { title: "Reagim i organizuar",    note: "Çdo kërkesë regjistrohet, merr prioritet dhe ndiqet deri në mbyllje." },
  { title: "Ekip profesional",       note: "I njëjti ekip njeh objektin tuaj, sistemet dhe pikat e tij të dobëta." },
  { title: "Raportim periodik",      note: "E dini çfarë u kontrollua, çfarë u rregullua dhe çfarë vjen radhën." },
  { title: "Kontroll i shërbimeve",  note: "Kontraktorët e jashtëm mbikëqyren dhe verifikohen nga ne." },
  { title: "Zgjidhje sipas objektit", note: "Një klinikë nuk mirëmbahet si një depo. Plani përshtatet." },
  { title: "Vazhdimësi operative",   note: "Qëllimi është që objekti të punojë njësoj mirë çdo javë." }
];

/* ---------------------------------------------------------------------
   9. OPSIONET E FORMULARIT "Kërko ofertë"
   --------------------------------------------------------------------- */
const quoteServices = [
  "Mirëmbajtje teknike",
  "Pastrim profesional",
  "Facility Management",
  "Mirëmbajtje preventive",
  "Servisim",
  "Inspektim",
  "Mirëmbajtje HVAC",
  "Mirëmbajtje elektrike",
  "Menaxhim të hapësirave",
  "Konsultim"
];

/* ---------------------------------------------------------------------
   10. PARA / PAS
   Zëvendësoni me foto reale nga objektet tuaja kur t'i keni.
   Lërini si janë dhe seksioni tregon ilustrime, jo projekte reale.
   --------------------------------------------------------------------- */
const beforeAfter = {
  before: "images/para-nderhyrjes.svg",
  after:  "images/pas-nderhyrjes.svg",
  caption: "Ilustrim i parimit të punës — organizim i një hapësire teknike. Nuk paraqet projekt të realizuar."
};

/* --------------------------------------------------------------------- */
window.ZONE_FM = {
  DISPLAY_PHONE: DISPLAY_PHONE,
  CALL_PHONE: CALL_PHONE,
  WHATSAPP: WHATSAPP,
  EMAIL: EMAIL,
  CITY: CITY,
  LAST_UPDATED: LAST_UPDATED,
  TEXT: TEXT,
  services: services,
  systems: systems,
  buildingTypes: buildingTypes,
  workflow: workflow,
  steps: steps,
  reasons: reasons,
  quoteServices: quoteServices,
  beforeAfter: beforeAfter
};
