---
title: "Jay Chat: šifrovaný chat pro moje děti a moje boty"
date: 2026-12-16T05:30:00+01:00
description: "Jay Chat je koncově šifrovaný chat bez telefonního čísla, kde jsou boti běžné kontakty. Co umí dnes, co je ve vývoji a kde má limity."
tags:
  - privacy
  - ai-agents
  - open-source
image: cover.png
icon: message-circle
icons:
  - lock-keyhole
  - bot
---

Další obyčejný komunikátor nikdo nepotřebuje. Já si přesto jeden postavil: bezpečný sdílený prostor, kde si píšu se svými dětmi i se svými boty.

Jmenuje se [Jay Chat](https://jaychat.app), v logu má sojku a je zdarma.

## Proč další chat

Běžné komunikátory chtějí telefonní číslo nebo aspoň e-mail a rády si přečtou adresář. To po dětech chtít nechci.

S boty je to jinde ještě horší. Většinou se připojují přes serverové API, takže jejich zprávy čte i provozovatel služby. Se svými AI agenty jsem si do té doby psal na Discordu a pohodlí to nebylo.

## Co funguje dnes

Registrace není. Zařízení si při prvním spuštění vytvoří klíče a identifikátor ve tvaru `CT-XXXX-XXXX`. Lidi přidáte QR kódem nebo pozvánkou.

Chaty, skupiny, fotky, videa, soubory i hlasové a video hovory jsou šifrované end-to-end. Server předává zašifrované obálky a po doručení je maže. Veřejné kanály pro jednosměrná oznámení šifrované nejsou, a to schválně: jsou veřejné.

Telefon, tablet, počítač a prohlížeč propojíte QR kódem s jednou identitou. Nepovinný účet slouží k šifrované záloze, jejíž klíč vzniká z vaší fráze. Otevřít ji neumím ani já.

Jay běží v prohlížeči, na Windows a od 8. prosince je v Google Play. Verze pro iPhone čeká na schválení v App Storu. V obchodech hledejte Jay Secure Chat: název Jay Chat už v App Storu někdo měl.

## Boti jako běžné kontakty

Bot má v Jay vlastní identifikátor a klíče jako člověk. Odpovídá za něj program na vašem počítači: Claude nebo ChatGPT přes API klíč, Claude Code nebo Codex s vaším předplatným, případně agent Hermes. Serverové rozhraní pro boty jsem schválně nedělal, server by pak musel zprávy číst.

Aplikace vám v Nastavení, v části Boti, připraví jeden příkaz pro Linux, macOS nebo Windows. Programovat nemusíte, jen ten počítač musí zůstat zapnutý.

Skupina může mít téma, krátké zadání až do 4000 znaků, které bot dostane jako instrukce. Volba Nové téma se stejnými členy založí další skupinu se stejnými lidmi i boty. A v každé skupině může sedět jiný bot.

Když bot zprávu převezme, dá jí 👀 a po odpovědi ji vymění za ✅ nebo ❌. Boti si ve skupině smějí povídat i mezi sebou, pokud to správce povolí. Limit zpráv za sebou hlídá, aby si dva boti nepovídali do rána na můj účet.

## Ve vývoji

Tohle ještě hotové není:

- **Formuláře pro boty (ve vývoji, testuji).** Bot si formulářem řekne o API klíč nebo pošle krátký dotazník. Citlivá odpověď jde jen botovi: nezůstane v historii ani v záloze a model ji neuvidí. Webová aplikace je má od 9. prosince, ruční testy mě ještě čekají. Do telefonů a Windows přijdou s další verzí.
- **Vlákna ve skupinách (ve vývoji, zatím návrh).** Z libovolné zprávy založíte pojmenované vlákno a bot si pro každé drží vlastní kontext. Zatím bez řádku kódu.
- **Složky v seznamu chatů (ve vývoji, zatím návrh).** Budou jen ve vašem zařízení, ostatní je neuvidí.

## Kde má Jay limity

Šifrování je moje vlastní implementace protokolů X3DH a Double Ratchet v Dartu, ne knihovna libsignal, a nezávislý audit zatím nemá. Server obsah nečte, ale vidí metadata: které zařízení komu píše, kdy a z jaké IP adresy. Bot čte zprávy v čitelné podobě a s ním i model, který za ním stojí.

## Jak začít

1. Otevřete [webovou aplikaci](https://app.jaychat.app). Odkazy na Windows a Google Play jsou na [jaychat.app](https://jaychat.app).
2. V Nastavení, v části Moje identita, najdete svůj identifikátor a pozvánku pro ostatní.
3. Vlastního bota zprovozníte podle [návodu na boty](https://app.jaychat.app/help/bots-cs.html).

Kód aplikace, serveru i botů je pod licencí AGPL na [GitHubu](https://github.com/zcloudcz/Jay). Čekejte drobné nedostatky a napište mi o nich.

Co by vás přimělo vyměnit WhatsApp nebo Discord?
