# Logboek — thema Kerst

## kasteel (anker) — v1 · 06-12-2026
- Model: Nano Banana Pro via de Gemini-app (Bert, met de hand), geen referenties · prompt prompts/kasteel-v1.txt
- Resultaat: raw/kasteel-v1.webp, 1376×768 (1K — te klein voor 1920×1080)
- Checklist: gezichten allemaal schermgezicht OK · geen kruis/kerk OK · alle 8 geluidsbronnen aanwezig · FOUT: tekst "HOOT" bij de uil · te leeg: grote figuren, lege sneeuwvlakken linksonder/midden, ~30 robots · stijl: schetsmatige arcering i.p.v. strakke cel-shading
- Besluit: verworpen → v2 met twee stijlreferenties (alleen stijl), "60-80 kleine robots", HOOT expliciet verboden
- v2 (Bert): alle activiteiten hoorbaar → 27 hoorbare activiteiten in één lijst, geen stille gags meer

## kasteel (anker) — v2 · 06-12-2026
- Gemini-app, Pro, 2 stijlreferenties (pakjeskamer, boerderij) · prompts/kasteel-v2.txt · raw/kasteel-v2.webp, weer 1376×768
- Checklist: geen tekst OK · 26 van 27 activiteiten herkenbaar · gezichten OK · elfjes OK · geen kerk/kruis OK · twijfel: stijl nog licht gearceerd; lege sneeuw in het midden en rond het ijs; ~45 robots i.p.v. 60-80; twee kruiwagens
- Conclusie: de Gemini-app levert maximaal 1K → advies Gemini API (2K/4K) of Higgsfield-credits

## kasteel (anker) — v3 · 06-12-2026
- Gemini (Bert), raw/kasteel-v3.jpg, 2000×1116 (eindelijk boven 1920) · stijl strakker, drukker
- FOUT: menselijke gezichten (glasblazer in de kraam, notenkraker rechts, sneeuwpoppen); bijna alle robots zilver (diversiteit mislukt); de 6 hoofdrolspelers ontbreken (stonden niet in mijn prompt — mijn fout); nog lege sneeuw rond het ijs
- v4: alle zes hoofdrolspelers in een activiteit (Nova draaiorgel, Bolt smid, Ziggy glasblazer, Finn heraut, Pip slee, Mossy als kerstman op het balkon), 6 cast-portretten + 2 stijlbeelden als upload, harde kleurregel (max 1 op 5 zilver), menselijke gezichten expliciet verboden ook op poppen/notenkrakers/sneeuwpoppen

## kasteel (anker) — v4 · 06-12-2026
- Gemini (Bert), 8 uploads (6 cast + 2 stijl) · raw/kasteel-v4.jpg, 1376×768 (v3 was 2000×1116 — hoe?)
- Goed: alle zes hoofdrolspelers herkenbaar en in hun rol (Mossy-kerstman op het balkon met bel, Bolt smid met meter, Finn heraut met papegaai, Nova draaiorgel, Ziggy glasblazer, Pip op de slee); robotsneeuwpop; geen menselijke gezichten gezien; strakke stijl
- Minder: ~23 van 28 activiteiten (poppenkast, houtsnijder, kaarsenmaker, ladder met lichtjes niet duidelijk); grote voorgrondfiguren; ijs onder de brug leeg; nog veel zilver
- Voorstel: beste basis tot nu toe; drukte + resolutie via één edit op 2K (Gemini API of Higgsfield)
- v5 (Bert): Mossy krijgt een kerstmuts; tegelijk drukte bijvullen + zilver omkleuren, "2K" in de prompt (zo kwam v3 op 2000 px) · prompts/kasteel-v5-edit.txt

## kasteel (anker) — v5-edit · 06-12-2026
- Gemini-edit van v4 (Bert) · prompts/kasteel-v5-edit.txt · raw/kasteel-v5.jpg, 1376×768 (2K in een edit werkt niet)
- Goed: Mossy met kerstmuts, gezicht/baard/bel gelijk (sprietje onder de muts, niet zichtbaar); erbij: schaatsers die botsen, ijsvisser, poppenkast, notenkrakers die uit elkaar vallen, ladder met lichtjes · rest identiek · ~28 activiteiten
- Minder: omkleuren nauwelijks gelukt (nog veel zilver); houtsnijder en kaarsenmaker zelf niet als robot te zien; krabbeltjes op de houten notenkraker
- Voorstel: goedkeuren als stijlanker; opschalen naar 1920 via Pixelmator ML Super Resolution

## kasteel (anker) — v6 · 06-12-2026
- Edit van v5 door Bert in Gemini: Mossy's blaadje-sprietje steekt nu door de kerstmuts; rest gelijk · raw/kasteel-v6.jpg, 1376×768
- Kandidaat-stijlanker; wacht op akkoord + opschalen (Pixelmator ML Super Resolution)

## kasteel — v7 · 06-12-2026
- Edit door Bert: robotsneeuwpop erbij waar de slee tegenaan knalt (goed, met schermgezicht) · maar Mossy's sprietje is weer weg · raw/kasteel-v7.jpg 1376×768
- FOUT die ik in v4-v6 miste: drie elfjes hebben een tekenfilmgezicht met huid, neus en mond (twee op de slee, de jongleur op stelten) — geen schermgezicht
- v8-edit: die drie gezichten → schermgezicht, sprietje terug door de muts, sneeuwpop houden · prompts/kasteel-v8-edit.txt
- Les: elfjes trekken naar mensachtige gezichten → in elke elfjesprompt "elf ROBOT with a screen face, no skin"; bij de checklist élk elfje inzoomen

## 10-12 — kasteel-hf-v1 (Higgsfield, Nano Banana Pro 2k, 2 credits, saldo 148)
- Prompt `prompts/kasteel-hf-v1.txt` = v4 + fixes (robot-elfen met schermgezicht, minder zilver, muts met spruit, schaatsers, ijsvisser). 30 activiteiten.
- Refs (8): Gemini-v7 als compositie-schets, sinterklaas/pakjeskamer als stijl, 6 cast-portretten.
- Resultaat 2752×1536: veel scherper dan Gemini, kleuren gevarieerd, alle cast aanwezig, geen tekst, ~26 activiteiten herkenbaar.
- Fout: de elfen op de slee + op stelten houden een huidgezicht met oren (overgenomen uit v7: de referentie wint van de prompt). De trompettist (Finn) heeft een houten paspopgezicht, geen scherm. Mossy mist de spruit door de muts.
- Les: stuur geen referentie mee die de fout bevat die je wilt kwijtraken. Fix = crop → edit → terugplakken.

## 10-12 — kasteel-hf-v1 goedgekeurd door Bert (foutjes elfen/Finn/spruit geaccepteerd) → masters/kasteel.jpg + stijlanker/kerst-kasteel.jpg

## 10-12 — plein
- v1 (kasteel als stijlref): linksonder letterlijk uit het kasteel gekopieerd (smid, blaasbalg, elfje, cadeaus). Les: stuur een eigen themabeeld niet mee als stijlref voor een ánder beeld van datzelfde thema; het kopieert hele stukken.
- v2 (alleen pakjeskamer + 6 cast): eigen compositie, Nova/Bolt/Ziggy/Finn/Pip + rendier + slee goed; Mossy ontbrak, koor zilver.
- v3 (volledige edit): Mossy erbij, maar Bolt, Pip, rendier en slee verdwenen. Les: een volledige edit herschikt het beeld; voor één figuur toevoegen altijd crop → edit → terugplakken.
- v4 = v2 + crop linksonder (730×560 @ 380,976 in raw) met Mossy op een groene stoel, terug geplakt. Spruit door de muts goed. Klein naadje: losse grijze kop aan de podiumrand.
- Kosten plein: 8 credits. Saldo: 140 credits.
- v5 (Bert, nieuwe Gemini, edit op v2, 2000×1125): koor kleurig, Mossy op groene stoel naast de slee, Bolt/Pip/rendier/accordeon behouden, geen naad. Beter dan v4. Spruit door de muts ontbreekt (geaccepteerd). Gemini-edit van een Higgsfield-basis werkt goed en kost geen credits.
- werkplaats-gemini-v1: prompt klaar voor Bert (Gemini, refs: masters/plein.jpg als stijl + 6 cast). Bewust NIET de pakjeskamer: dat is ook een werkplaats-interieur en zou gekopieerd worden.
- werkplaats-gemini-v1 (Bert, met plein als stijlref): bovenste helft eigen werkplaats (trein op rails, lopende band, beren, vliegtuigje, koekoeksklok, ketel, naaimachine) goed, maar de hele onderste helft is de menigte van het plein, naar binnen verhuisd: Nova + koperbandje, koor (deels ín de lopende band), Finn met papegaai, Bolt met poffertjes, rendier (aan een tafel), accordeon, hond, vuurtje. Mossy deels groene jas, speelt trompet; robot half in een tafel linksonder; veel grijze, niet-feestelijke robots.
- HARDE LES (3e keer: kasteel→plein, plein→werkplaats): stuur NOOIT een scènebeeld als stijlreferentie mee, ook niet "style only". Gemini/Nano Banana kopieert de figuren. Alleen de cast-portretten meesturen; die dragen de stijl.
- werkplaats-gemini-v2: nieuwe generatie, alleen 6 portretten, verbodslijst plein-elementen, feestelijke elfen (lampjes/tinsel/bel), Mossy hele pak rood en met teddybeer, niemand op de lopende band, geen halve figuren.
- werkplaats-gemini-v2 (alleen 6 portretten): eigen werkplaats, géén kopie, alle 6 cast goed in hun rol, ~28 activiteiten. Fouten: 4 elfen met grijs huidgezicht (neus/dichte ogen), organische kat, muzieknootjes, alle elfen groen-rood. → edit v3 (prompts/werkplaats-gemini-v3-edit.txt). Les bevestigd: zonder scène-ref geen kopie.
- 10-12: Bert akkoord met werkplaats (grijze elfgezichten en groen-rood geaccepteerd). Zijn 'aangepaste versie' was byte-identiek aan v2 (oude upload); wacht op het bestand met de robotkat.
- werkplaats-gemini-v3 (robotkat) = masters/werkplaats.jpg. GOEDGEKEURD.
- rendierstal-gemini-v1: prompt klaar (alleen 6 portretten).
- rendierstal-gemini-v2 (uil+muis robot, monteurs bij slee): goed, op tekst op de voerzak na (BRAN.../krabbel). Rendiergezichten (snuit i.p.v. scherm) door Bert geaccepteerd.
- kerstdiner-gemini-v1: prompt klaar.
- rendierstal-gemini-v2 = masters/rendierstal.jpg. GOEDGEKEURD (tekst voerzak amper zichtbaar, Bert laat staan).
- kerstdiner-gemini-v1 (Bert, al deels aangepast): cast compleet (Mossy mét spruit). Fouten: menselijk portret in lijstje bij kroonluchter, merknaam op de vleugel, kerkramen (gotisch maaswerk), elf met blond haar + mensengezicht, gasten met tanden, rode wijn/champagne in kinderapp.
- kerstdiner-gemini-v2: sap i.p.v. wijn, blonde elf opgelost; ramen blijven (Bert). Nieuw: tekst JUICE/ORANGE op flessen; nog: menselijk portret, champagnefles bij Ziggy, merkletters vleugel.
- kerstdiner-gemini-v2 = masters/kerstdiner.jpg. GOEDGEKEURD; Bert laat flesetiketten, portret, champagnefles en ramen bewust staan. ALLE 5 LOCATIES KLAAR (10-12).

## 10-12 — plattegrond NL v1 (Higgsfield 4k, 4 credits, saldo 136 credits)
- prompts/plattegrond-nl-v1.txt naar het Sinterklaas-v7-recept; refs alleen de 6 portretten (géén locatiebeelden: daar zit Mossy in, dus anders vijf kerstmannen).
- Vijf labels letter voor letter goed: HET KERSTKASTEEL · HET KERSTPLEIN · DE WERKPLAATS · DE RENDIERSTAL · HET KERSTDINER. Eén kerstman (Mossy in de slee op het staldak). Kompas en legenda zonder letters, wegwijzers blanco, schone schermgezichten.
- Minder druk dan de Sint-kaart (lege sneeuwvlakken), rendieren met snuit.
- positions-voorstel (x,y %): kasteel 24,30 · plein 50,52 · werkplaats 80,32 · rendierstal 84,68 · kerstdiner 17,62
- Bert keurt plattegrond NL v1 goed → masters/plattegrond-nl.jpg (+ .png)
- plattegrond EN v1: gerichte label-edit op 4k (4 credits, saldo 132 credits). Labels letter voor letter OK: THE CHRISTMAS CASTLE · THE CHRISTMAS SQUARE · THE WORKSHOP · THE REINDEER STABLE · THE CHRISTMAS DINNER. Rozige verschuiving (828691→8a8595) gecorrigeerd met colorchannelmixer rr 0.942 gg 1.0075 bb 0.973 → masters/plattegrond-en.jpg (818790).
- pp-kersthuis-v1: prompt (Gemini) naar pp-paleis-v6-recept, ~20 kamers + stal, 5-8 elfjes per kamer, kamers lopen in elkaar over, Mossy 1x (slaapt), alle 14 verhaaltjes uit het themaplan.

## 11-12 — pp-kersthuis (Higgsfield 4k)
- v1 (prompts/pp-kersthuis-v1.txt, 6 portretten): 20 kamers + stal, alle 14 verhaaltjes en 6 cast goed, maar ALLE elfen met mensengezicht (huid/neus), sneeuwpop/kat/notenkraker/rendieren niet-robot, "ZZZ", 1-4 figuren per kamer. Les: "elf" trekt Nano Banana naar mensen-elfjes, ook met de schermgezicht-regel; bij elfen-scènes zonder robot-referentie gebeurt dit.
- v2 = gerichte edit (prompts/pp-kersthuis-v2-edit.txt): alle elfen schermgezicht + metalen handen, notenkraker robot, ZZZ weg. Sneeuwpop (mensengezicht), kat en rendieren onveranderd. Kleurverschuiving 8d6c5e→916b62 gecorrigeerd → kandidaten/pp-kersthuis-v2c.jpg. Kosten 8 credits, saldo 124 credits.
- pp-kersthuis-gemini-v1 (Bert, Gemini, 2000x1125): veel drukker dan HF (5-8 elfen per kamer), alle elfen schermgezicht. Fouten: Mossy met ZZZ + mensachtig groen gezicht, sneeuwpop mensengezicht, poppen in testkamer met mensengezicht.
- pp-kersthuis-gemini-v1 = masters/pp-kersthuis.jpg (+png). GOEDGEKEURD door Bert zoals hij is (Mossy-gezicht, ZZZ, sneeuwpop, poppen, zadel bewust laten staan).
- titel-hf-v1 (titelbeeld, HF 2k, 6 portretten, 2 credits, saldo 122 credits): groepsportret Mossy in slee + robotrendier, Pip, Nova, Ziggy, Finn, Bolt met taart, kasteel+boom+dorp, bovenste derde rustige lucht voor titel. Fout: Bolt lijkt op Finns schouders te staan (geen benen zichtbaar).
- titel-hf-v2 (edit, 2 credits, saldo 120 credits): Bolt staat nu op eigen benen met de taart, maar Ziggy is verdwenen (Bolt kwam op haar plek) en Bolts koksmuts zweeft los achter de taart.
- titel-hf-v3 (crop 992x992 @1130,544 → edit met ziggy-ref → terugplakken, 2 credits, saldo 118 credits): Ziggy terug met handbel, naadloos. Koksmuts zweeft nog los achter de taart.
- titel-hf-v3 = masters/titel.jpg (+png). GOEDGEKEURD.

## 22-12 — werkmap, nacontrole en planning
- De hele werkmap (516 bestanden, 264 MB) staat nu ook in de hoofdmap; vergeleken op inhoud met de oude worktree.
- Doorgeklikt op soundscout.nl (browser, 1024×768): alle 74 geluiden zijn te bereiken en komen in de recorder; studio, Engelse kaart, docentenpagina en /les/kerst/ laden. Niet getest: geluid beluisteren, de leskaart activeren met een docentaccount, een echt apparaat.
- Klein verschil: de Engelse kaart zegt THE WORKSHOP, de app zegt "Santa's Workshop".
- Besluit Bert over de volgorde: januari promobeelden → storyboard → koksmuts; muziekloops voor het seizoen van 2027 (uiterlijk oktober 2027), na bevestiging van de Suno-rechten.
- Lessen uit dit logboek staan nu in de skills (`.claude/skills/`).
