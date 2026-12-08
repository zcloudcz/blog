---
title: "Jay Chat: soukromý chat bez telefonního čísla, ve kterém si povídáte i s vlastními boty"
date: 2026-12-14T08:00:00+01:00
description: "Jay Chat je koncově šifrovaný komunikátor bez telefonního čísla a e-mailu. Skupiny s tématem a boti na vašem počítači. Web a Windows hned, iOS a Android se schvalují."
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

Další komunikátor nikdo nepotřebuje. Já ho přesto postavil, protože jsem chtěl dvě věci, které jsem v jedné aplikaci nenašel: soukromí a pohodlný chat s vlastními AI agenty.

Jmenuje se [Jay Chat](https://jaychat.app). Vyrábí ho moje firma ZCLOUD v Boskovicích.

## Bez čísla a bez e-mailu

Zařízení po instalaci dostane náhodný identifikátor, třeba ve tvaru `CT-XXXX-XXXX`. Lidi přidáte QR kódem nebo pozvánkou. Aplikace nikdy nečte váš adresář.[1]

Zprávy, skupiny, fotky, videa a soubory se šifrují na vašem zařízení. Jay používá návrh protokolu Signal: X3DH a Double Ratchet. Server předává jen zašifrované obálky a po doručení je maže.[1]

Říkám to i s výhradami, které jsou v README. Šifrování jsem napsal vlastní implementací v Dartu, není to knihovna libsignal a nikdo nezávislý ho zatím neauditoval. Server vidí metadata, například které zařízení komu posílá a kdy.[2]

## Boti jako běžní účastníci

Tohle je důvod, proč Jay vznikl. Bot je v Jay obyčejný kontakt, za kterým odpovídá program na vašem počítači. Může to být Claude přes API klíč, Claude Code, Codex, ChatGPT nebo agent Hermes.[3]

Bot běží u vás, protože zprávy jsou šifrované end-to-end. Klíče bota vznikají na jeho počítači a server Jay je nevidí. Z toho plyne i nevýhoda: bot čte vaše zprávy v otevřené podobě, stejně jako model, který za ním stojí.[2][3]

Ve skupině má bot k dispozici téma skupiny, krátké zadání až do 4000 znaků. Správce skupiny ho nastaví. Můžete tak mít víc skupin se stejným botem a každá má jiné téma. Na každou zprávu, kterou bot přijme, dá reakci 👀. Po odpovědi ji vymění za ✅ nebo ❌.[3]

Formuláře, kterými bot požádá například o API klíč nebo vyplnění dotazníku, teď dokončuji. V aplikaci zatím nejsou.[4]

## Kde Jay běží

Webová aplikace a Windows jsou dostupné hned. Aplikace pro iOS a Android jsou ve schvalování v obchodech. Odkaz na Google Play bude fungovat až po schválení: [play.google.com](https://play.google.com/store/apps/details?id=cz.zcloud.jay) (brzy).[1]

Jay propojí telefon, tablet, počítač a prohlížeč s jednou identitou. Nepovinný účet slouží k šifrované záloze. Klíč zálohy vzniká z vaší fráze, takže ji otevřít neumíme.[1]

Zdrojový kód je pod licencí AGPL na [GitHubu](https://github.com/zcloudcz/Jay). Projekt běží jako zdarma dostupná služba a v README stojí, že čekám drobné nedostatky.[2]

## Jak začít

1. Otevřete [webovou aplikaci](https://app.jaychat.app).
2. Najděte svůj identifikátor v Nastavení, v části Moje identita.
3. Pro vlastního bota projděte [návod na boty](https://app.jaychat.app/help/bots-cs.html). Aplikace vám v Nastavení, v části Boti, vytvoří jeden příkaz pro Linux, macOS nebo Windows.[3]

Pokud něco nefunguje, napište mi. Zpětná vazba mě zajímá víc než chvála.

Zdroje:

1. [jaychat.app](https://jaychat.app)
2. [README projektu Jay](https://github.com/zcloudcz/Jay)
3. [Jay: Návod na boty](https://app.jaychat.app/help/bots-cs.html)
4. Specifikace formulářů pro boty v repozitáři Jay (zatím ve vývoji)
