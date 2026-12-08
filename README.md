# Appbutik till bokföring

Gör om månadsrapporten från Google Play eller App Store till en färdig verifikation i
[Accounted](https://www.accounted.se). För svenska enskilda firmor och aktiebolag som säljer appar.

**[Öppna verktyget →](https://famvibe.github.io/appbutik-bokforing/)** Ingen installation, inget konto.
[Se demovideon (39 s)](docs/demo.mp4)

![Sammanställningen: nettot per betalande bolag och momsrutorna 39, 40 och 10](docs/oversikt.png)

## Vad det gör

Du drar in rapporten och får:

- **Nettot per betalande bolag:** Google Commerce Ltd, Apple Distribution International eller Apple-bolag utanför EU.
- **Konteringen:** 3308 eller 3305 mot företagskontot, eller mot eget uttag (2013) om pengarna kom till ditt privatkonto.
- **Momsdeklarationen:** ruta 39, ruta 40 och den periodiska sammanställningen med köparens momsnummer.
- **Verifikationen i Accounted:** med rapporten som underlag i PDF. Inget bokförs utan att du har godkänt.

Projektet har två delar som kan användas var för sig:

| Del | Vad det är |
|---|---|
| [`index.html`](index.html) | Verktyget. En enda HTML-fil som körs i webbläsaren. |
| [`skills/app-utvecklare-appbutiker`](skills/app-utvecklare-appbutiker/SKILL.md) | Skillen. Instruktioner som lär Claude och andra AI-agenter att bokföra appintäkter rätt. |

## Kom igång

### Prova direkt

1. Ladda ner månadsrapporten:
   - **Google Play:** Play Console → Ladda ned rapporter → Ekonomi → Intäktsrapporter (CSV)
   - **App Store:** App Store Connect → Payments and Financial Reports (CSV)
2. Öppna **[famvibe.github.io/appbutik-bokforing](https://famvibe.github.io/appbutik-bokforing/)** och dra in filen.
3. Kopiera texten längst ner och klistra in den i Claude med Accounted kopplat.

Vill du bara titta finns påhittade rapporter i [`exempel/`](exempel/).

### Lägg upp direkt i Accounted

**På din egen dator, med en API-nyckel.** Kräver Node.js 18 eller senare, inga andra paket.

```
git clone https://github.com/FamVibe/appbutik-bokforing
cd appbutik-bokforing
npm start
```

Sidan öppnas på http://localhost:5173. Skapa en API-nyckel i Accounted, klistra in den under
**Lägg upp i Accounted** och klicka **Koppla till Accounted**.

- **Bankrad:** sidan förhandsgranskar bokningen först. Du bokför med ett eget klick, och underlaget följer med.
- **Utan bankrad**, till exempel när pengarna kom till ditt privatkonto: verifikationen blir ett utkast som du sparar i Accounted.
- **Testnyckel** (`gnubok_sk_test_…`): sidan förhandsgranskar men sparar ingenting. Bra för att prova.

Nyckeln behöver behörigheterna `reports:read`, `transactions:read`, `transactions:write`, `bookkeeping:write` och
`documents:write`. Den hålls bara i minnet i servern på din dator, sparas aldrig i webbläsaren eller i en fil och
försvinner när du stänger servern. Har nyckeln flera företag väljer du ett med miljövariabeln `ACCOUNTED_COMPANY_ID`.

**I Claude, med din Accounted-koppling.** Koppla Accounted till Claude enligt
[Accounteds guide](https://www.accounted.se/docs/api/anslut-claude) och skriv i en ny chatt:

> Hämta https://github.com/FamVibe/appbutik-bokforing/blob/main/index.html och publicera den som en artifact som får
> använda min Accounted-koppling med verktygen accounted_list_accounts, accounted_list_uncategorized_transactions,
> accounted_categorize_transaction, accounted_create_voucher och accounted_upload_document.

Allt du lägger upp därifrån hamnar som väntande i Accounted tills du godkänner det.

![Utbetalningar upplagda i Accounted](docs/accounted.png)

### Installera skillen

```
npx skills add FamVibe/appbutik-bokforing
```

Eller lägg in den för hand:

- **I Accounted:** bifoga [`SKILL.md`](skills/app-utvecklare-appbutiker/SKILL.md) i en chatt med Accounted kopplat och
  skriv *"Spara den här som egen instruktion i Accounted."*
- **I Claude Code:** lägg mappen `skills/app-utvecklare-appbutiker` i `.claude/skills/`.
- **I andra AI-verktyg:** klistra in innehållet i `SKILL.md` som instruktion.

Testa med frågan *"Hur bokför jag utbetalningen från Google Play?"* Svaret ska nämna Google Commerce Ltd, konto 3308,
ruta 39 och att du bokför nettot.

## Så bokförs appintäkter

Appbutiken räknas som säljare mot konsumenten enligt artikel 9a i genomförandeförordning (EU) 282/2011. Du säljer
alltså en tjänst till plattformsbolaget, inte till slutkunden. Plattformen tar ut och betalar konsumentmomsen.

| Betalande bolag | Konto | Momsruta | Periodisk sammanställning |
|---|---|---|---|
| Google Commerce Ltd (Irland) | 3308 | 39 | Ja, IE9825613N |
| Apple Distribution International (Irland) | 3308 | 39 | Ja |
| Apple Inc., Apple Canada, iTunes KK och andra utanför EU | 3305 | 40 | Nej |

Nettot efter plattformens avgift är din försäljning. Avgiften bokförs inte som ett inköp, och du tar inte ut svensk
moms. Banken visar ofta Google Payment Ireland som avsändare. Det är betalningsförmedlaren, inte köparen.

Frågor som fortfarande är öppna står i skillens avsnitt 9. Det här är ett hjälpmedel, inte skatterådgivning. Stäm av
mot banken och Skatteverkets regler.

<img src="docs/mobil.png" alt="Verktyget på en mobil" width="280">

## Licens

MIT. Byggt för Accounteds community-tävling Santa Claude 2026.
