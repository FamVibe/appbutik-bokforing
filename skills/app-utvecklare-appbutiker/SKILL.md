---
name: app-utvecklare-appbutiker
description: Bokför intäkter från Google Play, App Store och AdMob rätt. Appbutiken räknas som säljare mot konsumenten, så utvecklaren säljer till plattformsbolaget. Delar upp utbetalningen per betalande bolag (ruta 39 och periodisk sammanställning, eller ruta 40), bokför nettot utan omvänd moms på avgiften, hanterar underlag, självfaktura, valuta, kontant- och faktureringsmetoden, externa betalningar efter DMA och utvecklarens egna kostnader. Använd när bankrader eller underlag nämner Google Play, Google Payment, Google Commerce, AdMob, App Store Connect eller Apple Distribution International.
title: App-utvecklare med intäkter från Google Play och App Store
kind: knowledge
author: XRay89
industries: [software-saas-ai]
language: sv
---

# App-utvecklare: intäkter från Google Play och App Store

## 1. När skillen ska användas

Ladda den här skillen när företaget (enskild firma eller AB) får pengar från en appbutik: betalda appar,
köp i appar, prenumerationer eller annonser i appen. Typiska tecken:

- Bankrader från Google (Google Payment, Google Commerce, Google Ireland) eller Apple (Apple Distribution
  International, Apple Inc.), ofta en gång i månaden och i varierande valuta.
- Underlag i form av Earnings report / Payout report från Play Console eller Payments and Financial Reports
  från App Store Connect.
- Kostnader för Apple Developer Program, Play Console-registrering, Firebase eller Google Cloud.

Skillen beskriver bara det som är speciellt för appbutiker. För allmän moms, se `swedish-vat`.
För vanlig kontering, se `swedish-daily-bookkeeping`. För SaaS med egen fakturering, se
`software-saas-ai`.

## 2. Grundregeln: du säljer till plattformen, inte till slutkunden

Det här är den viktigaste punkten och den som oftast blir fel.

En app, ett köp i appen eller en prenumeration är en **elektronisk tjänst** i momshänseende. När den säljs
via en portal som Google Play eller App Store gäller presumtionen i **artikel 9a i rådets
genomförandeförordning (EU) nr 282/2011**: plattformen anses agera i eget namn. Skatteverket beskriver det i
Rättslig vägledning (tidigare ställningstagandet dnr 131 664810-14/111, som inte längre tillämpas men vars
innehåll finns kvar i Rättslig vägledning): när en app säljs till en privatperson i Sverige eller ett annat
EU-land via en marknadsplats är det normalt marknadsplatsen som är skattskyldig mot köparen, och
**utvecklaren anses ha sålt tjänsten till marknadsplatsen**.

Följder för den svenska utvecklaren:

1. **Ingen svensk moms** på försäljningen till plattformen, och **ingen OSS** för appbutiksförsäljningen.
   Plattformen tar ut och betalar konsumentmomsen i varje land.
2. Försäljningen är en **B2B-tjänst till ett utländskt bolag**. Den beskattas där köparen (plattformsbolaget)
   är etablerad (ML 6 kap. 33 §, artikel 44 i direktiv 2006/112/EG).
3. Vilken ruta i momsdeklarationen beror på **vilket bolag som betalar**, se avsnitt 3.

Vanliga fel som ska rättas:

- Bokföra utbetalningen som svensk försäljning med 25 % moms (3001/2611). Fel.
- Bokföra den som momsfri utan att redovisa den i deklarationen alls. Fel, den ska in i ruta 39 eller 40.
- Registrera sig för OSS för appbutiksförsäljning. Onödigt, plattformen är säljare mot konsumenten.
- Tillämpa Skatteverkets gamla ställningstagande från 2011-06-16 (dnr 131 427715-11/111) om att utvecklaren
  själv säljer till konsumenten. Det gällde före 2015 och har ersatts av presumtionen ovan.

## 3. Dela upp utbetalningen per betalande bolag

### 3.1 Google Play

Enligt Google Play Developer Distribution Agreement punkt 3.4 är Google **merchant of record som utvecklarens
agent** för användare i de länder Google listar (bland dem alla EU-länder och Storbritannien). För övriga
användare är **utvecklaren själv merchant of record**. Google Play säljs i EU av **Google Commerce Limited**,
70 Sir John Rogerson's Quay, Dublin 2, Irland, irländskt momsnummer **IE9825613N** (enligt Googles egen
supportsida "About Google Play").

| Del av intäkten | Köpare enligt momsreglerna | Konto | Momsruta | Periodisk sammanställning |
|---|---|---|---|---|
| Försäljning där Google är merchant of record (alla EU/EES-länder, UK och övriga listade länder) | Google Commerce Ltd (IE) | 3308 | 39 | Ja, IE9825613N |
| Försäljning där utvecklaren är merchant of record (länder utanför Googles lista) | Konsument utanför EU | 3305 | 40 | Nej |
| AdMob/AdSense-intäkter (annonsplats i appen) | Google Ireland Ltd (IE) | 3308 | 39 | Ja, Google Ireland Ltd:s momsnummer från utbetalningsunderlaget, kontrollerat i VIES |

På bankraden står oftast **Google Payment Ireland Limited** som avsändare. Det är Googles betalningsförmedlare,
inte köparen. Den som ska stå i den periodiska sammanställningen är Google Commerce Ltd.

Om earnings-rapporten inte går att dela upp per land: behandla hela Google Play-utbetalningen som försäljning
till Google Commerce Ltd (ruta 39) och notera valet i verifikationens anteckning. Skatten blir densamma (ingen
svensk moms i något fall), det som påverkas är beloppet i ruta 39/40 och den periodiska sammanställningen.

### 3.2 App Store

Apple utser **Apple Distribution International Ltd (ADI)**, Irland, till utvecklarens **kommissionär** för
de flesta regioner, däribland alla EU-länder (Schedule 2, Exhibit A). I några regioner är ett annat
Apple-bolag kommissionär eller agent. Apples sida "Apple legal entities" i App Store Connect visar vilket bolag
som betalar ut per valuta:

| Valuta i Apples betalningsrapport | Betalande bolag | Konto | Momsruta | PS |
|---|---|---|---|---|
| EUR, SEK, DKK, NOK, GBP, CHF, PLN, CZK, HUF, RON med flera, samt USD "Rest of world" | Apple Distribution International Ltd (IE) | 3308 | 39 | Ja, ADI:s irländska momsnummer från Apples underlag, kontrollerat i VIES |
| USD (Americas) | Apple Inc. (USA) | 3305 | 40 | Nej |
| CAD | Apple Canada, Inc. | 3305 | 40 | Nej |
| AUD, NZD | Apple Pty Ltd. | 3305 | 40 | Nej |
| JPY | iTunes KK | 3305 | 40 | Nej |
| KRW, USD (South Asia and Pacific) | Apple Services Pte. Ltd. | 3305 | 40 | Nej |
| BRL, MXN, CLP, COP, PEN, USD (Latin America) | Apple Services LATAM LLC | 3305 | 40 | Nej |

Det enklaste underlaget är Apples betalningssammanställning (Payments and Financial Reports, exporterad
som CSV). Den har en rad per region och valuta med "Proceeds" redan omräknat till kontots valuta, så
SEK-beloppen kan bokföras direkt. Apple betalar ut en klumpsumma men skickar en rapport per region. Dela upp verifikationen på raderna i
rapporten, inte på bankraden.

### 3.3 Momsnummer: hitta aldrig på

Ange bara ett momsnummer som står i plattformens eget underlag eller på dess officiella sida, och kontrollera
det i VIES. Spara VIES-kontrollen som underlag (säljaren har bevisbördan för att köparen är en
beskattningsbar person). Om numret saknas: fråga användaren och lämna posten öppen hellre än att gissa.

## 4. Nettobokföring: plattformens avgift är inte en inköpt tjänst

Google och Apple behåller en avgift (service fee/commission, i dag oftast 10 till 30 % beroende på program,
intäktsnivå och prenumerationsår; Google ändrade sin avgiftsmodell i EES från 30 juni 2026). Eftersom
plattformen enligt presumtionen **köper** tjänsten av utvecklaren och säljer den vidare i eget namn, är
utvecklarens försäljningspris det plattformen betalar, alltså **nettot**.

- Bokför intäkten med **nettobeloppet** (det som rapporten anger som "earnings"/"proceeds").
- Bokför **inte** avgiften som en kostnad med omvänd moms (4535/2614/2645). Det blåser upp omsättningen och
  momsdeklarationen utan att vara rätt.
- Moms som plattformen tagit ut av konsumenten och återbetalningar (refunds) ligger redan i nettot.

Undantag, se avsnitt 7: när utvecklaren säljer **utanför** plattformens betalsystem (external offers,
alternativ fakturering, länk till webbköp) är utvecklaren själv säljare, och plattformen fakturerar en avgift
i efterhand. Den avgiften är en inköpt tjänst.

## 5. Kontering

### 5.1 Konton

| Konto | Användning |
|---|---|
| 3308 Försäljning tjänster till annat EU-land | Netto från Google Commerce Ltd, ADI och Google Ireland (AdMob) |
| 3305 Försäljning tjänster till land utanför EU | Netto från Apple Inc., Apple Pty, iTunes KK m.fl. och Google-försäljning där utvecklaren är merchant of record |
| 1510 Kundfordringar (eller 1580/1680 enligt bolagets kontoplan) | Intjänad men ej utbetald försäljning vid faktureringsmetoden och vid bokslut |
| 3960 / 7960 Valutakursvinster / -förluster på fordringar och skulder av rörelsekaraktär | Skillnad mellan bokförd kurs och kurs vid utbetalning |
| 1930 Företagskonto | Utbetalningen |

Kontrollera kontoplanen först (`accounted_list_accounts`). En förenklad kontoplan har ofta 3308 men saknar
3305. Saknas ett konto: föreslå det med BAS-namnet och skapa det med `accounted_create_account` först när
användaren har sagt ja. Bokför aldrig utlandsförsäljning på 3001 eller 3100 i brist på rätt konto.

### 5.2 Faktureringsmetoden (AB, och EF som valt den)

Vid månadens slut, när rapporten finns (Google: earnings för månaden; Apple: fiscal month):

```
Debet  1510  Kundfordran Google Commerce Ltd       1 234,00
Kredit 3308  Försäljning tjänster till annat EU-land       1 234,00
```

Omräkna utländsk valuta till Riksbankens eller ECB:s kurs på transaktions-/rapportdagen.

När pengarna kommer (Google ungefär den 15:e månaden efter, Apple ungefär 33 dagar efter Apples fiscal
month):

```
Debet  1930  Företagskonto                         1 228,50
Debet  7960  Valutakursförlust                         5,50
Kredit 1510  Kundfordran Google Commerce Ltd               1 234,00
```

### 5.3 Kontantmetoden (bokslutsmetoden, vanligt för enskild firma)

Bokför när pengarna kommer, uppdelat per bolag och ruta enligt rapporten:

```
Debet  1930  Företagskonto                         1 850,00
Kredit 3308  Försäljning EU (ADI, EUR-regioner)            1 400,00
Kredit 3305  Försäljning utanför EU (Apple Inc., USD)        450,00
```

Vid räkenskapsårets slut ska intjänade men ej utbetalda belopp (december års intäkter som betalas ut i
januari) bokas upp som fordran, precis som andra obetalda kundfordringar.

Se avsnitt 9, öppen fråga 1, om vilken period ruta 39 och den periodiska sammanställningen ska avse.

## 6. Underlag och faktura

- **Verifikation**: plattformens månadsrapport är underlaget. Bankraden ensam räcker inte.
  Accounted tar bara emot PDF och bilder som underlag, men Googles intäktsrapport och Apples rapporter är CSV- eller
  textfiler. Gör då en PDF av rapporten: verktyget Appbutik till bokföring
  (https://famvibe.github.io/appbutik-bokforing/) gör det automatiskt, eller be användaren spara rapporten eller
  betalningssidan som PDF. Ladda upp PDF:en (`accounted_upload_document`) och koppla den till verifikationen
  (`inbox_item_id` på `accounted_create_voucher`, `document_id` på `accounted_categorize_transaction`, eller
  `accounted_link_document_to_voucher` efteråt). Spara också originalfilen, eftersom den är den ursprungliga
  handlingen.
- **Faktura till plattformen**: vid försäljning av tjänster till en beskattningsbar person i ett annat EU-land,
  där köparen är betalningsskyldig, gäller faktureringsskyldighet (ML 17 kap.). Om plattformen inte utfärdar en
  självfaktura (self-billing invoice) som uppfyller kraven: upprätta en egen månadsfaktura till Google Commerce
  Ltd respektive ADI på rapportens nettobelopp, utan moms, med köparens momsnummer, ditt eget momsnummer och
  texten **"Omvänd betalningsskyldighet / Reverse charge"**. Fakturan skickas inte nödvändigtvis till
  plattformen, men den ska finnas i bokföringen. Kontrollera först om underlaget från plattformen redan
  innehåller en självfaktura (se öppen fråga 2).
- **Arkivering**: spara rapporterna i sju år enligt BFL 7 kap. 2 §. Ladda ner dem varje månad; konsolerna
  sparar inte allt för evigt.

## 7. Specialfall

### 7.1 Externa betalningar och alternativ fakturering (DMA)

I EES kan utvecklare sälja via egen betallösning eller länka till webbköp. Då gäller:

- Utvecklaren är **själv säljare till konsumenten**. Försäljning till konsumenter i andra EU-länder är
  elektroniska tjänster B2C: svensk moms under tröskeln 99 680 kr per år, därefter OSS (se
  `swedish-vat` och `software-saas-ai`). Försäljning till svenska konsumenter: 25 % moms.
- Plattformens avgift för externa transaktioner faktureras i efterhand (Google fakturerar månadsvis enligt
  sina External Offers-villkor). Det är ett **inköp av tjänst från annat EU-land**: 4535 (eller 6570/6590
  enligt kontoplan) debet, 2614 kredit 25 %, 2645 debet 25 %. Momsruta 21, 30 och 48.

### 7.2 Utvecklarens egna kostnader

- Apple Developer Program (årsavgift), Play Console-registrering (engångsavgift), Firebase, Google Cloud,
  App Store-annonser: läs fakturafoten. Säljare i annat EU-land utan moms på fakturan: omvänd moms, konto 4535,
  ruta 21/30/48. Säljare utanför EU: konto 4531, ruta 22/30/48.
- Om plattformen tagit ut **utländsk moms** (t.ex. irländsk 23 %) för att företagets momsnummer saknas i kontot:
  den är inte avdragsgill i Sverige. Kostnadsför hela beloppet, lägg in momsnumret i kontot och begär rättelse.

### 7.3 Återbetalningar och chargebacks

Dras normalt av i nästa månads rapport. Bokför nettot; ingen separat kreditering behövs om rapporten redan
nettar. Om en månad blir negativ (mer återbetalningar än försäljning) bokas en minskning av 3308/3305.

### 7.4 Gratisapp utan intäkter

Ingen försäljning att bokföra. Kostnaderna (utvecklarkonto, verktyg) kan vara avdragsgilla om verksamheten
bedrivs med vinstsyfte; i enskild firma är det en bedömning av om det är näringsverksamhet eller hobby.
Flagga för användaren, avgör inte själv.

### 7.5 Momsregistrering

Skatteverket anger att ett företag måste momsregistrera sig om det säljer tjänster till andra EU-länder som
innebär att det ska lämna periodisk sammanställning. Det gäller även om företaget annars ligger under
omsättningsgränsen på 120 000 kr, eftersom den gränsen avser försäljning i Sverige. En enskild firma som
bara har appbutiksintäkter från Irland ska alltså vara momsregistrerad. Kontrollera registreringen innan
första deklarationen.

### 7.6 Inkomstskatt och amerikansk källskatt

Apple och Google ber om skatteformulär (W-8BEN för enskild näringsidkare, W-8BEN-E för AB). Fyll i dem för
att få avtalsskydd enligt skatteavtalet mellan Sverige och USA. Om amerikansk skatt ändå hållits inne:
bokför bruttointäkten, den innehållna skatten separat, och flagga för användaren att avräkning av utländsk
skatt kan begäras i deklarationen. Ge ingen procentsats utan att kontrollera.

## 8. Arbetsflöde i Accounted

1. `accounted_list_uncategorized_transactions`: hitta bankrader från Google och Apple. Kontrollera samtidigt
   att 3308, 3305, 3960 och 7960 finns i kontoplanen (avsnitt 5.1).
2. Be användaren om månadens rapporter (Play Console: Download reports → Financial; App Store Connect:
   Payments and Financial Reports), eller leta i inkorgen med `accounted_list_inbox_items`.
3. Dela upp beloppet per betalande bolag och konto enligt avsnitt 3. Visa uppdelningen för användaren i en
   tabell innan något bokförs.
4. Gör en PDF av rapporten om den är CSV (se avsnitt 6), ladda upp den och skapa verifikationen med
   `accounted_create_voucher` (eller kategorisera bankraden) med underlaget kopplat. Allt stagas för godkännande;
   bokför inte utan användarens ja.
5. Spara fakta som återkommer med `accounted_remember_fact`, t.ex. "Utbetalningar från Google Payment avser
   Google Play, köpare Google Commerce Ltd IE9825613N, konto 3308".
6. Vid momsdeklarationen: kontrollera med `accounted_get_vat_report` att 3308 hamnar i ruta 39 och 3305 i
   ruta 40, och påminn om den periodiska sammanställningen för ruta 39-beloppen.

## 9. Öppna frågor (flagga för mänsklig granskning)

1. **Period för ruta 39 och periodisk sammanställning vid kontantmetoden.** Försäljning av tjänster till andra
   EU-länder kan behöva redovisas i den period tjänsten tillhandahålls, inte när betalningen kommer. Kontrollera
   mot `swedish-vat` eller Skatteverket innan första deklarationen.
2. **Självfaktura.** Det är oklart om Googles och Apples månadsunderlag räknas som självfaktura enligt ML 17
   kap. Tills det är bekräftat: upprätta egen faktura enligt avsnitt 6.
3. **Google-försäljning utanför EU där Google är merchant of record.** Presumtionen i artikel 9a talar för att
   även den försäljningen görs till Google Commerce Ltd (ruta 39). Om rapporten visar ett annat Google-bolag
   (t.ex. Google Asia Pacific Pte, Singapore) som köpare: ruta 40.
4. **Avgiftsnivåer** ändras ofta (Google 2026, Apple efter DMA). De påverkar bara nettobeloppet, inte
   konteringen. Ange aldrig en procentsats som fakta utan att läsa aktuell rapport.

## Källor

- Rådets genomförandeförordning (EU) nr 282/2011, artikel 9a.
- Skatteverket, Rättslig vägledning: elektroniska tjänster via marknadsplatser och förmedlare (innehållet från
  ställningstagande dnr 131 664810-14/111).
- Mervärdesskattelagen (2023:200) 6 kap. 33 § och 17 kap.
- Skatteverket: "Sälja tjänster till andra EU-länder" (fält 39), "Sälja tjänster till länder utanför EU"
  (fält 40), "Periodisk sammanställning för varor och tjänster" och "Registrera ditt företag för moms".
- Google Play Developer Distribution Agreement, punkt 3.4; Google Play Help "About Google Play" (Google
  Commerce Limited, momsnummer).
- Apple Developer Program License Agreement, Schedule 2 Exhibit A (svensk översättning); App Store Connect
  Help "Apple legal entities".
