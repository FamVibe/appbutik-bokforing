# Appbutik till bokföring

Bokför intäkter från Google Play och App Store rätt, för svenska enskilda firmor och aktiebolag som använder
[Accounted](https://www.accounted.se). Byggt för Accounteds tävling Santa Claude 2026.

![Sammanställningen: nettot per betalande bolag och momsrutorna 39, 40 och 10](docs/oversikt.png)

Två delar:

- **Verktyget** (`index.html`): dra in månadsrapporten från Google Play Console eller App Store Connect. Du får
  nettot per betalande bolag, konteringen, momsrutorna och den periodiska sammanställningen, och kan lägga upp
  verifikationen i Accounted med rapporten som underlag.
- **Skillen** (`skill/app-utvecklare-appbutiker/SKILL.md`): en instruktion som lär en AI-agent att bokföra
  appbutiksintäkter, i Accounteds format för community-instruktioner.

## Kom igång

1. Ladda ner rapporten: Play Console → Ladda ned rapporter → Ekonomi → Intäktsrapporter (CSV), eller
   App Store Connect → Payments and Financial Reports (CSV).
2. Öppna verktyget och dra in filen. Vill du bara prova finns påhittade rapporter i mappen `exempel/`.
3. Lägg upp i Accounted. Inget bokförs automatiskt, allt hamnar som väntande tills du godkänner.

## Lägg upp direkt i Accounted

Öppnad i Claude med Accounted kopplat använder sidan din egen koppling. Den hittar utbetalningen bland dina
obokförda bankrader och bokar den på rätt konto. Kom pengarna till ditt privatkonto skapas en verifikation mot
eget uttag (2013) i stället. Rapportens alla rader följer med som underlag i PDF.

![Utbetalningar upplagda i Accounted och väntande på godkännande](docs/accounted.png)

Sidan använder de här verktygen i Accounted: `accounted_list_accounts`, `accounted_list_uncategorized_transactions`,
`accounted_categorize_transaction`, `accounted_create_voucher` och `accounted_upload_document`. Utan Claude, till
exempel här på GitHub Pages, kopierar du i stället en färdig text och klistrar in den hos Claude.

![En verifikation med kontering och summarad](docs/kontering.png)

<img src="docs/mobil.png" alt="Verktyget på en mobil i mörkt läge" width="300">

## Regeln i korthet

Appbutiken räknas som säljare mot konsumenten (artikel 9a i genomförandeförordning (EU) 282/2011). Du säljer en
tjänst till plattformsbolaget: Google Commerce Ltd eller Apple Distribution International i Irland ger ruta 39
och periodisk sammanställning, Apple-bolag utanför EU ger ruta 40. Nettot efter plattformens avgift är din
försäljning, och du tar inte ut svensk moms. Öppna frågor står i skillens avsnitt 9.

Det här är ett hjälpmedel, inte skatterådgivning. Stäm av mot banken och Skatteverkets regler.

## Licens

MIT
