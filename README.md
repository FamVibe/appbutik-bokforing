# Appbutik till bokföring

Bokför intäkter från Google Play och App Store rätt, för svenska enskilda firmor och aktiebolag.
Byggt för Accounteds tävling Santa Claude 2026.

Två delar:

- **Verktyget** (`index.html`): dra in månadsrapporten från Google Play Console eller App Store Connect och få
  nettot per betalande bolag, konteringen, momsrutorna (39/40) och den periodiska sammanställningen, plus en
  färdig text att ge Claude med Accounted kopplat. Filen läses bara i webbläsaren och skickas ingenstans.
- **Skillen** (`skill/app-utvecklare-appbutiker/SKILL.md`): instruktion som lär en AI-agent att bokföra
  appbutiksintäkter, i Accounteds community-format.

## Kom igång

1. Ladda ner rapporten: Play Console → Ladda ned rapporter → Ekonomi → Intäktsrapporter (CSV), eller
   App Store Connect → Payments and Financial Reports (CSV).
2. Öppna verktyget (GitHub Pages-länken eller `index.html` lokalt) och dra in filen. "Visa exempel" visar påhittad data.
3. Lägg upp i Accounted på ett av två sätt. Inget bokförs automatiskt, allt hamnar som väntande för ditt godkännande.
   - **Direkt från sidan:** be Claude publicera `index.html` som en artifact med din Accounted-koppling (verktygen
     `accounted_list_accounts`, `accounted_list_uncategorized_transactions`, `accounted_categorize_transaction` och
     `accounted_create_voucher` och `accounted_upload_document`). Sidan hittar utbetalningen bland dina obokförda
     bankrader och bokar den på rätt konto. Kom pengarna till ditt privatkonto skapas en verifikation mot eget uttag
     (2013) i stället. Rapportens rader följer med som underlag i PDF, så verifikationen blir komplett.
   - **Via text:** klicka Kopiera och klistra in hos Claude med Accounted kopplat.

## Regeln i korthet

Appbutiken räknas som säljare mot konsumenten (artikel 9a i genomförandeförordning (EU) 282/2011). Du säljer
en tjänst till plattformsbolaget: Google Commerce Ltd eller Apple Distribution International i Irland ger
ruta 39 och periodisk sammanställning, Apple-bolag utanför EU ger ruta 40. Nettot efter plattformens avgift
är din försäljning, och du tar inte ut svensk moms. Öppna frågor står i skillens avsnitt 9.

Det här är ett hjälpmedel, inte skatterådgivning. Kontrollera mot banken och Skatteverkets regler.

## Licens

MIT
