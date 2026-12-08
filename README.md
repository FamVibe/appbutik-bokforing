# Appbutik till bokföring

Bokför intäkter från Google Play och App Store rätt, för svenska enskilda firmor och aktiebolag som använder
[Accounted](https://www.accounted.se). Byggt för Accounteds tävling Santa Claude 2026.

![Sammanställningen: nettot per betalande bolag och momsrutorna 39, 40 och 10](docs/oversikt.png)

Två delar:

- **Verktyget** (`index.html`): dra in månadsrapporten från Google Play Console eller App Store Connect. Du får
  nettot per betalande bolag, konteringen, momsrutorna och den periodiska sammanställningen, och kan lägga upp
  verifikationen i Accounted med rapporten som underlag.
- **Skillen** (`skills/app-utvecklare-appbutiker/SKILL.md`): en instruktion som lär en AI-agent att bokföra
  appbutiksintäkter, i Accounteds format för community-instruktioner.

## Kom igång

Det finns tre sätt att använda det här. Välj det som passar dig.

### 1. Prova verktyget direkt, utan installation

1. Öppna **https://famvibe.github.io/appbutik-bokforing/**
2. Ladda ner månadsrapporten:
   - **Google Play:** Play Console → Ladda ned rapporter → Ekonomi → Intäktsrapporter. Välj månad och ladda ner CSV-filen.
   - **App Store:** App Store Connect → Payments and Financial Reports. Välj månad och exportera som CSV.
3. Dra in filen på sidan. Du får nettot, konteringen, momsrutorna och en text att kopiera till Claude.
   Vill du bara titta finns påhittade rapporter i mappen [`exempel/`](exempel/).

**Vill du köra sidan på din egen dator?** Det kräver Node.js 18 eller senare och inga andra paket:

```
git clone https://github.com/FamVibe/appbutik-bokforing && cd appbutik-bokforing
npm start
```

Sidan öppnas på http://localhost:5173 i din webbläsare. Du kan också dubbelklicka på `index.html`,
eftersom sidan är en enda fil.

### 2. Lägg upp verifikationen direkt i Accounted

Det finns två sätt: lokalt med en API-nyckel, eller inne i Claude med din Accounted-koppling.

**Lokalt med API-nyckel**

1. Skapa en API-nyckel i Accounted med behörigheterna `reports:read`, `transactions:read`, `transactions:write`,
   `bookkeeping:write` och `documents:write`. En testnyckel (`gnubok_sk_test_…`) förhandsgranskar bara och sparar
   inget, och den kan inte ladda upp underlag.
2. Kör `npm start`, scrolla ner till **Lägg upp i Accounted**, klistra in nyckeln och klicka **Koppla till Accounted**.
   Vill du hellre starta med nyckeln direkt går det också:
   ```
   # Windows PowerShell
   $env:ACCOUNTED_API_KEY="gnubok_sk_..."; npm start
   # macOS och Linux
   ACCOUNTED_API_KEY=gnubok_sk_... npm start
   ```
3. Dra in rapporten och scrolla ner till **Lägg upp i Accounted**.
   - **Bankrad:** sidan förhandsgranskar bokningen först. Du bokför med ett eget klick, och underlaget kopplas till
     raden innan den bokförs.
   - **Verifikation**, till exempel när pengarna kom till privatkontot: den blir ett utkast med underlaget kopplat.
     Du sparar det i Accounted.

Nyckeln hålls bara i minnet i servern på din dator tills du stänger den eller klickar **Koppla från nyckeln**. Den
sparas inte i webbläsaren eller i någon fil, och andra webbplatser kan inte använda din lokala server. Servern släpper bara igenom de anrop
sidan behöver. Har nyckeln flera företag väljer du ett med `ACCOUNTED_COMPANY_ID`.

**Inne i Claude**

Då körs sidan inne i Claude och använder din egen Accounted-koppling, och allt hamnar som väntande för godkännande.

1. Koppla Accounted till Claude enligt [Accounteds guide](https://www.accounted.se/docs/api/anslut-claude).
2. Starta en ny chatt i Claude och skriv:
   > Hämta https://github.com/FamVibe/appbutik-bokforing/blob/main/index.html och publicera den som en
   > artifact som får använda min Accounted-koppling med verktygen accounted_list_accounts,
   > accounted_list_uncategorized_transactions, accounted_categorize_transaction, accounted_create_voucher
   > och accounted_upload_document.
3. Öppna sidan, dra in rapporten och scrolla ner till **Lägg upp i Accounted**. Tillåt kopplingen när Claude frågar.
4. Godkänn verifikationen under Väntande i Accounted. Inget bokförs innan du har godkänt.

### 3. Lär din AI att bokföra appintäkter (skillen)

- **I Accounted:** ladda ner [`SKILL.md`](skills/app-utvecklare-appbutiker/SKILL.md), starta en chatt i Claude med
  Accounted kopplat, bifoga filen och skriv *"Spara den här som egen instruktion i Accounted."* Den hamnar under
  Instruktioner → Egna och används sedan automatiskt när du bokför utbetalningar från Google och Apple.
- **Med ett kommando** (Claude Code och andra agenter som läser skills): `npx skills add FamVibe/appbutik-bokforing`
- **För hand i Claude Code:** lägg mappen `skills/app-utvecklare-appbutiker` i `.claude/skills/` i ditt projekt.
- **I andra AI-verktyg:** klistra in innehållet i SKILL.md som instruktion.

Testa genom att fråga: *"Hur bokför jag utbetalningen från Google Play?"* Svaret ska nämna Google Commerce Ltd,
konto 3308, ruta 39 och att man bokför nettot.

## Lägg upp direkt i Accounted

Öppnad i Claude med Accounted kopplat använder sidan din egen koppling. Den hittar utbetalningen bland dina
obokförda bankrader och bokar den på rätt konto. Kom pengarna till ditt privatkonto skapas en verifikation mot
eget uttag (2013) i stället. Rapportens alla rader följer med som underlag i PDF.

![Utbetalningar upplagda i Accounted och väntande på godkännande](docs/accounted.png)

Sidan använder de här verktygen i Accounted: `accounted_list_accounts`, `accounted_list_uncategorized_transactions`,
`accounted_categorize_transaction`, `accounted_create_voucher` och `accounted_upload_document`. Utan Claude, till
exempel här på GitHub Pages, kopierar du i stället en färdig text och klistrar in den hos Claude.

![En verifikation med kontering och summarad](docs/kontering.png)

<img src="docs/mobil.png" alt="Verktyget på en mobil" width="300">

## Regeln i korthet

Appbutiken räknas som säljare mot konsumenten (artikel 9a i genomförandeförordning (EU) 282/2011). Du säljer en
tjänst till plattformsbolaget: Google Commerce Ltd eller Apple Distribution International i Irland ger ruta 39
och periodisk sammanställning, Apple-bolag utanför EU ger ruta 40. Nettot efter plattformens avgift är din
försäljning, och du tar inte ut svensk moms. Öppna frågor står i skillens avsnitt 9.

Det här är ett hjälpmedel, inte skatterådgivning. Stäm av mot banken och Skatteverkets regler.

## Licens

MIT
