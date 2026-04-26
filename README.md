# Minu Todo App

See on React + Vite ülesannete rakendus, mis kasutab välist API-t kasutaja loomise, sisselogimise ja ülesannete haldamise jaoks.

## Mida on vaja

- Node.js ja npm
- Git, kui tahad projekti GitHubi üles laadida

## Käivitamine uues arvutis

1. Laadi projekt arvutisse alla või klooni see GitHubist.
2. Ava terminal projekti kaustas.
3. Paigalda sõltuvused:

```bash
npm install
```

4. Käivita arendusserver:

```bash
npm run dev
```

5. Ava brauseris Vite poolt näidatud aadress, tavaliselt `http://localhost:5173`.

## Kasutamine

- Registreeri kasutaja või logi sisse.
- Pärast sisselogimist saad lisada uusi ülesandeid.
- Märgi ülesanne tehtuks või kustuta see.
- Rakendus suhtleb API-ga aadressil `https://demo2.z-bit.ee`.

## Kontrollimine ja build

Kui tahad kontrollida, kas projekt läheb buildi ja töötab korrektselt:

```bash
npm run build
```

Kui tahad buildi lokaalselt ette vaadata:

```bash
npm run preview
```

## Kuidas GitHubi üles laadida

Kui repo pole veel GitHubis, siis tüüpiline järjekord on:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <sinu-githubi-repo-url>
git push -u origin main
```

## Lühike seletus koodist

- `...task` kopeerib olemasoleva objekti kõik väljad uude objekti.
- `marked_as_done: !task.marked_as_done` muudab väärtuse vastupidiseks: kui enne oli `true`, siis saab `false`, ja vastupidi.
- `JSON.stringify(...)` muudab JavaScripti objekti JSON-stringiks, et seda saaks HTTP body’s serverile saata.
- `'Content-Type': 'application/json'` ütleb serverile, et saadad JSON-i.
- `"Authorization": "Bearer " + token` lisab päringu päisesse kasutaja tokeni.
- `await response.json()` loeb serveri vastuse ja muudab selle JSON-andmed tagasi JavaScripti objektiks.

## Tähtis

See rakendus vajab töötavat internetiühendust, sest API ei asu lokaalselt selles projektis sees.
