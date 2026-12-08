---
title: "Dva agenti, recenzent a sdílená paměť. Tak dnes pracuju"
date: 2027-01-01T05:30:00+01:00
description: "Jak vypadá můj vývoj s AI agenty: kdo co dělá, kde si předávají práci, co mají společné a kde rozhoduju já. Celé na jednom obrázku."
tags:
  - ai-agents
  - workflow
  - devops
image: cover.png
icon: workflow
icons:
  - bot
  - git-branch
palette: navy
---

Nemám kolegy, mám agenty. Aby to fungovalo, musí být jasné, kdo co dělá a kde rozhoduju já. Takhle to dnes vypadá.

{{< picture src="workflow-cs.png" mobile="workflow-cs-mobile.png" alt="Schéma: já zadávám a schvaluji, agenti Hermes Dev, Hermes Ops a Codex pracují nad společným základem Brain, GitHub, demo.zcloud.cz, Vaultwarden a Syncthing" >}}

## Já

Zadávám, rozhoduju a schvaluju. Píšu do Discordu, kde má každé téma vlastní kanál, do [Jay](https://jay.zcloud.cz) nebo to řeknu nahlas asistentovi Jarvis.

## Agenti

- **Hermes Dev** běží na vlastním notebooku. Vyvíjí, otevírá pull requesty a dělá mi osobního asistenta. V noci třídí aktualizace závislostí a připravuje zadání na ráno, nic ale sám nemerguje.
- **Hermes Ops** běží na VPS. Stará se o servery, databáze, nasazení a bezpečnostní audit. Do produkční databáze sahá jen on, Dev mu na to zakládá úkol.
- **Codex** je druhý pár očí. Navrhuje UI a recenzuje každou změnu kódu. Recenzent je vždycky jiný model než autor.

## Společný základ

Agenti sdílí paměť: **Brain**, poznámky v gitu. Číst můžou všechno, zapisovat jen na konec deníku a jednou denně se zápisy uklidí. Kód jde přes **GitHub** (větev, PR, CI), návrhy ke schválení na **demo.zcloud.cz**, hesla bere agent z **Vaultwardenu** a soubory si předáváme přes **Syncthing**.

## Proces

Zadání, analýza, brief, vývoj s testy napřed, review jiným modelem, ověření, moje schválení a teprve pak produkce. Bez briefu se nevyvíjí a do produkce nejde nic, dokud neřeknu.

Nejvíc mi nepomohl chytřejší model, ale jasné hranice: kdo co smí a kde je poslední slovo moje.
