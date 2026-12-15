---
title: "Od zadání po produkci: jak dnes pracuju s AI agenty"
date: 2026-12-16T05:30:00+01:00
description: "Kdo je v mém týmu AI agentů, proč jsou role jen skilly, jak jde změna od zadání do produkce a co agenti nesmí."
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

V srpnu jsem tu psal, že dělám sám s [týmem AI agentů](https://blog.zcloud.cz/posts/solo-dev-with-ai-agent-team/). Lidi přichází a odchází, boti vlastně taky 🙂 Zjistil jsem, že celý tým agentů není až tak potřeba. Stačí dobře rozdělit práci.


## Kdo je v týmu

### Já
Zadávám a schvaluju. Nic víc, nic míň.

### Hermes Dev
Běží na vlastním notebooku. Je to [Hermes Agent od Nous Research](https://hermesagent.com/), tedy harness, a model pod ním je Claude s fallbackem na Codex. Dělá research, vývoj, otevírá pull requesty, vlastně všechno.

### Jarvis
Taky Hermes Dev, jen v roli mého osobního asistenta: pošta, kalendář, termíny. Každý pracovní den v 7:30 mi pošle přehled, co potřebuje mě a co se stalo v noci.

### Hermes Ops
Druhý Hermes, běží na produkčním serveru. Hlídá servery, databáze, zálohy a nasazení.

### Claude Code
Běží na mém notebooku. Mám ho na věci, které chci dělat sám, víc osobně. Na server nikdy nesahá.

## Agenti jsou jen skilly

Analytik, vývojář ani recenzent nejsou samostatní agenti. Jsou to skilly, tedy postupy, které si agent načte podle toho, co zrovna dělá. Práci pak rozdává modelům:

- **Fable a Astra** dělají analýzu a code review.
- **Sol, Opus a Sonnet** dělají tu největší práci.
- **Codex** od OpenAI kontroluje každou změnu kódu a navrhuje UI. Proč UI? Protože Claude je na tom s grafikou asi jako já. Úplně blbě.

Další krok dělá vždycky jiný model než ten předchozí.

## Cesta jedné změny

1. **Analýza.** Specifikace, kód a Brain. Na mě jdou nejvýš tři otázky.
2. **Brief.** Zadání s kritérii, která jdou otestovat. Bez briefu se nevyvíjí.
3. **Vývoj.** Každý úkol ve vlastní větvi. Nejdřív testy, které musí spadnout, pak kód.
4. **Review.** Proti briefu, ne jen nad diffem.
5. **Schválení.** Merge je na moje slovo. Do produkce jde změna až po větě „release až do prod“.

## Ověření, noc a dlouhá práce

- **Ověření.** Review kódu nestačí. Větší změny se testují na kopii produkčních dat a agent si výsledek sám proklikne v prohlížeči.
- **Noční směna.** V noci agenti procházejí aktualizace knihoven, pouští na ně testy a chystají podklady. Nic nemergují ani nenasazují, ráno to mám v přehledu.
- **Dlouhá práce.** Když se agentovi zaplní kontext, sepíše si předávku a pokračuje v novém okně. S čistou hlavou, ale ne od nuly.

## Společná paměť

Second Brain v gitu. Každý stroj má vlastní kopii a lokálně ji převádí na vektory, takže agenti hledají podle významu, ne jen podle slov.

- **Číst** smí všichni všechno.
- **Zapisovat** smí jen na konec denního inboxu.
- **Jednou denně** se nové znalosti konsolidují. Rozpory nerozhoduje agent, ale já.
- **Z chyby pravidlo.** Když se agent splete, neopravuju to jen v chatu. Oprava se zapíše do jeho skillu, takže to příště udělá správně.

## Co agenti nesmí

- **Na produkční databázi** sahá jen Hermes Ops.
- **Žádný merge bez review.** Merguje se jen přes skript, který bez úspěšného review odmítne.
- **Přístupové údaje** má každý vlastní a vidí jen to, co mu dám.
- **DNS a pošta na neznámou adresu** čekají na moje OK.

## Jak spolu mluvíme

Přes Discord, kde má každé téma vlastní kanál, nebo přes Jay Secure Chat. O něm napíšu příště.

Pravidlo v dokumentu agent občas přeskočí, pravidlo ve skriptu ne.
