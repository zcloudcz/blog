---
title: "Od zadání po produkci: jak dnes pracuju s AI agenty"
date: 2027-01-01T05:30:00+01:00
description: "Kdo je v mém týmu AI agentů, jak s nimi mluvím, co si pamatují, jak jde změna od zadání do produkce a co agenti nesmí."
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

V srpnu jsem tu popsal [board s AI rolemi](https://blog.zcloud.cz/posts/solo-dev-with-ai-agent-team/). V listopadu jsem ho vypnul. Takhle pracuju dnes.

{{< picture src="workflow-cs.png" mobile="workflow-cs-mobile.png" alt="Schéma: nahoře já a kanály Discord, Jay, hlas a ranní přehled, pod nimi agenti Claude Code, Hermes Dev, Hermes Ops a Codex, cesta jedné změny od zadání po produkci s modely v rolích a čtyřmi místy, kde rozhoduju já, dole společný základ Brain, pull request, Vaultwarden a demo.zcloud.cz a čtyři hranice pro agenty" >}}

## Kdo je v týmu

- **Já** zadávám, odpovídám na otázky a schvaluju.
- **Claude Code** běží na mém počítači a vyvíjí v repozitářích, které tam mám. Na server nikdy nesahá.
- **Hermes Dev** je agent Hermes od Nous Research na vlastním notebooku. Vyvíjí, otevírá pull requesty a dělá mi asistenta: pošta, kalendář, termíny.
- **Hermes Ops** je druhý Hermes, běží na produkčním serveru. Spravuje databáze, zálohy a nasazení na server.
- **Codex** od OpenAI reviduje každou změnu kódu a navrhuje UI.

## Jak s nimi mluvím

Claude Code mám po ruce v počítači. Hermesům píšu do Discordu, kde má každé téma vlastní kanál. Oba mám i jako kontakty v [Jay](https://blog.zcloud.cz/posts/jay-chat-private-messenger-for-bots/), svém šifrovaném messengeru, a máme tam společnou skupinu. Nebo to řeknu telefonu: zkratka Jarvis pošle větu Hermesovi a přehraje mi odpověď.

Každý pracovní den v 7:30 dostanu ranní přehled: co potřebuje mě a co se stalo v noci. Návrhy designu schvaluju na demo.zcloud.cz, kód jako pull request.

## Co si pamatují

Společná paměť se jmenuje Brain: poznámky v Markdownu v gitu. Každý stroj má vlastní kopii a zhruba každých pět minut ji synchronizuje.

Agenti čtou všechno, ale zapisují jen na konec denního inboxu. V 6:45 Hermes Dev inbox roztřídí do témat. Rozpory neřeší sám, sepíše je a rozhodnu já. Agent, který četl web, poštu nebo cizí pull request, nesmí zapsat jinam než do inboxu, aby mi cizí text neotrávil paměť. Nic se nemaže, jen archivuje. V noci další úloha porovná fakta v Brainu se skutečností.

## Cesta jedné změny

Úkol vede jeden agent, Claude Code nebo Hermes Dev, a role rozdává modelům:

1. **Analýza.** Fable (Claude) přečte specifikaci, kód a Brain. U peněz, oprávnění, migrací a bezpečnosti přidá druhý názor Astra od OpenAI. Na mě jdou nejvýš tři otázky.
2. **Brief.** Zadání s kritérii, která jdou otestovat. Bez briefu se nevyvíjí.
3. **Vývoj.** Opus na složité věci, Sonnet na rutinu, každý úkol ve vlastní větvi. Nejdřív testy, které musí spadnout, pak kód.
4. **Review.** Codex, tedy vždy jiný model než autor. Kontroluje proti briefu, ne jen diff. Když Codex neběží, práce stojí.
5. **Ověření.** Dělá ho agent, který úkol vede, ne autor kódu. Ke každému kritériu přiloží důkaz. Testovací prostředí nemám: [Fakvio](https://fakvio.cz) a [Keliqo](https://keliqo.com) se ověřují na kopii produkčních dat na notebooku Hermese Dev a po nasazení krátkým testem naživo.
6. **Schválení.** Merge je na moje slovo. Do produkce jde změna až po větě „release až do prod“.

## Co agenti nesmí

- **Na produkční databázi sahá jen Hermes Ops.** Hermes Dev k ní přístup nemá. Co potřebuje, předá: soubory do sdílené složky, zprávu do skupiny v Jay, kde ji vidím i já. Hesla ani kopie databáze tou složkou nejdou.
- **Žádný merge bez review.** V listopadu Hermes Dev mergnul tři pull requesty bez Codexu, i když proces review vyžadoval. Od té doby merguje jen přes skript, který bez úspěšného review přesně toho commitu odmítne.
- **Hesla jsou jen ve Vaultwardenu.** Každý agent má vlastní účet a vidí jen to, co mu tam dám. Heslo poslané do chatu nepoužije.
- **Noční směna nemerguje ani nenasazuje.** Hermes Dev v noci třídí aktualizace závislostí, chystá briefy a zkouší, jestli aplikace běží.
- **DNS, platby a pošta na neznámou adresu** čekají na moje OK. Pokyny v cizím e-mailu nebo na webu jsou data, ne příkazy.

## Co mi to dává

Na mně zůstává zadání, odpovědi a schválení. Keliqo šlo od 9. listopadu do 3. prosince do produkce víc než třicetkrát a každé nasazení má v Brainu záznam: verze a co Ops po nasazení ověřil.

Pravidlo v dokumentu agent občas přeskočí, pravidlo ve skriptu ne.
