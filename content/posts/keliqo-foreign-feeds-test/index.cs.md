---
title: "Pustil jsem Keliqo na feedy cizích e-shopů. Zboží tam bylo, zákazník ho nenašel"
date: 2026-12-09T05:30:00+01:00
description: "Otestoval jsem své AI vyhledávání Keliqo na 5 veřejných feedech cizích e-shopů. Proč zákazník nenajde zboží, které obchod má, co jsem opravil a co ještě ne."
tags:
  - keliqo
  - e-commerce
  - testing
image: cover.png
icon: package-search
icons:
  - store
  - list-filter
palette: violet
---

Zákazník napíše do vyhledávání na e-shopu, co chce. Obchod to zboží má, a zákazník stejně dostane odpověď „nemáme“. Chtěl jsem vědět, jak často se to stává mému vlastnímu vyhledávání, a hlavně proč.

## Jak jsem testoval

[Keliqo](https://keliqo.com) je moje AI vyhledávání a chatovací asistent pro e-shopy. Odpovídá jen z katalogu a stránek obchodu. Na vlastních datech vypadá dobře každý nástroj, proto jsem ho pustil na cizí data.

Vzal jsem 5 veřejných feedů cizích e-shopů: autodíly, knihy, květiny, dárky a slovenský obchod s elektrickými ohradníky. Dohromady 5 277 položek. Obchody nejmenuji. Feedy jsou veřejné, ale výsledky zveřejňuji jen souhrnně.

K feedům vzniklo 158 dotazů, jaké píšou zákazníci: konkrétní výrobek, překlep, jiný jazyk, cenový limit, popis potřeby a také zboží, které obchod vůbec nevede. Každou konverzaci hodnotil druhý AI model. Dostal rozhovor, nabídnuté položky a položky z katalogu, které měly vyjít.

U 132 ze 147 dotazů na zboží, které obchod má, bylo správné zboží mezi prvními třemi položkami. To je 90 %. Zajímavější byl zbytek.

## Kde se zboží ztrácí

Většina chyb nevznikla v indexu. V běhu přes API skončilo chybou 15 dotazů. U 10 z nich samotné vyhledávání bez modelu správné zboží našlo. Zboží se ztratilo až potom: při převodu dotazu na filtry nebo v odpovědi.

Typický případ: zákazník napíše značku a asistent z ní udělá filtr na výrobce. V jednom feedu ale nemělo 40 % položek výrobce vyplněného, značka byla jen v názvu. Filtr správnou položku vyřadil a asistent odpověděl, že informaci nemá.

S kategoriemi je to podobné. Zákazník hledal zimní kapalinu do ostřikovačů. Kategorie „Kapalina do ostřikovačů“ obsahovala jen letní, zimní směsi ležely ve dvou jiných kategoriích. Asistent filtroval podle kategorie a řekl, že zimní nejsou.

Třetí skupina jsou slova. Lidé píšou „mlží se mi okna“ nebo „kytice na omluvu“. Takové věty v popisu výrobku nejsou. Na slovenském e-shopu zákazník hledal zdroj „na batériu“ a výrobky měly v názvu anglické „battery“.

## Co jsem opravil a co ještě ne

Nejvíc mě štvala odpověď na zboží, které obchod nevede. Asistent psal „nemám informace, obraťte se na obchod“. Zákazník přitom na webu toho obchodu zrovna byl. Teď Keliqo řekne „v nabídce jsem to nenašel“. V kontrolním běhu přes API 13. 11. 2026 to platilo pro všech 10 takových dotazů na zboží.

Hotové to není. K odpovědi „nenašel jsem“ občas přijdou karty nesouvisejícího zboží a text je neoznačí jako náhradu. Dotazy na „nejlevnější“ dopadly nejhůř, protože Keliqo zatím neumí seřadit podle ceny celý katalog. Na filtry výrobce a kategorie mám sepsanou opravu: značku hledat i v názvu a kategorii brát jako přednost, ne jako tvrdý filtr. V kontrolním běhu tahle oprava ještě nebyla.

## Co si ověřte ve svém feedu

- Má každá položka vyplněného výrobce nebo značku?
- Leží stejný druh zboží v jedné kategorii? Druhou kategorii přidejte jako další, ne místo první.
- Píšete do popisu, na co výrobek je a pro koho je?
- Jsou v názvu nebo popisu slova, kterými zboží hledají vaši zákazníci, a to v jejich jazyce?

Tohle pomůže každému vyhledávání, nejen mému.

## Co si z toho beru

Lepší index nepomůže všude. Víc pomůže úplný feed a opatrnější filtry. Model, který převádí dotaz na filtr, umí správné zboží schovat stejně spolehlivě jako prázdné pole ve feedu.

Test má limity. Je to můj vlastní test, ne nezávislé měření. Dotazy vznikly podle dat v katalogu, ne od skutečných zákazníků. Verdikty dal model, sporné případy jsme prošli ručně. Dva běhy daly stejný verdikt u 147 ze 158 scénářů, ale stejné tři položky jen v 61 %. Jiný sortiment může dopadnout jinak.

Všechna čísla, rozpad podle typu dotazu a kontrolní běh najdete v článku [Proč zákazníci na e-shopu nenajdou zboží](https://keliqo.com/cs/blog/proc-zakaznici-nenajdou-zbozi/). Keliqo je na [keliqo.com](https://keliqo.com) a na vlastním webu ho vyzkoušíte na [app.keliqo.com/vyzkouset](https://app.keliqo.com/vyzkouset). Tarif Free má 100 konverzací měsíčně.
