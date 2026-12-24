# Alle teksten in SoundScout

> **Automatisch gegenereerd** uit `src/i18n/locales/nl.json` en `en.json`.
> Niet met de hand aanvullen: nieuwe sleutels komen erbij via de code.

## Zo pas je teksten aan

1. Draai `npm run teksten:export` (of vraag Claude erom) voor de actuele stand.
2. Bewerk in de tabellen hieronder de kolom **NL** en/of **EN**. Laat de
   kolom **Sleutel** ongemoeid — die is de koppeling met de code.
3. Zeg tegen Claude: "verwerk TEKSTEN.md". Die draait `npm run teksten:import`,
   controleert de vertaal-pariteit en test de build.

**Let op bij het bewerken:**

- `{{naam}}` en `{{count}}` zijn invulplekken — laat ze exact staan.
- `<br>` in een cel betekent een regeleinde in de app.
- `\|` is een echte pipe in de tekst.
- Een lege cel betekent: leeg laten in de app (zelden nodig).

_Stand: 2705 teksten in 60 secties._

## brand

| Sleutel | NL | EN |
|---|---|---|
| `brand.tagline` | In SoundScout zijn kinderen de componist: zij bepalen hoe een wereld klinkt. | In SoundScout, children are the composers: they decide what a world sounds like. |
| `brand.explainer` | Kinderen verzamelen geluiden op een getekende kaart, zetten ze op een tijdlijn en laten hun soundscape horen aan de klas. | Children collect sounds on an illustrated map, arrange them on a timeline and play their soundscape to the class. |

## app

| Sleutel | NL | EN |
|---|---|---|
| `app.title` | SoundScout | SoundScout |

## tips

| Sleutel | NL | EN |
|---|---|---|
| `tips.title` | Tip! | Tip! |
| `tips.gotIt` | Aan de slag! | Got it! |

## landscapeHint

| Sleutel | NL | EN |
|---|---|---|
| `landscapeHint.message` | Draai je scherm een kwartslag. | Turn your screen sideways. |

## common

| Sleutel | NL | EN |
|---|---|---|
| `common.back` | Terug | Back |
| `common.previous` | Vorige | Previous |
| `common.next` | Volgende | Next |
| `common.close` | Sluiten | Close |
| `common.loading` | Laden... | Loading... |
| `common.retry` | Opnieuw proberen | Try again |
| `common.cancel` | Annuleren | Cancel |
| `common.delete` | Verwijderen | Delete |
| `common.save` | Opslaan | Save |
| `common.edit` | Bewerken | Edit |
| `common.tracks` | Tracks | Tracks |
| `common.clips` | Clips | Clips |
| `common.samples` | Samples | Samples |
| `common.play` | Afspelen | Play |
| `common.pause` | Pauzeren | Pause |
| `common.stop` | Stoppen | Stop |
| `common.by` | Door | By |
| `common.location` | Locatie | Location |
| `common.zoom` | Vergroten | Zoom in |
| `common.saved` | Opgeslagen | Saved |
| `common.dateLocale` | nl-NL | en-GB |
| `common.duration` | Duur {{duration}} s | Duration {{duration}} s |
| `common.starLevels.1` | op weg | getting there |
| `common.starLevels.2` | goed | good |
| `common.starLevels.3` | top | great |

## language

| Sleutel | NL | EN |
|---|---|---|
| `language.nl` | Nederlands | Nederlands |
| `language.en` | English | English |

## map

| Sleutel | NL | EN |
|---|---|---|
| `map.title` | Kies een locatie om geluiden op te nemen | Choose a location to record sounds |
| `map.selectLocation` | Klik op een locatie om te verkennen | Click a location to explore it |
| `map.loadingTheme` | Thema laden... | Loading theme... |
| `map.studioShort` | Studio | Studio |
| `map.cityMapAlt` | Plattegrond van het thema | Theme map |
| `map.firstVisitHint` | Tik op een plek en verzamel geluiden. | Tap a place and collect sounds. |

## themeSelection

| Sleutel | NL | EN |
|---|---|---|
| `themeSelection.title` | Kies je wereld | Choose your world |
| `themeSelection.subtitle` | In welke wereld wil je geluiden ontdekken? | Which world do you want to explore? |
| `themeSelection.select` | Kiezen | Select |
| `themeSelection.preselected` | Gekozen thema | Chosen theme |

## themes

| Sleutel | NL | EN |
|---|---|---|
| `themes.basis.name` | De Stad | The City |
| `themes.basis.description` | Boerderij, speeltuin, gymzaal en meer | Farm, playground, gym and more |
| `themes.winterspelen.name` | Winterspelen | Winter Games |
| `themes.winterspelen.description` | Skipiste, bobslee en ijsarena | Ski slope, bobsleigh and ice arena |
| `themes.winterspelen.locations.winterdorp` | Winterdorp | Winter Village |
| `themes.winterspelen.locations.winterdorp_desc` | Een gezellig winterdorp | A cosy winter village |
| `themes.winterspelen.locations.bobslee` | Bobslee baan | Bobsleigh track |
| `themes.winterspelen.locations.bobslee_desc` | De snelste baan | The fastest track |
| `themes.winterspelen.locations.skipiste` | Skipiste | Ski Slope |
| `themes.winterspelen.locations.skipiste_desc` | De bergen in! | Into the mountains! |
| `themes.winterspelen.locations.ijsarena` | IJsarena | Ice Arena |
| `themes.winterspelen.locations.ijsarena_desc` | Schaatsen op het ijs | Skating on the ice |
| `themes.winterspelen.samples.winterdorp-wakingup` | Wakker worden | Waking up |
| `themes.winterspelen.samples.winterdorp-jumprope` | Touwtje springen | Jump rope |
| `themes.winterspelen.samples.winterdorp-hospital` | Ziekenhuis | Hospital |
| `themes.winterspelen.samples.winterdorp-hond` | Hond | Dog |
| `themes.winterspelen.samples.winterdorp-electric` | Elektrisch | Electric |
| `themes.winterspelen.samples.winterdorp-eating` | Eten | Eating |
| `themes.winterspelen.samples.winterdorp-coffee` | Koffie | Coffee |
| `themes.winterspelen.samples.skipiste-publiek` | Publiek | Crowd |
| `themes.winterspelen.samples.skipiste-robot-beeps` | Beeps | Beeps |
| `themes.winterspelen.samples.skipiste-snowboard` | Snowboard | Snowboard |
| `themes.winterspelen.samples.skipiste-stoeltjeslift` | Stoeltjeslift | Chair Lift |
| `themes.winterspelen.samples.skipiste-schans` | Schans | Ski Jump |
| `themes.winterspelen.samples.skipiste-ski-raket` | Raket | Rocket |
| `themes.winterspelen.samples.bobslee-kapot` | Kapot | Broken |
| `themes.winterspelen.samples.bobslee-reparatie` | Reparatie | Repair |
| `themes.winterspelen.samples.bobslee-ziekenboeg` | Ziekenboeg | First Aid |
| `themes.winterspelen.samples.bobslee-drone` | Drone | Drone |
| `themes.winterspelen.samples.bobslee-curlingisnext` | Curling is next | Curling is next |
| `themes.winterspelen.samples.bobslee-bobslee` | Bobslee | Bobsleigh |
| `themes.winterspelen.samples.ijsarena-go-team-robo` | Robo | Robo |
| `themes.winterspelen.samples.ijsarena-alarm` | Alarm | Alarm |
| `themes.winterspelen.samples.ijsarena-brancard` | Brancard | Stretcher |
| `themes.winterspelen.samples.ijsarena-juichen` | Juichen | Cheering |
| `themes.winterspelen.samples.ijsarena-lamp` | Lamp | Lamp |
| `themes.winterspelen.samples.ijsarena-werkplaats` | Werkplaats | Workshop |
| `themes.winterspelen.samples.ijsarena-puck` | Puck | Puck |
| `themes.winterspelen.samples.ijsarena-wagen` | Wagen | Cart |
| `themes.piraten.name` | Piraten | Pirates |
| `themes.piraten.description` | Grogkroeg, haven, schip, jungle en voodoo — vaar mee! | Tavern, harbour, ship, jungle and voodoo — set sail! |
| `themes.piraten.locations.grogkroeg` | De Dorstige Papegaai | The Thirsty Parrot |
| `themes.piraten.locations.grogkroeg_desc` | Een gezellige piratenkroeg | A cosy pirate tavern |
| `themes.piraten.locations.haven` | De Kade | The Harbour |
| `themes.piraten.locations.haven_desc` | Het haventje met steigers | The harbour with docks |
| `themes.piraten.locations.schip` | Het Schip | The Ship |
| `themes.piraten.locations.schip_desc` | Het dek van het piratenschip | The pirate ship's deck |
| `themes.piraten.locations.jungle` | Het Junglepad | The Jungle Trail |
| `themes.piraten.locations.jungle_desc` | Een weelderig junglepad | A lush jungle trail |
| `themes.piraten.locations.voodoohut` | De Voodoo-hut | The Voodoo Hut |
| `themes.piraten.locations.voodoohut_desc` | Een geheimzinnige voodoo-hut | A mysterious voodoo hut |
| `themes.piraten.samples.grogkroeg-accordeon` | Accordeon | Accordion |
| `themes.piraten.samples.grogkroeg-kroezen` | Proost | Cheers |
| `themes.piraten.samples.grogkroeg-papegaai` | Papegaai | Parrot |
| `themes.piraten.samples.grogkroeg-lach` | Lachbui | Laughter |
| `themes.piraten.samples.grogkroeg-deur` | Klapdeur | Door |
| `themes.piraten.samples.grogkroeg-dobbel` | Dobbelstenen | Dice |
| `themes.piraten.samples.grogkroeg-vat` | Vattrommel | Barrel |
| `themes.piraten.samples.grogkroeg-fluit` | Tinfluit | Tin whistle |
| `themes.piraten.samples.haven-meeuwen` | Meeuwen | Seagulls |
| `themes.piraten.samples.haven-golven` | Golven | Waves |
| `themes.piraten.samples.haven-scheepsbel` | Scheepsbel | Ship's bell |
| `themes.piraten.samples.haven-katrol` | Katrol | Pulley |
| `themes.piraten.samples.haven-kraan` | Laadkraan | Crane |
| `themes.piraten.samples.haven-kist` | Kisten | Crates |
| `themes.piraten.samples.haven-boei` | Belboei | Buoy |
| `themes.piraten.samples.schip-zeilen` | Zeilen | Sails |
| `themes.piraten.samples.schip-kanon` | Kanon | Cannon |
| `themes.piraten.samples.schip-anker` | Ankerketting | Anchor |
| `themes.piraten.samples.schip-zeemanslied` | Zeemanslied | Sea shanty |
| `themes.piraten.samples.schip-wind` | Wind | Wind |
| `themes.piraten.samples.schip-stuurwiel` | Stuurwiel | Wheel |
| `themes.piraten.samples.schip-kraaiennest` | Kraaiennest | Crow's nest |
| `themes.piraten.samples.jungle-apen` | Robot-apen | Robot monkeys |
| `themes.piraten.samples.jungle-vogels` | Junglevogels | Jungle birds |
| `themes.piraten.samples.jungle-waterval` | Waterval | Waterfall |
| `themes.piraten.samples.jungle-trommels` | Trommels | Drums |
| `themes.piraten.samples.jungle-krekels` | Krekels | Crickets |
| `themes.piraten.samples.jungle-kokosnoot` | Kokosnoot | Coconut |
| `themes.piraten.samples.jungle-slang` | Slang | Snake |
| `themes.piraten.samples.voodoohut-ketel` | Toverketel | Cauldron |
| `themes.piraten.samples.voodoohut-botten` | Botten | Bones |
| `themes.piraten.samples.voodoohut-gong` | Gong | Gong |
| `themes.piraten.samples.voodoohut-windgong` | Windgong | Chimes |
| `themes.piraten.samples.voodoohut-fluister` | Gefluister | Whisper |
| `themes.piraten.samples.voodoohut-druppel` | Druppel | Drip |
| `themes.piraten.samples.voodoohut-raaf` | Raaf | Raven |
| `themes.seasonBadge` | weer beschikbaar in {{month}} | available again in {{month}} |
| `themes.seasonSuffix` | (buiten seizoen) | (out of season) |

## start

| Sleutel | NL | EN |
|---|---|---|
| `start.startGame` | Start Spel | Start Game |
| `start.toStage` | Naar het podium | To the stage |
| `start.continueComposition` | Ga verder | Continue |
| `start.newComposition` | Nieuwe soundscape | New soundscape |
| `start.introTitle` | Zo werkt SoundScout | How SoundScout works |
| `start.introStart` | Aan de slag | Get started |
| `start.newTheme` | Nieuw thema: {{name}} | New theme: {{name}} |
| `start.haveCode` | Ik heb een code | I have a code |
| `start.backToChoices` | Terug | Back |
| `start.howItWorks` | Hoe werkt het? | How does it work? |
| `start.myCompositions` | Mijn soundscapes | My soundscapes |
| `start.tagline` | Ontdek geluiden, maak muziek! | Discover sounds, make music! |
| `start.loading` | Audio laden... | Loading audio... |
| `start.tutorialTitle` | Zo werkt SoundScout | How SoundScout works |
| `start.tutorialSteps.0` | Verken een locatie en klik op de geluiden die je hoort | Explore a location and click on the sounds you hear |
| `start.tutorialSteps.1` | Verzamel geluiden in je recorder | Collect sounds in your recorder |
| `start.tutorialSteps.2` | Ga naar de studio en sleep je geluiden op de tijdlijn | Go to the studio and drag your sounds onto the timeline |
| `start.tutorialSteps.3` | Combineer geluiden tot je eigen soundscape! | Combine sounds into your own soundscape! |
| `start.closeTutorial` | Begrepen! | Got it! |
| `start.videoTutorials` | Video uitleg | Video tutorials |
| `start.videoSoundScout` | SoundScout tutorial | SoundScout tutorial |
| `start.videoDashboard` | Docent dashboard tutorial | Teacher dashboard tutorial |
| `start.videoClipEdit` | Samples knippen, loopen en dupliceren | Trim, loop and duplicate samples |
| `start.videoSaveShare` | Bewaren, delen en exporteren | Save, share and export |
| `start.videoVolume` | Volume aanpassen | Adjust volume |
| `start.videoEffects` | Effecten toevoegen aan samples | Add effects to samples |
| `start.videoSections` | Secties en vormschema maken | Sections and form structure |
| `start.feedbackHint` | Hulp nodig of bug melden? | Need help or found a bug? |
| `start.teacherLink` | Ben je docent? | Are you a teacher? |
| `start.createdBy` | Gemaakt door Bert van Uffelen | Created by Bert van Uffelen |
| `start.aboutButton` | Over deze app | About this app |
| `start.continueToday` | vandaag {{time}} | today {{time}} |
| `start.headline` | Maak je eigen soundscape | Make your own soundscape |
| `start.chooseWorld` | Kies een wereld | Explore worlds |
| `start.forTeachers` | Voor docenten | For teachers |
| `start.heroAlt` | Tekening van een drukke kinderboerderij met dieren om naar te luisteren | Drawing of a busy petting farm full of animals to listen to |
| `start.aboutLink` | Over SoundScout | About SoundScout |
| `start.languageLabel` | Taal | Language |
| `start.continueLabel` | Verder waar je was | Carry on where you left off |
| `start.discard.title` | Deze gooi je weg | You will throw these away |
| `start.discard.keep` | Bewaren | Keep |
| `start.discard.confirm` | Weggooien | Throw away |
| `start.ownerCheck.title` | Hier staat nog een soundscape | There is still a soundscape here |
| `start.ownerCheck.mine` | Die is van mij | That one is mine |
| `start.ownerCheck.other` | Ik ben iemand anders | I am someone else |
| `start.ownerCheck.asideName` | Soundscape van eerder | Earlier soundscape |
| `start.heroStart` | Begin met componeren | Start composing |
| `start.lessonEnded` | De les is afgerond. | The lesson has ended. |
| `start.footerLabel` | Meer over SoundScout | More about SoundScout |

## newWork

| Sleutel | NL | EN |
|---|---|---|
| `newWork.title` | Nog een soundscape maken? | Make another soundscape? |
| `newWork.inClass` | Je werkt in {{className}}. | You're working in {{className}}. |
| `newWork.safe` | Je huidige soundscape is ingeleverd en blijft bewaard. | Your current soundscape has been handed in and stays saved. |
| `newWork.notSafe` | Je huidige soundscape is nog niet ingeleverd. Lever hem eerst in, of begin toch opnieuw. | Your current soundscape hasn't been handed in yet. Hand it in first, or start over anyway. |
| `newWork.same` | Nog één voor deze opdracht | Another one for this assignment |
| `newWork.samePraatplaat` | Nog één op een andere plek | Another one on a different spot |
| `newWork.samePraatplaatNote` | Je eerste soundscape blijft op de praatplaat staan. | Your first soundscape stays on the sound map. |
| `newWork.fresh` | Zelf iets nieuws | Something new on my own |
| `newWork.freshNote` | Dan werk je niet meer in {{className}}. | You'll no longer be working in {{className}}. |
| `newWork.error` | Dat lukte niet. Controleer je internet en probeer het opnieuw. | That didn't work. Check your internet and try again. |

## tutorial

| Sleutel | NL | EN |
|---|---|---|
| `tutorial.title` | Uitleg & video's | Tutorials & videos |
| `tutorial.back` | Terug | Back |
| `tutorial.quickStart` | In 4 stappen aan de slag | Get started in 4 steps |
| `tutorial.steps.0` | Verken een locatie en klik op geluiden | Explore a location and click on sounds |
| `tutorial.steps.1` | Verzamel geluiden in je recorder | Collect sounds in your recorder |
| `tutorial.steps.2` | Sleep je geluiden op de tijdlijn in de studio | Drag your sounds onto the timeline in the studio |
| `tutorial.steps.3` | Combineer, bewerk en maak je eigen soundscape! | Combine, edit and create your own soundscape! |
| `tutorial.forStudents` | Voor de componisten | For composers |
| `tutorial.forTeachers` | Voor de docenten | For teachers |
| `tutorial.backToOverview` | Alle video's | All videos |
| `tutorial.videos.soundscout` | SoundScout uitleg | SoundScout tutorial |
| `tutorial.videos.soundscout-desc` | Van locatie tot soundscape: zo werkt het | From location to soundscape: how it works |
| `tutorial.videos.clip-edit` | Knippen, loopen en dupliceren | Trim, loop and duplicate |
| `tutorial.videos.clip-edit-desc` | Bewerk je samples op de tijdlijn | Edit your samples on the timeline |
| `tutorial.videos.save-share` | Bewaren, delen en exporteren | Save, share and export |
| `tutorial.videos.save-share-desc` | Sla op, deel met een code of exporteer als MP3 | Save, share with a code or export as MP3 |
| `tutorial.videos.volume` | Volume aanpassen | Adjust volume |
| `tutorial.videos.volume-desc` | Regel het volume per track en per clip | Control volume per track and per clip |
| `tutorial.videos.effects` | Effecten toevoegen | Add effects |
| `tutorial.videos.effects-desc` | Pitch en reverb op je samples | Pitch and reverb on your samples |
| `tutorial.videos.sections` | Secties en vormschema | Sections and form structure |
| `tutorial.videos.sections-desc` | Geef structuur aan je soundscape | Give your soundscape structure |
| `tutorial.videos.dashboard` | Docent dashboard | Teacher dashboard |
| `tutorial.videos.dashboard-desc` | Klassen beheren en werk van leerlingen bekijken | Manage classes and review student work |

## location

| Sleutel | NL | EN |
|---|---|---|
| `location.backToMap` | Terug | Back |
| `location.toStudio` | Naar Studio | To Studio |
| `location.recorderFull` | Je recorder is vol! | Your recorder is full! |
| `location.goToStudio` | Naar de studio? | Go to the studio? |
| `location.moreLocations` | Nog een locatie? | Another location? |
| `location.stayHere` | Hier blijven | Stay here |
| `location.explore` | Verkennen | Explore |
| `location.panHint` | Sleep om rond te kijken | Drag to look around |
| `location.loadingError_one` | {{count}} geluid kon niet worden geladen | {{count}} sound could not be loaded |
| `location.loadingError_other` | {{count}} geluiden konden niet worden geladen | {{count}} sounds could not be loaded |
| `location.loadingErrorHint` | Controleer je internetverbinding en probeer opnieuw. | Check your internet connection and try again. |
| `location.notFound` | Locatie niet gevonden | Location not found |

## recorder

| Sleutel | NL | EN |
|---|---|---|
| `recorder.title` | Recorder | Recorder |
| `recorder.eject` | Verwijder | Remove |
| `recorder.preview` | Luister | Listen |
| `recorder.empty` | Leeg | Empty |

## studio

| Sleutel | NL | EN |
|---|---|---|
| `studio.title` | Studio | Studio |
| `studio.undo` | Ongedaan maken | Undo |
| `studio.redo` | Opnieuw | Redo |
| `studio.zoomIn` | Inzoomen | Zoom in |
| `studio.zoomOut` | Uitzoomen | Zoom out |
| `studio.zoomFit` | Volledige tijdlijn | Fit timeline |
| `studio.praatplaatZoomIn` | Zoom naar mijn plek | Zoom to my spot |
| `studio.praatplaatZoomOut` | Toon volledige afbeelding | Show full image |
| `studio.library` | Bibliotheek | Library |
| `studio.timeline` | Tijdlijn | Timeline |
| `studio.playhead` | Afspeelpositie | Playback position |
| `studio.backToLocation` | Terug naar plattegrond | Back to map |
| `studio.toStage` | Naar Podium | To the stage |
| `studio.emptyLibrary` | Ga eerst geluiden verzamelen! | Go collect some sounds first! |
| `studio.emptyLibraryHint` | Bezoek locaties op de kaart om geluiden te verzamelen. | Visit locations on the map to collect sounds. |
| `studio.dragHint` | Sleep geluiden naar de tijdlijn | Drag sounds to the timeline |
| `studio.addTrack` | spoor toevoegen | Add track |
| `studio.addTrackTitle` | Spoor toevoegen (nu {{count}} sporen, max 12) | Add a track (currently {{count}} tracks, max 12) |
| `studio.soloOn` | Alleen dit spoor horen (solo) | Hear only this track (solo) |
| `studio.soloOff` | Solo uitzetten | Turn solo off |
| `studio.extendTimelineTitle` | Tijdlijn 8 maten langer maken (nu {{maten}} maten, max 64) | Make the timeline 8 bars longer (currently {{maten}} bars, max 64) |
| `studio.shrinkTimelineTitle` | Tijdlijn 8 maten korter maken (nu {{maten}} maten, min 16) | Make the timeline 8 bars shorter (currently {{maten}} bars, min 16) |
| `studio.clipToolsHint` | Tik op een blok om het te bewerken. | Tap a block to edit it. |
| `studio.addToTrack` | Voeg {{name}} toe aan tijdlijn | Add {{name}} to timeline |
| `studio.dragToTimeline` | Sleep naar tijdlijn | Drag to timeline |
| `studio.trim` | Inkorten | Trim |
| `studio.duplicate` | Dupliceren | Duplicate |
| `studio.delete` | Verwijderen | Delete |
| `studio.volume` | Volume | Volume |
| `studio.trackVolume` | Volume spoor {{track}} | Volume track {{track}} |
| `studio.clipVolume` | Clip volume | Clip volume |
| `studio.volumeFor` | Volume voor {{name}} | Volume for {{name}} |
| `studio.volumeSliderHint` | Dubbelklik om te resetten | Double-click to reset |
| `studio.mute` | Dempen | Mute |
| `studio.unmute` | Dempen opheffen | Unmute |
| `studio.muted` | Gedempt | Muted |
| `studio.clipLabel` | Label | Label |
| `studio.clipLabelPlaceholder` | bijv. wind, tikken | e.g. wind, tapping |
| `studio.trackColor` | Kleur | Colour |
| `studio.noColor` | Geen kleur | No colour |
| `studio.effects` | Effecten | Effects |
| `studio.pitch` | Toonhoogte | Pitch |
| `studio.pitchLow` | Laag | Low |
| `studio.pitchHigh` | Hoog | High |
| `studio.reverbLabel` | Galm | Reverb |
| `studio.reverbDry` | Droog | Dry |
| `studio.reverbWet` | Galm | Wet |
| `studio.resetEffect` | Reset | Reset |
| `studio.fadeIn` | Fade in | Fade in |
| `studio.fadeOut` | Fade out | Fade out |
| `studio.fadeInDuration` | Fade in: {{duration}}s | Fade in: {{duration}}s |
| `studio.fadeOutDuration` | Fade out: {{duration}}s | Fade out: {{duration}}s |
| `studio.effectsModal.title` | Effecten | Effects |
| `studio.effectsModal.preview` | Voorbeeld | Preview |
| `studio.effectsModal.apply` | Toepassen | Apply |
| `studio.effectsModal.cancel` | Annuleren | Cancel |
| `studio.effectsModal.reset` | Reset | Reset |
| `studio.clearTimeline` | Wis tijdlijn | Clear timeline |
| `studio.clearConfirm` | Alles wissen? | Clear all? |
| `studio.trimModal.title` | Geluid inkorten | Trim sound |
| `studio.trimModal.preview` | Voorbeeld | Preview |
| `studio.trimModal.apply` | Toepassen | Apply |
| `studio.trimModal.cancel` | Annuleren | Cancel |
| `studio.trimModal.reset` | Reset | Reset |
| `studio.sections.markSection` | Markeer deel | Mark section |
| `studio.sections.sectionLabel` | Deel {{number}} | Section {{number}} |
| `studio.sections.editSection` | Deel bewerken | Edit section |
| `studio.sections.loopOn` | Loop deze sectie | Loop this section |
| `studio.sections.loopOff` | Stop loop van deze sectie | Stop looping this section |
| `studio.sections.deleteSection` | Deel verwijderen | Delete section |
| `studio.sections.lockedStoryboard` | Gekoppeld aan storyboard | Linked to storyboard |
| `studio.sections.colorLabel` | Kleur | Colour |
| `studio.sections.labelPlaceholder` | Label (bijv. Intro, A, B) | Label (e.g. Intro, A, B) |
| `studio.sections.maxReached` | Maximum aantal delen bereikt | Maximum number of sections reached |
| `studio.sections.needsPlayhead` | Zet de afspeellijn eerst op de plek waar het deel moet eindigen (speel af of klik op de tijdlijn) | Move the playhead to where the section should end first (press play or click the timeline). |
| `studio.sections.barLabel` | Secties | Sections |
| `studio.startBeat` | Begint op tel {{beat}} | Starts on beat {{beat}} |
| `studio.collectMore` | Verzamel meer geluiden | Collect more sounds |
| `studio.collectMoreShort` | Verzamelen | Collect |
| `studio.makeBar` | Maken | Create |
| `studio.addSequenceShort` | Sequence | Sequence |
| `studio.addEffectSound` | Geluidseffect | Sound effect |
| `studio.addEffectSoundShort` | Effect | Effect |
| `studio.effectPickerTitle` | Van welk geluid maak je een effect? | Which sound do you want to make an effect from? |
| `studio.effectPickerHint` | Het oude geluid blijft gewoon staan. Je effect wordt een nieuw geluid. | The original sound stays where it is. Your effect becomes a new sound. |
| `studio.editEffectSound` | Klik om aan te passen, sleep om te plaatsen | Click to change, drag to place |
| `studio.effectSoundName` | {{name}} effect | {{name}} effect |
| `studio.effectSoundNameN` | {{name}} effect {{number}} | {{name}} effect {{number}} |
| `studio.effectSoundUpdated` | {{name}} is aangepast, ook op de tijdlijn. | {{name}} has been changed, also on the timeline. |
| `studio.deleteEffectSound` | Verwijderen | Delete |
| `studio.deleteEffectSoundTitle` | {{name}} verwijderen? | Delete {{name}}? |
| `studio.deleteEffectSoundText` | Het geluidseffect verdwijnt uit je bibliotheek. Wat al op de tijdlijn staat, blijft staan. | The sound effect disappears from your library. Anything already on the timeline stays where it is. |
| `studio.effectSoundDeleted` | {{name}} is verwijderd. | {{name}} has been deleted. |

## transport

| Sleutel | NL | EN |
|---|---|---|
| `transport.play` | Afspelen | Play |
| `transport.pause` | Pauze | Pause |
| `transport.stop` | Stop | Stop |
| `transport.rewind` | Terug | Rewind |
| `transport.loop` | Herhalen | Loop |
| `transport.loopChoose` | Wat wil je herhalen? | What do you want to loop? |
| `transport.loopWhole` | Hele soundscape | Whole soundscape |
| `transport.loopSection` | Deze sectie | This section |
| `transport.loopSectionHint` | Maak eerst een sectie | Mark a section first |
| `transport.loopSectionBadge` | sectie | section |
| `transport.loopStop` | Klik om te stoppen met herhalen | Click to stop looping |
| `transport.clearAll` | Alles wissen | Clear all |
| `transport.confirmClear` | Weet je het zeker? | Are you sure? |

## stage

| Sleutel | NL | EN |
|---|---|---|
| `stage.handedInCelebration` | Ingeleverd! | Handed in! |
| `stage.title` | Het Podium | The Stage |
| `stage.backToStudio` | Terug naar Studio | Back to the studio |
| `stage.playAgain` | Opnieuw afspelen | Play again |
| `stage.share` | Delen | Share |
| `stage.nameComposition` | Geef je soundscape een naam | Name your soundscape |
| `stage.namePlaceholder` | Mijn soundscape | My soundscape |
| `stage.nameHint` | Tip: geen achternaam in je titel. | Tip: don't include your last name in the title. |
| `stage.newComposition` | Nieuwe soundscape | New soundscape |
| `stage.nowPlaying` | Nu speelt... | Now playing... |
| `stage.cancel` | Annuleer | Cancel |
| `stage.save` | Opslaan | Save |
| `stage.saved` | Opgeslagen! | Saved! |
| `stage.saveTitle` | Soundscape opslaan | Save soundscape |
| `stage.saveWarning` | Je soundscape wordt opgeslagen in deze browser. Wis je je browsergegevens, dan ben je hem kwijt. | Your soundscape is saved in this browser. If you clear your browser data, it will be lost. |
| `stage.dontShowAgain` | Niet meer tonen | Don't show again |
| `stage.download` | Download MP3 | Download MP3 |
| `stage.exporting` | Exporteren... | Exporting... |
| `stage.exportSuccess` | Gelukt! Je MP3 wordt gedownload. | Success! Your MP3 is downloading. |
| `stage.exportError` | Export mislukt. Probeer opnieuw. | Export failed. Please try again. |
| `stage.downloadVideo` | Download Video | Download video |
| `stage.exportingVideo` | Video maken... | Creating video... |
| `stage.videoExportSuccess` | Video is gedownload! | Video downloaded! |
| `stage.praatplaatSubmitted` | Je soundscape staat op de praatplaat! | Your soundscape is on the sound map! |
| `stage.yourCodeTitle` | Jouw code: | Your save code: |
| `stage.yourCodeHint` | Bewaar deze code goed! Hiermee zie je later de feedback van je docent (Startscherm → "Ik heb een code"). | Keep this code safe! Use it later to see your teacher's feedback (Start screen → "I have a code"). |
| `stage.praatplaatSuccessTitle` | Gelukt! | Success! |
| `stage.praatplaatSuccessMessage` | Je soundscape staat op de praatplaat. Je docent kan hem nu laten horen op het digibord! | Your soundscape is on the sound map. Your teacher can now play it on the whiteboard! |
| `stage.praatplaatContinue` | Ga verder met deze soundscape | Continue with this soundscape |
| `stage.praatplaatNewSpot` | Kies een nieuwe plek | Choose a new spot |
| `stage.newSpotConfirm` | Weet je zeker dat je een nieuwe plek wilt kiezen? Je huidige soundscape en verzamelde geluiden ben je dan kwijt. | Are you sure you want to choose a new spot? You will lose your current soundscape and collected sounds. |
| `stage.videoNotSupported` | Video export niet beschikbaar op deze browser | Video export isn't available in this browser |
| `stage.subtitle` | Jouw soundscape | Your soundscape |
| `stage.shareWithTeacher` | Deel met docent | Share with teacher |
| `stage.defaultName` | Mijn soundscape | My soundscape |
| `stage.saveAndShare` | Opslaan & Delen | Save & share |
| `stage.actionsTitle` | Opslaan en delen | Save and share |
| `stage.actionsSubtitle` | Wat wil je met je soundscape doen? | What do you want to do with your soundscape? |
| `stage.colSelf` | Voor jezelf | For yourself |
| `stage.colClass` | Voor de klas | For your class |
| `stage.colShare` | Delen met anderen | Share with others |
| `stage.actionsSaveHint` | Op dit apparaat | On this device |
| `stage.classNotYetSubmitted` | Klik op Lever in om in te leveren bij {{className}}. | Click Hand in to send it to {{className}}. |
| `stage.teacherOnly` | Alleen zichtbaar voor docenten | Visible to teachers only |
| `stage.actionsOnlineHint` | Verder werken op een ander apparaat | Continue working on another device |
| `stage.actionsShareHint` | Maak een luisterlink voor iedereen | Create a listening link anyone can open |
| `stage.actionsTeacherHint` | Stuur naar je docent via klascode | Send it to your teacher with a class code |
| `stage.actionsExportMp3Hint` | Download als audiobestand | Download as audio file |
| `stage.actionsExportVideoHint` | Download als video met afbeeldingen | Download as video with images |
| `stage.actionsTemplateHint` | Maak een opdracht voor leerlingen | Create an assignment for students |
| `stage.actionsNameRequired` | Geef je soundscape eerst een naam (bovenaan het podium). Daarna kun je opslaan en delen. | Give your soundscape a name first (at the top of the stage). Then you can save and share it. |
| `stage.saveQuotaError` | Opslag vol. Verwijder een oude soundscape om ruimte te maken. | Storage full. Delete an old soundscape to make space. |
| `stage.saveGenericError` | Opslaan mislukt. Probeer het opnieuw. | Save failed. Please try again. |
| `stage.syncSuccess` | Online kopie bijgewerkt | Online copy updated |
| `stage.syncFailed` | Online kopie niet bijgewerkt — controleer je internetverbinding | Online copy not updated — check your internet connection |
| `stage.presentButton` | Presenteren op het digibord | Present on the whiteboard |
| `stage.actionsPresentHint` | Laat je soundscape groot zien en horen | Show and play your soundscape full screen |
| `stage.submitToClass` | Lever in | Hand in |
| `stage.resubmitToClass` | Opnieuw inleveren | Hand in again |
| `stage.submitToClassHint` | Sla op en stuur naar {{className}} | Save and send to {{className}} |
| `stage.exportKeepTabOpen` | Bezig met exporteren — houd dit tabblad zichtbaar, anders pauzeert de browser de export. | Exporting — keep this tab visible, otherwise the browser pauses the export. |
| `stage.exportReadyMp3` | MP3 gedownload! | MP3 downloaded! |
| `stage.exportReadyVideo` | Video gedownload! | Video downloaded! |
| `stage.exportMissingSamples_one` | Let op: {{count}} geluid kon niet worden geladen en ontbreekt in de export. | Note: {{count}} sound could not be loaded and is missing from the export. |
| `stage.exportMissingSamples_other` | Let op: {{count}} geluiden konden niet worden geladen en ontbreken in de export. | Note: {{count}} sounds could not be loaded and are missing from the export. |
| `stage.exportRealtimeFallback` | Let op: bij de snelle export ging iets mis. Je soundscape is daarom opnieuw opgenomen en klinkt precies zoals in de app. | Note: something went wrong with the fast export, so your soundscape was recorded again. It sounds exactly like in the app. |
| `stage.videoMissingImages_one` | Let op: {{count}} afbeelding kon niet worden geladen (zwart beeld in de video). | Note: {{count}} image could not be loaded (black frame in the video). |
| `stage.videoMissingImages_other` | Let op: {{count}} afbeeldingen konden niet worden geladen (zwart beeld in de video). | Note: {{count}} images could not be loaded (black frames in the video). |
| `stage.videoNoContent` | Geen clips op de tijdlijn en geen afbeeldingen | No clips on the timeline and no images |
| `stage.videoNoImages` | Geen afbeeldingen konden worden geladen | No images could be loaded |

## podium

| Sleutel | NL | EN |
|---|---|---|
| `podium.yourSoundscape` | Jouw soundscape | Your soundscape |
| `podium.studio` | Studio | Studio |
| `podium.noClass` | Zonder klas | No class |
| `podium.saved` | Bewaard | Saved |
| `podium.titlePlaceholder` | Nog geen titel | No title yet |
| `podium.titleLabel` | Titel van je soundscape | Title of your soundscape |
| `podium.assignment.title` | Opdracht | Assignment |
| `podium.assignment.time` | Tijd: {{label}} | Time: {{label}} |
| `podium.assignment.defaultNote` | Dit is de standaarduitleg. Je docent heeft geen eigen kaart gemaakt. | This is the standard explanation. Your teacher didn't make their own card. |
| `podium.assignment.instructions` | Uitleg bij de opdracht: | About this assignment: |
| `podium.state.busy` | Nu bezig | In progress |
| `podium.state.todo` | Nog te doen | To do |
| `podium.state.locked` | Nog niet | Not yet |
| `podium.listen.title` | Luister naar je soundscape | Listen to your soundscape |
| `podium.listen.text` | Luister en kijk naar jouw soundscape op volledig scherm. | Listen to and watch your soundscape full screen. |
| `podium.listen.button` | Luister | Listen |
| `podium.listen.again` | Nog een keer | Listen again |
| `podium.listen.done` | Geluisterd | Listened |
| `podium.titleStep.title` | Geef je soundscape een titel | Give your soundscape a title |
| `podium.titleStep.placeholder` | Typ een titel… | Type a title… |
| `podium.titleStep.dice` | Kies een willekeurige titel | Pick a random title |
| `podium.titleStep.confirm` | Dit is mijn titel | This is my title |
| `podium.titleStep.tip` | Tip: geen achternaam in je titel. | Tip: don't include your last name in the title. |
| `podium.titleStep.auto` | Je docent kiest de titels automatisch. | Your teacher has titles chosen automatically. |
| `podium.spot.title` | Je plek op de praatplaat | Your spot on the sound map |
| `podium.spot.text` | Je plek staat als pin op de plaat. | Your spot is marked with a pin. |
| `podium.spot.move` | Kies een andere plek | Choose another spot |
| `podium.spot.zoomIn` | Zoom in op mijn plek | Zoom in on my spot |
| `podium.spot.zoomOut` | Hele plaat | Whole picture |
| `podium.spot.done` | Gekozen | Chosen |
| `podium.hand.title` | Lever in bij {{className}} | Hand in to {{className}} |
| `podium.hand.titlePraatplaat` | Zet je soundscape op de praatplaat | Put your soundscape on the sound map |
| `podium.hand.button` | Lever in | Hand in |
| `podium.hand.buttonPraatplaat` | Zet op de praatplaat | Put it on the sound map |
| `podium.hand.version` | Lever versie {{n}} in | Hand in version {{n}} |
| `podium.hand.done` | Versie {{n}} · {{time}} | Version {{n}} · {{time}} |
| `podium.hand.changed` | Iets veranderd: lever versie {{n}} in | Changed: hand in version {{n}} |
| `podium.hand.changedSince` | Je hebt iets veranderd sinds versie {{n}}. | You've changed something since version {{n}}. |
| `podium.hand.sending` | Versturen… | Sending… |
| `podium.hand.sees` | Je docent ziet je titel en je schuilnaam, niet je echte naam. | Your teacher sees your title and your nickname, not your real name. |
| `podium.save.title` | Bewaar je soundscape | Save your soundscape |
| `podium.save.text` | Je krijgt een code. Daarmee kan je overal verder met jouw soundscape. | You get a code. Use it to keep working on your soundscape anywhere. |
| `podium.save.button` | Bewaar | Save |
| `podium.save.update` | Bewaar je wijzigingen | Save your changes |
| `podium.save.changed` | Iets veranderd: bewaar opnieuw | Changed: save again |
| `podium.save.updateText` | Je wijzigingen gaan naar dezelfde code. | Your changes go to the same code. |
| `podium.save.saving` | Bewaren… | Saving… |
| `podium.save.haveClass` | Heb je een klascode? Lever in bij je docent | Got a class code? Hand it in to your teacher |
| `podium.post.title` | Feedback van je docent | Feedback from your teacher |
| `podium.post.read` | Gelezen | Read |
| `podium.post.improve` | Ga verbeteren | Improve it |
| `podium.post.done` | Gelezen | Read |
| `podium.peer.title` | Feedback klasgenoten | Feedback for classmates |
| `podium.peer.text` | Luister naar 3 klasgenoten en geef sterren. Niemand weet dat jij het bent. | Listen to 3 classmates and give stars. Nobody knows it's you. |
| `podium.peer.start` | Start feedback | Start feedback |
| `podium.peer.more` | Verder met feedback | Continue feedback |
| `podium.peer.progress` | {{n}} van 3 | {{n}} of 3 |
| `podium.peer.locked` | Kan na het inleveren | Available after handing in |
| `podium.export.title` | Exporteer jouw soundscape | Export your soundscape |
| `podium.export.music` | Muziek | Music |
| `podium.export.musicSub` | MP3 | MP3 |
| `podium.export.video` | Video | Video |
| `podium.export.videoSub` | met beelden | with pictures |
| `podium.export.videoNone` | geen beeld | no picture |
| `podium.export.card` | Muziekkaart | Music card |
| `podium.export.cardSub` | thuis verder | continue at home |
| `podium.export.cardLockedClass` | na inleveren | after handing in |
| `podium.export.cardLockedSave` | na bewaren | after saving |
| `podium.export.share` | Delen | Share |
| `podium.export.shareSub` | luisterlink | listening link |
| `podium.export.done` | Geëxporteerd | Exported |
| `podium.export.makingMusic` | Muziek maken… {{pct}}% | Making music… {{pct}}% |
| `podium.export.makingVideo` | Video maken… {{pct}}% | Making video… {{pct}}% |
| `podium.doneAll` | Klaar! Je soundscape is ingeleverd. | Done! Your soundscape has been handed in. |
| `podium.doneAllSaved` | Klaar! Je soundscape is bewaard. | Done! Your soundscape is saved. |
| `podium.foot.back` | Nog iets veranderen? Ga terug naar de Studio | Want to change something? Go back to the studio |
| `podium.foot.moreSounds` | Meer geluiden zoeken | Find more sounds |
| `podium.foot.new` | Nieuwe soundscape | New soundscape |
| `podium.card.title` | Je muziekkaart | Your music card |
| `podium.card.label` | Mijn muziekkaart | My music card |
| `podium.card.hint` | Thuis verder? Scan of typ de code op soundscout.nl | Continue at home? Scan or type the code at soundscout.nl |
| `podium.card.text` | Maak er een foto van of schrijf de code op. | Take a photo or write the code down. |
| `podium.join.title` | Lever in bij je docent | Hand it in to your teacher |
| `podium.join.text` | Typ de klascode die op het bord staat. | Type the class code on the board. |
| `podium.join.checking` | Zoeken… | Looking… |
| `podium.join.found` | {{className}} gevonden | {{className}} found |
| `podium.join.notFound` | Deze klascode bestaat niet, of de klas heeft nu geen opdracht. Kijk de cijfers na of vraag het je docent. | This class code doesn't exist, or the class has no assignment right now. Check the digits or ask your teacher. |
| `podium.join.praatplaat` | Deze klas werkt met een praatplaat. Ga naar het begin, kies 'Ik heb een code' en typ daar de klascode. | This class is working with a sound map. Go back to the start, choose 'I have a code' and type the class code there. |
| `podium.join.error` | Dat lukte niet. Controleer je internet en probeer het opnieuw. | That didn't work. Check your internet and try again. |
| `podium.join.button` | Lever in | Hand in |
| `podium.join.buttonAnyway` | Toch inleveren | Hand in anyway |
| `podium.join.assignment` | Opdracht: {{name}} | Assignment: {{name}} |
| `podium.teacher.label` | Docent | Teacher |
| `podium.teacher.present` | Presenteren op het digibord | Present on the whiteboard |
| `podium.teacher.template` | Opslaan als opdracht | Save as assignment |
| `podium.controls.restart` | Opnieuw vanaf het begin | Start again from the beginning |
| `podium.controls.seek` | Spring naar een plek in je soundscape | Jump to a point in your soundscape |
| `podium.controls.image` | Afbeelding {{n}} | Picture {{n}} |
| `podium.assignmentChanged` | Je docent heeft de opdracht veranderd. Maak deze soundscape af, of kies "Nieuwe soundscape" voor de nieuwe opdracht. | Your teacher has changed the assignment. Finish this soundscape, or choose "New soundscape" for the new assignment. |
| `podium.finish.button` | Klaar, ik stop | I'm done |
| `podium.finish.title` | Klaar met werken? | Finished working? |
| `podium.finish.text` | Ingeleverd. Je werk gaat nu van deze computer af. | Handed in. Your work now leaves this computer. |
| `podium.finish.code` | Later verder? Je code: | Want to continue later? Your code: |

## editor

| Sleutel | NL | EN |
|---|---|---|
| `editor.copyFailed` | Kopiëren mislukt. Gebruik de download knop. | Copy failed. Use the download button. |

## compositions

| Sleutel | NL | EN |
|---|---|---|
| `compositions.title` | Mijn soundscapes | My soundscapes |
| `compositions.back` | Terug | Back |
| `compositions.play` | Afspelen | Play |
| `compositions.delete` | Verwijderen | Delete |
| `compositions.cancel` | Annuleren | Cancel |
| `compositions.deleteTitle` | Soundscape verwijderen | Delete soundscape |
| `compositions.deleteConfirm` | Weet je zeker dat je "{{name}}" wilt verwijderen? Dit kan niet ongedaan worden. | Are you sure you want to delete "{{name}}"? This cannot be undone. |
| `compositions.emptyTitle` | Nog geen soundscapes | No soundscapes yet |
| `compositions.emptyDescription` | Je opgeslagen soundscapes verschijnen hier. | Your saved soundscapes will appear here. |
| `compositions.startNew` | Nieuwe soundscape maken | Make a new soundscape |
| `compositions.storageWarning` | Soundscapes worden opgeslagen in deze browser. Wis je je browsergegevens, dan ben je ze kwijt. | Soundscapes are saved in this browser. If you clear your browser data, they will be lost. |
| `compositions.corruptLoadWarning_one` | {{count}} soundscape kon niet worden geladen. | {{count}} soundscape could not be loaded. |
| `compositions.corruptLoadWarning_other` | {{count}} soundscapes konden niet worden geladen. | {{count}} soundscapes could not be loaded. |
| `compositions.code` | Code | Code |
| `compositions.noClass` | Zonder klas | No class |
| `compositions.showCode` | Toon code | Show code |
| `compositions.trackCount_one` | {{count}} spoor | {{count}} track |
| `compositions.trackCount_other` | {{count}} sporen | {{count}} tracks |

## locations

| Sleutel | NL | EN |
|---|---|---|
| `locations.boerderij.name` | De Kinderboerderij | The Petting Zoo |
| `locations.boerderij.description` | Een gezellige kinderboerderij vol dierengeluiden | A cosy petting zoo full of animal sounds |
| `locations.speeltuin.name` | De Speeltuin | The Playground |
| `locations.speeltuin.description` | Een vrolijke speeltuin vol kinderpret | A cheerful playground full of kids having fun |
| `locations.metro.name` | Het Metrostation | The Metro Station |
| `locations.metro.description` | Een druk metrostation met stadse geluiden | A busy metro station with urban sounds |
| `locations.gymzaal.name` | De Gymzaal | The Gym |
| `locations.gymzaal.description` | Een sportieve gymzaal vol actieve geluiden | A sporty gym full of active sounds |
| `locations.muziekwinkel.name` | Het Muzieklokaal | The Music Room |
| `locations.muziekwinkel.description` | Een gezellig muzieklokaal vol instrumenten | A cosy music room full of instruments |
| `locations.klaslokaal.name` | Het Klaslokaal | The Classroom |
| `locations.klaslokaal.description` | Een vrolijk klaslokaal vol met activiteiten | A cheerful classroom full of activities |

## samples

| Sleutel | NL | EN |
|---|---|---|
| `samples.boerderij-lach` | Lach | Laugh |
| `samples.boerderij-geit` | Geit | Goat |
| `samples.boerderij-hond` | Hond | Dog |
| `samples.boerderij-kippen` | Kippen | Chickens |
| `samples.boerderij-koe` | Koe | Cow |
| `samples.boerderij-paard` | Paard | Horse |
| `samples.speeltuin-drone` | Drone | Drone |
| `samples.speeltuin-skateboard` | Skateboard | Skateboard |
| `samples.speeltuin-vissen` | Vissen | Fishing |
| `samples.speeltuin-voetbal` | Voetbal | Football |
| `samples.speeltuin-zandbak` | Zandbak | Sandpit |
| `samples.speeltuin-robot` | Robot | Robot |
| `samples.metro-train` | Metro | Train |
| `samples.metro-announcement` | Omroep | Announcement |
| `samples.metro-doors` | Deuren | Doors |
| `samples.gymzaal-bal` | Bal | Ball |
| `samples.gymzaal-fluitje` | Fluitje | Whistle |
| `samples.gymzaal-karate` | Karate | Karate |
| `samples.gymzaal-robot-smiling` | Smiling | Smiling |
| `samples.gymzaal-rolschaatsen` | Rolschaatsen | Roller Skating |
| `samples.gymzaal-vallen` | Vallen | Falling |
| `samples.muziekwinkel-drums` | Drums | Drums |
| `samples.muziekwinkel-brass` | Koperblazers | Brass |
| `samples.muziekwinkel-bass` | Basgitaar | Bass |
| `samples.muziekwinkel-guitar` | Gitaar | Guitar |
| `samples.muziekwinkel-strings` | Strijkers | Strings |
| `samples.muziekwinkel-piano` | Piano | Piano |
| `samples.klaslokaal-beker-gevallen` | Beker | Cup |
| `samples.klaslokaal-bijen` | Bijen | Bees |
| `samples.klaslokaal-blokken-stapelen` | Blokken | Blocks |
| `samples.klaslokaal-lachen-emoji` | Lachen | Laugh |
| `samples.klaslokaal-schilderen` | Schilderen | Painting |
| `samples.klaslokaal-tekenen` | Tekenen | Drawing |
| `samples.klaslokaal-vallende-bouten` | Bouten | Bolts |

## feedback

| Sleutel | NL | EN |
|---|---|---|
| `feedback.helpButton` | Hulp nodig? | Need help? |
| `feedback.errorButton` | Stuur foutmelding | Report error |
| `feedback.titleError` | Foutmelding versturen | Report an error |
| `feedback.titleFeedback` | Hulp nodig? | Need help? |
| `feedback.errorIntro` | Er is een fout opgetreden. Wil je deze melden zodat we het kunnen oplossen? | An error occurred. Would you like to report it so we can fix it? |
| `feedback.feedbackIntro` | Wat voor probleem heb je? | What kind of problem do you have? |
| `feedback.errorCodeLabel` | Foutcode (klik om te bekijken) | Error code (click to view) |
| `feedback.whatHappened` | Wat deed je toen dit gebeurde? | What were you doing when this happened? |
| `feedback.whatHappenedPlaceholder` | Bijv. ik klikte op de play knop en toen... | E.g. I clicked the play button and then... |
| `feedback.descriptionLabel` | Beschrijf je probleem | Describe your problem |
| `feedback.descriptionPlaceholder` | Vertel wat er mis gaat... | Tell us what's going wrong... |
| `feedback.descriptionHint` | Minimaal 10 karakters | At least 10 characters |
| `feedback.noNamesStudent` | Schrijf geen namen op. | Do not write any names. |
| `feedback.noNamesTeacher` | Zet geen namen van leerlingen in je bericht. | Please don't include pupils' names in your message. |
| `feedback.emailLabel` | Email (optioneel) | Email (optional) |
| `feedback.emailPlaceholder` | Voor eventuele follow-up vragen | For follow-up questions |
| `feedback.submitError` | Stuur foutmelding | Report error |
| `feedback.submitFeedback` | Verstuur | Send |
| `feedback.submitting` | Versturen... | Sending... |
| `feedback.successTitle` | Bedankt! | Thank you! |
| `feedback.successMessage` | We hebben je bericht ontvangen en kijken er zo snel mogelijk naar. | We received your message and will look into it as soon as possible. |
| `feedback.close` | Sluiten | Close |
| `feedback.rateLimitMessage` | Je kunt over {{seconds}} seconden opnieuw feedback sturen. | You can send feedback again in {{seconds}} seconds. |
| `feedback.categories.bug.label` | Iets werkt niet | Something's broken |
| `feedback.categories.bug.desc` | Er gaat iets fout | Something isn't working |
| `feedback.categories.confusion.label` | Ik snap het niet | I don't understand |
| `feedback.categories.confusion.desc` | Iets is onduidelijk | Something is unclear |
| `feedback.categories.other.label` | Anders | Other |
| `feedback.categories.other.desc` | Andere feedback | Other feedback |
| `feedback.validation.categoryRequired` | Kies een categorie | Please select a category |
| `feedback.validation.messageRequired` | Beschrijf je probleem | Please describe your problem |
| `feedback.validation.messageTooShort` | Minimaal 10 karakters | Minimum 10 characters |
| `feedback.validation.emailInvalid` | Ongeldig email adres | Invalid email address |
| `feedback.error.sendFailed` | Versturen mislukt. Probeer het later opnieuw. | Failed to send. Please try again later. |
| `feedback.error.networkError` | Geen internetverbinding | No internet connection |
| `feedback.error.notConfigured` | Feedback systeem is niet geconfigureerd | Feedback system is not configured |

## share

| Sleutel | NL | EN |
|---|---|---|
| `share.shareLink` | Deel link | Share link |
| `share.confirmDescription` | Je krijgt een luisterlink die 30 dagen geldig is. Iedereen met de link of code kan je soundscape beluisteren. | You will get a listening link that works for 30 days. Anyone with the link or code can listen to your soundscape. |
| `share.generateLink` | Link aanmaken | Create link |
| `share.generating` | Link wordt aangemaakt... | Creating link... |
| `share.linkReady` | Je link is klaar! | Your link is ready! |
| `share.copyLink` | Kopieer link | Copy link |
| `share.copied` | Gekopieerd! | Copied! |
| `share.expiresIn` | Link verloopt na 30 dagen | Link expires in 30 days |
| `share.code` | Code | Code |
| `share.codeDescription` | Of deel deze code — de ontvanger kan deze invoeren op het startscherm | Or share this code — the recipient can enter it on the start screen |
| `share.expired` | Deze link is verlopen | This link has expired |
| `share.notFound` | Soundscape niet gevonden | Soundscape not found |
| `share.loading` | Soundscape laden... | Loading soundscape... |
| `share.listenPlaceholder` | Voer code in | Enter code |
| `share.listen` | Open | Open |
| `share.invalidCode` | Voer een geldige code in | Please enter a valid code |
| `share.codeNotFound` | Code niet gevonden. Controleer het aantal tekens en of de code klopt. | Code not found. Check that it has the right number of characters and is typed correctly. |
| `share.noPraatplaat` | Er is geen actieve praatplaat voor deze klascode. Vraag je docent. | No active sound map for this class code. Ask your teacher. |
| `share.noActiveAssignment` | Er is geen actieve opdracht voor deze klascode. Vraag je docent. | No active assignment for this class code. Ask your teacher. |
| `share.lookupError` | Er ging iets mis bij het opzoeken. Probeer opnieuw. | Something went wrong. Please try again. |
| `share.classCodeNotFound` | Deze klascode bestaat niet. Kijk nog eens goed naar de cijfers. | This class code doesn't exist. Check the digits again. |
| `share.classBusy` | Het is even heel druk. Wacht een paar tellen en probeer het opnieuw. | It's very busy right now. Wait a few seconds and try again. |
| `share.loadFailed` | Laden is niet gelukt. Probeer het opnieuw. | Loading failed. Please try again. |
| `share.destinationTitle` | Gevonden! Waar wil je heen? | Found it! Where do you want to go? |
| `share.destStudio` | Studio | Studio |
| `share.destStudioHint` | Ga verder met je soundscape | Keep working on your soundscape |
| `share.destStage` | Podium | Stage |
| `share.destStageHint` | Presentatie en feedback | Listen and see your feedback |
| `share.backToStart` | Terug naar SoundScout | Back to SoundScout |
| `share.viewCount` | {{count}}x beluisterd |  |
| `share.by` | Door | By |
| `share.errorGeneric` | Er ging iets mis. Probeer opnieuw. | Something went wrong. Please try again. |
| `share.loadingSamples` | Samples laden... | Loading samples... |
| `share.openComposition` | Open soundscape | Open soundscape |
| `share.codeKinds.classLabel` | 4 cijfers | 4 digits |
| `share.codeKinds.classText` | klascode van je docent | class code from your teacher |
| `share.codeKinds.saveLabel` | 6 tekens | 6 characters |
| `share.codeKinds.saveText` | bewaarcode: verder met je soundscape | save code: keep working on your soundscape |
| `share.codeKinds.listenLabel` | 8 tekens | 8 characters |
| `share.codeKinds.listenText` | luistercode: luister naar een soundscape | listening code: listen to a soundscape |

## assignments

| Sleutel | NL | EN |
|---|---|---|
| `assignments.chooseTitle` | Opdracht activeren | Activate assignment |
| `assignments.chooseDescription` | Kies een template, praatplaat of storyboard om te activeren voor deze klas. | Choose a template, sound map or storyboard to activate for this class. |
| `assignments.cardLabel` | Opdrachtkaart (optioneel) | Assignment card (optional) |
| `assignments.cardDefault` | Standaard uitleg | Default explanation |
| `assignments.cardNone` | Geen eigen kaart — toon standaard uitleg | No custom card — show default explanation |
| `assignments.praatplaatThemeLabel` | Geluiden uit dit thema | Sounds from this theme |
| `assignments.praatplaatThemeHint` | De leerling verzamelt bij deze praatplaat geluiden uit dit thema. | For this sound map the student collects sounds from this theme. |
| `assignments.activate` | Activeren | Activate |
| `assignments.activateError` | Kon opdracht niet activeren | Could not activate assignment |
| `assignments.deactivate` | Deactiveren | Deactivate |
| `assignments.deactivateConfirm` | Weet je zeker dat je deze opdracht wilt deactiveren? Leerlingen kunnen dan niet meer via de klascode aan deze opdracht werken. | Are you sure you want to deactivate this assignment? Students will no longer be able to work on this assignment via the class code. |
| `assignments.deactivateError` | Kon opdracht niet deactiveren | Could not deactivate assignment |
| `assignments.noAssignments` | Nog geen opdrachten beschikbaar. Maak eerst een template of praatplaat aan. | No assignments available yet. Create a template or sound map first. |
| `assignments.createPraatplaatForClass` | Nieuwe praatplaat voor deze klas | New sound map for this class |
| `assignments.activeTitle` | Actieve opdracht voor deze klas | Active assignment for this class |
| `assignments.activeDescription` | Leerlingen die inloggen met de klascode komen direct in deze opdracht terecht. | Students who log in with the class code will go directly to this assignment. |
| `assignments.noActive` | Geen actieve opdracht voor deze klas. | No active assignment for this class. |
| `assignments.noActiveGuidance` | Kies wat je klas gaat doen. Leerlingen met code {{code}} komen er direct in. | Choose what your class will do. Students with code {{code}} join instantly. |
| `assignments.activateButton` | Opdracht activeren | Activate assignment |
| `assignments.changeButton` | Wijzig | Change |
| `assignments.activatedAt` | Geactiveerd op {{date}} | Activated on {{date}} |
| `assignments.pastTitle` | Eerdere opdrachten | Previous assignments |
| `assignments.pastDescription` | Opdrachten die eerder zijn uitgevoerd. Je kunt deze opnieuw activeren. | Assignments that were previously used. You can reactivate these. |
| `assignments.changeAssignment` | Wijzig opdracht | Change assignment |
| `assignments.pickPrompt` | Kies wat je klas gaat doen. Leerlingen met code {{code}} komen er direct in. | Choose what your class will do. Students with code {{code}} join instantly. |
| `assignments.previewLabel` | Voorbeeld | Preview |
| `assignments.previewEmpty` | Kies links een optie om een voorbeeld te zien. | Select an option on the left to see a preview. |
| `assignments.activatedMessage` | Opdracht is actief! Leerlingen voeren deze klascode in: | Assignment is active! Students enter this class code: |
| `assignments.noActiveTitle` | Geen actieve opdracht | No active assignment |
| `assignments.noActiveExplain` | Er staat niets klaar voor deze klas. Leerlingen die code {{code}} invoeren kunnen nu vrij componeren. Kies hieronder een opdracht om er wél iets voor klaar te zetten. | Nothing is set up for this class. Students who enter code {{code}} can compose freely for now. Choose an assignment below to set something up. |
| `assignments.reactivate` | Activeer | Activate |
| `assignments.historyView` | Bekijk inzendingen ({{count}}) | View submissions ({{count}}) |
| `assignments.historyViewEmpty` | Nog geen inzendingen bij deze opdracht | No submissions for this assignment yet |
| `assignments.previousLesson.title` | Deze les is al eens gedaan | This lesson has been done before |
| `assignments.previousLesson.body_one` | {{className}} deed deze les op {{date}}. Er is {{count}} soundscape ingeleverd. | {{className}} did this lesson on {{date}}. {{count}} soundscape was handed in. |
| `assignments.previousLesson.body_other` | {{className}} deed deze les op {{date}}. Er zijn {{count}} soundscapes ingeleverd. | {{className}} did this lesson on {{date}}. {{count}} soundscapes were handed in. |
| `assignments.previousLesson.new` | Nieuwe les | New lesson |
| `assignments.previousLesson.newHint` | Begin schoon. Het eerdere werk blijft apart staan onder Terugkijken. | Start fresh. The earlier work stays separate in the class history. |
| `assignments.previousLesson.resume` | Verder met de vorige | Continue the previous one |
| `assignments.previousLesson.resumeHint` | Nieuw werk komt bij het eerdere werk te staan. | New work is added to the earlier work. |
| `assignments.replaceConfirmTitle` | Opdracht vervangen? | Replace assignment? |
| `assignments.replaceConfirmBody` | De klas werkt nu aan "{{name}}". Als je een nieuwe opdracht kiest, vervang je die — de leerlingen werken daarna aan de nieuwe opdracht. Eerdere inzendingen blijven bewaard. | The class is currently working on "{{name}}". Choosing a new assignment replaces it — students will then work on the new one. Earlier submissions are kept. |
| `assignments.replaceConfirmButton` | Kies nieuwe opdracht | Choose new assignment |
| `assignments.types.praatplaat.tag` | Samen · digibord | Together · whiteboard |
| `assignments.types.praatplaat.title` | Praatplaat | Sound map |
| `assignments.types.praatplaat.description` | De hele klas op één beeld. Elk tweetal verklankt een plek. | The whole class on one image. Each pair gives voice to a spot. |
| `assignments.types.praatplaat.pickTitle` | Kies een praatplaat | Choose a sound map |
| `assignments.types.storyboard.tag` | Scène voor scène | Scene by scene |
| `assignments.types.storyboard.title` | Storyboard | Storyboard |
| `assignments.types.storyboard.description` | Drie tot vier beelden vormen een verhaal — soundtrack per scène. | Three to four images form a story — a soundtrack per scene. |
| `assignments.types.storyboard.pickTitle` | Kies een storyboard | Choose a storyboard |
| `assignments.types.template.tag` | Docent-opzet | Teacher setup |
| `assignments.types.template.title` | Template van docent | Teacher template |
| `assignments.types.template.description` | Een voorbereide compositie die leerlingen afmaken. | A prepared composition students finish. |
| `assignments.types.template.pickTitle` | Kies een template | Choose a template |
| `assignments.types.free.tag` | Puur geluid | Pure sound |
| `assignments.types.free.title` | Vrije compositie | Free composition |
| `assignments.types.free.description` | Leerlingen componeren vrij binnen een thema — enkel gericht op de geluiden. | Students compose freely within a theme — focused purely on the sounds. |
| `assignments.types.free.pickTitle` | Kies een thema | Choose a theme |
| `assignments.startChoiceLesson` | Gebruik een leskaart | Use a lesson card |
| `assignments.startChoiceLessonDesc` | Kant-en-klaar pakket met lesdoel en fases | Ready-made package with lesson goal and phases |
| `assignments.startChoiceLessonAlt` | Of kies een kant-en-klare leskaart | Or pick a ready-made lesson card |
| `assignments.durationLabel` | Tijdsduur (optioneel, zichtbaar voor leerlingen) | Duration (optional, shown to pupils) |
| `assignments.durationPlaceholder` | bijv. 2 lessen | e.g. 2 lessons |
| `assignments.historyDeleteTitle` | Opdracht uit je overzicht halen | Remove assignment from your overview |
| `assignments.historyDeleteConfirm` | "{{name}}" verdwijnt uit Eerdere opdrachten.<br><br>De composities van je leerlingen blijven gewoon bewaard — die vind je terug bij de inzendingen. Let op: een gedeeld album van déze opdracht werkt daarna niet meer. | "{{name}}" disappears from Previous assignments.<br><br>Your students' compositions are kept — you'll still find them with the submissions. Note: a shared album of this assignment will stop working. |
| `assignments.typeTitleLabel` | Leerlingen typen zelf een titel | Students type their own title |
| `assignments.typeTitleOn` | Aan: leerlingen kiezen hun titel. | On: students choose their title. |
| `assignments.typeTitleOff` | Uit: de app kiest een titel (geen namen in titels). | Off: the app picks a title (no names in titles). |
| `assignments.showSpotsLabel` | Plekken tonen op de plaat | Show spots on the picture |
| `assignments.showSpotsHint` | Uit: de klas raadt de plek. | Off: the class guesses the spot. |
| `assignments.showSpotsOn` | Aan: elke plek staat op de plaat. | On: every spot is on the picture. |
| `assignments.showSpotsOff` | Uit: lijst naast de plaat. Jij toont de plek. | Off: list beside the picture. You reveal the spot. |

## assignmentCards

| Sleutel | NL | EN |
|---|---|---|
| `assignmentCards.sectionTitle` | Uitleg & opdrachtkaarten voor leerlingen | Instructions & assignment cards for students |
| `assignmentCards.sectionDescription` | Korte uitlegkaarten (titel + punten) die leerlingen zien vóór ze beginnen. Maak er een en hergebruik hem bij elke opdracht. | Short explanation cards (title + points) students see before they start. Make one and reuse it across assignments. |
| `assignmentCards.newButton` | Nieuwe opdrachtkaart | New assignment card |
| `assignmentCards.empty` | Nog geen opdrachtkaarten. Maak er een om leerlingen op weg te helpen. | No assignment cards yet. Create one to help students get started. |
| `assignmentCards.moreBullets` | +{{count}} meer | +{{count}} more |
| `assignmentCards.noBullets` | Geen punten | No points |
| `assignmentCards.newTitle` | Nieuwe opdrachtkaart | New assignment card |
| `assignmentCards.editTitle` | Opdrachtkaart bewerken | Edit assignment card |
| `assignmentCards.editorDescription` | Geef de kaart een titel en maximaal 10 korte punten. | Give the card a title and up to 10 short points. |
| `assignmentCards.titleLabel` | Titel | Title |
| `assignmentCards.titlePlaceholder` | Bijv. Zo maak je jouw compositie | E.g. How to make your composition |
| `assignmentCards.bulletsLabel` | Punten | Points |
| `assignmentCards.bulletPlaceholder` | Een korte instructie... | A short instruction... |
| `assignmentCards.addBullet` | Punt toevoegen | Add point |
| `assignmentCards.removeBullet` | Punt verwijderen | Remove point |
| `assignmentCards.saveError` | Kon opdrachtkaart niet opslaan | Could not save assignment card |
| `assignmentCards.deleteTitle` | Opdrachtkaart verwijderen | Delete assignment card |
| `assignmentCards.deleteConfirm` | Weet je zeker dat je deze opdrachtkaart wilt verwijderen? Opdrachten die deze kaart gebruiken vallen terug op de standaarduitleg. | Are you sure you want to delete this assignment card? Assignments using this card will fall back to the default explanation. |
| `assignmentCards.deleteError` | Kon opdrachtkaart niet verwijderen | Could not delete assignment card |
| `assignmentCards.defaults.template.title` | Opdracht | Assignment |
| `assignmentCards.defaults.template.bullets.0` | Je docent heeft alvast een begin klaargezet. | Your teacher has already set up a start for you. |
| `assignmentCards.defaults.template.bullets.1` | Luister goed en maak het af. | Listen carefully and finish it. |
| `assignmentCards.defaults.template.bullets.2` | Sleep geluiden op de tijdlijn. | Drag sounds onto the timeline. |
| `assignmentCards.defaults.template.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `assignmentCards.defaults.praatplaat.title` | Opdracht | Assignment |
| `assignmentCards.defaults.praatplaat.bullets.0` | Je kiest straks een plek op de afbeelding. | You'll pick a spot on the image next. |
| `assignmentCards.defaults.praatplaat.bullets.1` | Verzamel geluiden op de kaart. | Collect sounds on the map. |
| `assignmentCards.defaults.praatplaat.bullets.2` | Maak een soundscape die bij jouw plek past. | Make a soundscape that fits your spot. |
| `assignmentCards.defaults.praatplaat.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `assignmentCards.defaults.storyboard.title` | Opdracht | Assignment |
| `assignmentCards.defaults.storyboard.bullets.0` | Bekijk de scènes van het verhaal. | Look at the scenes of the story. |
| `assignmentCards.defaults.storyboard.bullets.1` | Verzamel geluiden op de kaart. | Collect sounds on the map. |
| `assignmentCards.defaults.storyboard.bullets.2` | Maak een soundscape die bij elke scène past. | Make a soundscape that fits each scene. |
| `assignmentCards.defaults.storyboard.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `assignmentCards.defaults.free.title` | Opdracht | Assignment |
| `assignmentCards.defaults.free.bullets.0` | Verzamel geluiden op de kaart. | Collect sounds on the map. |
| `assignmentCards.defaults.free.bullets.1` | Experimenteer met de klanken. | Experiment with the sounds. |
| `assignmentCards.defaults.free.bullets.2` | Maak je eigen soundscape. | Make your own soundscape. |
| `assignmentCards.defaults.free.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |

## lessonCards

| Sleutel | NL | EN |
|---|---|---|
| `lessonCards.tabTitle` | Lesideeën | Lesson ideas |
| `lessonCards.builtin.robotfabriek.title` | Robotfabriek | Robot factory |
| `lessonCards.builtin.robotfabriek.level` | Groep 6–7 | Ages 9–11 |
| `lessonCards.builtin.robotfabriek.goal` | Leerlingen verklanken samen een element uit één beeld en ervaren hoe herhaling, laagopbouw en vorm een sfeer maken. | Students give voice together to an element from a single image and experience how repetition, layering and form create an atmosphere. |
| `lessonCards.builtin.robotfabriek.phases.0.name` | Oriënteren | Orient |
| `lessonCards.builtin.robotfabriek.phases.0.text` | klassikaal gesprek; tweetallen kiezen een plek. | class discussion; pairs choose a spot. |
| `lessonCards.builtin.robotfabriek.phases.1.name` | Onderzoeken | Explore |
| `lessonCards.builtin.robotfabriek.phases.1.text` | geluiden verzamelen en in de studio componeren. | collect sounds and compose in the studio. |
| `lessonCards.builtin.robotfabriek.phases.2.name` | Uitvoeren | Perform |
| `lessonCards.builtin.robotfabriek.phases.2.text` | inleveren en klassikaal laten klinken. | hand in and play for the class. |
| `lessonCards.builtin.robotfabriek.phases.3.name` | Evalueren | Evaluate |
| `lessonCards.builtin.robotfabriek.phases.3.text` | samen nabespreken. | reflect together. |
| `lessonCards.builtin.robotfabriek.card.title` | Zo werkt deze opdracht | How this assignment works |
| `lessonCards.builtin.robotfabriek.card.bullets.0` | Je kiest straks een plek op de afbeelding. | You'll pick a spot on the image next. |
| `lessonCards.builtin.robotfabriek.card.bullets.1` | Verzamel geluiden op de kaart. | Collect sounds on the map. |
| `lessonCards.builtin.robotfabriek.card.bullets.2` | Maak een soundscape die bij jouw plek past. | Make a soundscape that fits your spot. |
| `lessonCards.builtin.robotfabriek.card.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `lessonCards.builtin.verspringen.title` | Verspringen | Long jump |
| `lessonCards.builtin.verspringen.level` | Groep 5–8 | Ages 8–12 |
| `lessonCards.builtin.verspringen.goal` | Leerlingen maken een soundtrack per scène en ervaren hoe muziek de beelden van een storyboard versterkt. | Students create a soundtrack for each scene and experience how music strengthens the images of a storyboard. |
| `lessonCards.builtin.verspringen.phases.0.name` | Oriënteren | Orient |
| `lessonCards.builtin.verspringen.phases.0.text` | bekijk samen de scènes van het verhaal; welk geluid hoort bij welke sprong? | look at the story scenes together; which sound fits which jump? |
| `lessonCards.builtin.verspringen.phases.1.name` | Onderzoeken | Explore |
| `lessonCards.builtin.verspringen.phases.1.text` | geluiden verzamelen en per scène muziek maken in de studio. | collect sounds and compose music per scene in the studio. |
| `lessonCards.builtin.verspringen.phases.2.name` | Uitvoeren | Perform |
| `lessonCards.builtin.verspringen.phases.2.text` | inleveren en het verhaal klassikaal aaneen laten klinken. | submit and play the whole story together in class. |
| `lessonCards.builtin.verspringen.phases.3.name` | Evalueren | Evaluate |
| `lessonCards.builtin.verspringen.phases.3.text` | nabespreken: ondersteunt de muziek elke scène? | discuss: does the music support each scene? |
| `lessonCards.builtin.verspringen.card.title` | Zo werkt deze opdracht | How this assignment works |
| `lessonCards.builtin.verspringen.card.bullets.0` | Bekijk de scènes van het verhaal. | Look at the scenes of the story. |
| `lessonCards.builtin.verspringen.card.bullets.1` | Verzamel geluiden op de kaart. | Collect sounds on the map. |
| `lessonCards.builtin.verspringen.card.bullets.2` | Maak een soundscape die bij elke scène past. | Make a soundscape that fits each scene. |
| `lessonCards.builtin.verspringen.card.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `lessonCards.builtin.vrij-basis.title` | Vrij componeren | Free composing |
| `lessonCards.builtin.vrij-basis.level` | Alle groepen | All grades |
| `lessonCards.builtin.vrij-basis.goal` | Leerlingen verkennen vrij de geluiden van een thema en maken hun eigen compositie — puur gericht op klank. | Students freely explore the sounds of a theme and create their own composition — focused purely on sound. |
| `lessonCards.builtin.vrij-basis.phases.0.name` | Oriënteren | Orient |
| `lessonCards.builtin.vrij-basis.phases.0.text` | verken samen de plattegrond; welke plekken klinken interessant? | explore the map together; which places sound interesting? |
| `lessonCards.builtin.vrij-basis.phases.1.name` | Onderzoeken | Explore |
| `lessonCards.builtin.vrij-basis.phases.1.text` | geluiden verzamelen en vrij experimenteren in de studio. | collect sounds and experiment freely in the studio. |
| `lessonCards.builtin.vrij-basis.phases.2.name` | Uitvoeren | Perform |
| `lessonCards.builtin.vrij-basis.phases.2.text` | composities inleveren en aan elkaar laten horen. | submit compositions and listen to each other. |
| `lessonCards.builtin.vrij-basis.phases.3.name` | Evalueren | Evaluate |
| `lessonCards.builtin.vrij-basis.phases.3.text` | samen bespreken welke muzikale keuzes je hoort. | discuss the musical choices you hear. |
| `lessonCards.builtin.vrij-basis.card.title` | Zo werkt deze opdracht | How this assignment works |
| `lessonCards.builtin.vrij-basis.card.bullets.0` | Verzamel geluiden op de kaart. | Collect sounds on the map. |
| `lessonCards.builtin.vrij-basis.card.bullets.1` | Experimenteer met de klanken. | Experiment with the sounds. |
| `lessonCards.builtin.vrij-basis.card.bullets.2` | Maak je eigen soundscape. | Make your own soundscape. |
| `lessonCards.builtin.vrij-basis.card.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `lessonCards.builtin.drumbeat.title` | Drum beat | Drum beat |
| `lessonCards.builtin.drumbeat.level` | Alle groepen | All grades |
| `lessonCards.builtin.drumbeat.goal` | Leerlingen bouwen voort op een kant-en-klaar ritme en ontdekken hoe lagen en herhaling samen een beat maken. | Students build on a ready-made rhythm and discover how layers and repetition combine into a beat. |
| `lessonCards.builtin.drumbeat.phases.0.name` | Oriënteren | Orient |
| `lessonCards.builtin.drumbeat.phases.0.text` | luister samen naar het basisritme; wat herken je? | listen to the base rhythm together; what do you recognise? |
| `lessonCards.builtin.drumbeat.phases.1.name` | Onderzoeken | Explore |
| `lessonCards.builtin.drumbeat.phases.1.text` | bouw voort op het ritme met eigen lagen en klanken. | build on the rhythm with your own layers and sounds. |
| `lessonCards.builtin.drumbeat.phases.2.name` | Uitvoeren | Perform |
| `lessonCards.builtin.drumbeat.phases.2.text` | inleveren en de variaties klassikaal vergelijken. | submit and compare the variations in class. |
| `lessonCards.builtin.drumbeat.phases.3.name` | Evalueren | Evaluate |
| `lessonCards.builtin.drumbeat.phases.3.text` | bespreek hoe elke variatie het ritme verandert. | discuss how each variation changes the rhythm. |
| `lessonCards.builtin.drumbeat.card.title` | Zo werkt deze opdracht | How this assignment works |
| `lessonCards.builtin.drumbeat.card.bullets.0` | Je docent heeft alvast een ritme klaargezet. | Your teacher has already set up a rhythm for you. |
| `lessonCards.builtin.drumbeat.card.bullets.1` | Luister goed en bouw erop verder. | Listen carefully and build on it. |
| `lessonCards.builtin.drumbeat.card.bullets.2` | Sleep geluiden op de tijdlijn. | Drag sounds onto the timeline. |
| `lessonCards.builtin.drumbeat.card.bullets.3` | Klaar? Lever je soundscape in. | Done? Hand in your soundscape. |
| `lessonCards.builtin.sinterklaas.title` | Sinterklaas: hoe klinkt pakjesavond? | Sinterklaas: what does present night sound like? |
| `lessonCards.builtin.sinterklaas.level` | Groep 5–6 | Ages 8–10 |
| `lessonCards.builtin.sinterklaas.goal` | Leerlingen maken een soundscape van één plek uit het Sinterklaasverhaal en ervaren hoe volgorde en lagen spanning opbouwen. | Pupils make a soundscape of one spot from the Sinterklaas story and discover how order and layers build suspense. |
| `lessonCards.builtin.sinterklaas.phases.0.name` | Oriënteren | Orient |
| `lessonCards.builtin.sinterklaas.phases.0.text` | Bekijk samen de plaat. Wat hoor je op elke plek? | Look at the picture together. What do you hear in each spot? |
| `lessonCards.builtin.sinterklaas.phases.1.name` | Onderzoeken | Explore |
| `lessonCards.builtin.sinterklaas.phases.1.text` | Kies één plek. Verzamel zes geluiden die jij erbij vindt passen. | Choose one spot. Collect six sounds that you think fit it. |
| `lessonCards.builtin.sinterklaas.phases.2.name` | Uitvoeren | Perform |
| `lessonCards.builtin.sinterklaas.phases.2.text` | Begin zacht, bouw op in lagen en lever in. | Start quietly, build up in layers and hand in. |
| `lessonCards.builtin.sinterklaas.phases.3.name` | Evalueren | Evaluate |
| `lessonCards.builtin.sinterklaas.phases.3.text` | De klas raadt de plek. Waar hoorde je dat aan? | The class guesses the spot. What gave it away? |
| `lessonCards.builtin.sinterklaas.card.title` | Zo werkt deze opdracht | How this assignment works |
| `lessonCards.builtin.sinterklaas.card.bullets.0` | Kies één plek op de plaat. | Choose one spot in the picture. |
| `lessonCards.builtin.sinterklaas.card.bullets.1` | Verzamel zes geluiden. | Collect six sounds. |
| `lessonCards.builtin.sinterklaas.card.bullets.2` | Begin zacht en bouw op. | Start softly and build up. |
| `lessonCards.builtin.sinterklaas.card.bullets.3` | Lever in. De klas raadt jouw plek. | Hand it in. The class guesses your spot. |
| `lessonCards.builtin.kerst.title` | Kerst: hoe klinkt het huis van de kerstman? | Christmas: what does Santa's house sound like? |
| `lessonCards.builtin.kerst.level` | Groep 3–8 | Ages 6–12 |
| `lessonCards.builtin.kerst.goal` | Leerlingen maken een soundscape van één kamer in het huis van de kerstman en ervaren hoe volgorde en lagen een verhaal vertellen. | Pupils make a soundscape of one room in Santa's house and discover how order and layers tell a story. |
| `lessonCards.builtin.kerst.phases.0.name` | Oriënteren | Orient |
| `lessonCards.builtin.kerst.phases.0.text` | Bekijk samen de plaat. Wat hoor je in elke kamer? | Look at the picture together. What do you hear in each room? |
| `lessonCards.builtin.kerst.phases.1.name` | Onderzoeken | Explore |
| `lessonCards.builtin.kerst.phases.1.text` | Kies één kamer. Verzamel zes geluiden die jij erbij vindt passen. | Choose one room. Collect six sounds you think fit. |
| `lessonCards.builtin.kerst.phases.2.name` | Uitvoeren | Perform |
| `lessonCards.builtin.kerst.phases.2.text` | Begin rustig, bouw op in lagen en lever in. | Start calmly, build up in layers and hand it in. |
| `lessonCards.builtin.kerst.phases.3.name` | Evalueren | Evaluate |
| `lessonCards.builtin.kerst.phases.3.text` | De klas raadt de kamer. Waar hoorde je dat aan? | The class guesses the room. What gave it away? |
| `lessonCards.builtin.kerst.card.title` | Zo werkt deze opdracht | How this assignment works |
| `lessonCards.builtin.kerst.card.bullets.0` | Kies één kamer op de plaat. | Choose one room in the picture. |
| `lessonCards.builtin.kerst.card.bullets.1` | Verzamel zes geluiden. | Collect six sounds. |
| `lessonCards.builtin.kerst.card.bullets.2` | Begin rustig en bouw op. | Start calmly and build up. |
| `lessonCards.builtin.kerst.card.bullets.3` | Lever in. De klas raadt jouw kamer. | Hand it in. The class guesses your room. |
| `lessonCards.sectionSubtitle` | Kies een les en een klas. De rest staat klaar. | Choose a lesson and a class. The rest is ready. |
| `lessonCards.newButton` | Nieuwe leskaart | New lesson card |
| `lessonCards.builtinBadge` | Ingebouwd | Built-in |
| `lessonCards.goalLabel` | Lesdoel. | Goal. |
| `lessonCards.phasesTitle` | Fasen | Phases |
| `lessonCards.download` | Download pdf | Download pdf |
| `lessonCards.activate` | Zet klaar voor een klas | Set up for a class |
| `lessonCards.deleteTitle` | Leskaart verwijderen | Delete lesson card |
| `lessonCards.deleteConfirm` | Weet je zeker dat je deze leskaart wilt verwijderen?<br>Dit heeft geen invloed op al geactiveerde opdrachten. | Are you sure you want to delete this lesson card?<br>This does not affect assignments that are already active. |
| `lessonCards.activateModal.title` | Leskaart activeren | Activate lesson card |
| `lessonCards.activateModal.description` | Kies een klas voor "{{title}}", of maak een nieuwe klas aan. | Pick a class for "{{title}}", or create a new class. |
| `lessonCards.activateModal.newClass` | Maak een nieuwe klas | Create a new class |
| `lessonCards.activateModal.newClassPlaceholder` | Naam van de klas | Class name |
| `lessonCards.activateModal.nameRequired` | Geef de nieuwe klas een naam. | Give the new class a name. |
| `lessonCards.activateModal.confirm` | Activeren | Activate |
| `lessonCards.activateModal.error` | Kon de leskaart niet activeren. Probeer het opnieuw. | Could not activate the lesson card. Please try again. |
| `lessonCards.activateModal.successTitle` | Leskaart geactiveerd! | Lesson card activated! |
| `lessonCards.activateModal.successBody` | "{{title}}" staat klaar voor {{className}}. Leerlingen typen de klascode in. | "{{title}}" is ready for {{className}}. Students enter the class code. |
| `lessonCards.activateModal.codeLabel` | Klascode | Class code |
| `lessonCards.activateModal.chooseClassTitle` | Voor welke klas? | For which class? |
| `lessonCards.activateModal.fast` | Zet de code op het bord | Put the code on the board |
| `lessonCards.activateModal.adjustFirst` | Eerst aanpassen | Adjust first |
| `lessonCards.activateModal.continue` | Verder | Continue |
| `lessonCards.editor.newTitle` | Nieuwe leskaart | New lesson card |
| `lessonCards.editor.editTitle` | Leskaart bewerken | Edit lesson card |
| `lessonCards.editor.typeLabel` | Wat gaan je leerlingen doen? | What will your students do? |
| `lessonCards.editor.resourceLabel` | Bron | Source |
| `lessonCards.editor.resourcePlaceholder` | Kies een bron… | Choose a source… |
| `lessonCards.editor.resourceRequired` | Kies een bron voor deze leskaart. | Choose a source for this lesson card. |
| `lessonCards.editor.cardLabel` | Uitleg voor leerlingen (optioneel) | Instructions for students (optional) |
| `lessonCards.editor.cardStudentHint` | Dit ziet de leerling na de klascode. | This is what the student sees after the class code. |
| `lessonCards.editor.cardMode.none` | Standaardtekst | Default text |
| `lessonCards.editor.cardMode.existing` | Kies bestaande | Pick existing |
| `lessonCards.editor.cardMode.inline` | Zelf maken | Create your own |
| `lessonCards.editor.cardNoLibrary` | Je hebt nog geen opdrachtkaarten. Kies "Zelf maken" om er een te typen. | You don't have any assignment cards yet. Choose "Create your own" to type one. |
| `lessonCards.editor.inlineCardTitleLabel` | Titel voor de leerling | Title for the student |
| `lessonCards.editor.inlineCardTitlePlaceholder` | Bijv. Zo werkt deze opdracht | E.g. How this assignment works |
| `lessonCards.editor.inlineCardTitleRequired` | Geef de opdrachtkaart een titel. | Give the assignment card a title. |
| `lessonCards.editor.inlineBulletsLabel` | Stappen (bullets) | Steps (bullets) |
| `lessonCards.editor.inlineBulletPlaceholder` | Bijv. Verzamel geluiden op de kaart. | E.g. Collect sounds on the map. |
| `lessonCards.editor.saveToLibraryLabel` | Opslaan in mijn opdrachtkaarten-database | Save to my assignment-card library |
| `lessonCards.editor.saveToLibraryHint` | Aangevinkt: herbruikbaar in andere leskaarten. Uitgevinkt: alleen aan deze leskaart gebonden. | Checked: reusable in other lesson cards. Unchecked: bound to this lesson card only. |
| `lessonCards.editor.presentationHint` | Alleen voor jou (dashboard) — niet zichtbaar voor de leerling. | For you only (dashboard) — not visible to the student. |
| `lessonCards.editor.titleLabel` | Titel | Title |
| `lessonCards.editor.titlePlaceholder` | Bijv. Robotfabriek | E.g. Robot factory |
| `lessonCards.editor.titleRequired` | Geef de leskaart een titel. | Give the lesson card a title. |
| `lessonCards.editor.levelLabel` | Niveau (optioneel) | Level (optional) |
| `lessonCards.editor.levelPlaceholder` | Bijv. Groep 6–7 | e.g. Ages 7–9 |
| `lessonCards.editor.pdfLabel` | Pdf-link (optioneel) | Pdf link (optional) |
| `lessonCards.editor.pdfPlaceholder` | https://… | https://… |
| `lessonCards.editor.goalLabel` | Lesdoel (optioneel) | Goal (optional) |
| `lessonCards.editor.goalPlaceholder` | Wat leren de leerlingen? | What do students learn? |
| `lessonCards.editor.phasesLabel` | Fasen (optioneel) | Phases (optional) |
| `lessonCards.editor.addPhase` | Fase toevoegen | Add phase |
| `lessonCards.editor.noPhases` | Nog geen fasen toegevoegd. | No phases added yet. |
| `lessonCards.editor.phaseNamePlaceholder` | Naam | Name |
| `lessonCards.editor.phaseTextPlaceholder` | Omschrijving | Description |
| `lessonCards.editor.saveError` | Kon de leskaart niet opslaan. | Could not save the lesson card. |
| `lessonCards.editor.chooseSource` | Kies een bron | Choose a resource |
| `lessonCards.editor.backToForm` | Terug naar de leskaart | Back to the lesson card |
| `lessonCards.editor.forYouTitle` | Voor jezelf | For you |
| `lessonCards.editor.preview.card` | Leskaart | Lesson card |
| `lessonCards.editor.preview.student` | Leerling | Student |
| `lessonCards.editor.preview.cardTitle` | Zo staat hij in Lesideeën | How it appears in Lesson ideas |
| `lessonCards.editor.preview.noTitle` | Nog geen titel | No title yet |
| `lessonCards.editor.chooseSourceHint` | Je ziet ze allemaal met afbeelding. | You will see them all with a picture. |
| `lessonCards.seasonConfirmTitle` | Thema buiten seizoen | Theme out of season |
| `lessonCards.seasonConfirmBody` | Het thema van deze les is nu buiten seizoen en staat niet in de kiezers van leerlingen. Klaarzetten kan gewoon: leerlingen met de klascode kunnen er volledig mee werken. | The theme of this lesson is currently out of season and hidden from student pickers. You can still set it up: students with the class code can use it fully. |
| `lessonCards.seasonConfirmButton` | Toch klaarzetten | Set up anyway |
| `lessonCards.pickerTitle` | Kies een leskaart | Choose a lesson card |
| `lessonCards.pickerActivated` | "{{title}}" staat klaar voor je klas | "{{title}}" is ready for your class |
| `lessonCards.pickerCodeHint` | Leerlingen starten met deze klascode: | Students start with this class code: |
| `lessonCards.pickerReplaceWarning` | Er is al een actieve opdracht — een leskaart activeren vervangt die (inzendingen blijven bewaard). | There is already an active assignment — activating a lesson card replaces it (submissions are kept). |
| `lessonCards.groupBuiltin` | Standaard leskaarten | Built-in lesson cards |
| `lessonCards.groupOwn` | Mijn leskaarten | My lesson cards |
| `lessonCards.levels.all` | Alle groepen | All ages |
| `lessonCards.levels.g12` | Groep 1-2 | Ages 4-6 |
| `lessonCards.levels.g34` | Groep 3-4 | Ages 6-8 |
| `lessonCards.levels.g56` | Groep 5-6 | Ages 8-10 |
| `lessonCards.levels.g78` | Groep 7-8 | Ages 10-12 |
| `lessonCards.levels.range` | Groep {{from}}-{{to}} | Ages {{fromAge}}-{{toAge}} |
| `lessonCards.oneLesson` | 1 les | 1 lesson |

## lessonIdeas

| Sleutel | NL | EN |
|---|---|---|
| `lessonIdeas.searchPlaceholder` | Zoek, bijvoorbeeld: spannend | Search, for example: exciting |
| `lessonIdeas.search` | Zoek een les | Search for a lesson |
| `lessonIdeas.filter` | Filter | Filter |
| `lessonIdeas.filterGroup` | Groep | Age |
| `lessonIdeas.filterAngle` | Muziek | Music |
| `lessonIdeas.filterTheme` | Thema | Theme |
| `lessonIdeas.clearFilters` | Wis filters | Clear filters |
| `lessonIdeas.groupOpdrachten` | Compositieopdrachten | Composition assignments |
| `lessonIdeas.nothingFound` | Niets gevonden. Wis een filter of zoek op een ander woord. | Nothing found. Clear a filter or try another word. |
| `lessonIdeas.notFound` | Deze les bestaat niet meer. | This lesson no longer exists. |
| `lessonIdeas.loadError` | De les kon niet geladen worden. Controleer je verbinding. | The lesson could not be loaded. Check your connection. |
| `lessonIdeas.angles.contrast` | Contrast | Contrast |
| `lessonIdeas.angles.vorm` | Vorm | Form |
| `lessonIdeas.angles.ritme` | Ritme | Rhythm |
| `lessonIdeas.angles.lagen` | Lagen | Layers |
| `lessonIdeas.angles.klankkleur` | Klankkleur | Timbre |
| `lessonIdeas.angles.sfeer` | Sfeer | Mood |
| `lessonIdeas.minutes_one` | {{count}} minuut | {{count}} minute |
| `lessonIdeas.minutes_other` | {{count}} minuten | {{count}} minutes |
| `lessonIdeas.minutesShort` | {{count}} min | {{count}} min |
| `lessonIdeas.tabs.about` | Over de les | The lesson |
| `lessonIdeas.tabs.before` | Vooraf | Before |
| `lessonIdeas.tabs.make` | Maken | Create |
| `lessonIdeas.tabs.review` | Nabespreken | Discuss |
| `lessonIdeas.chooseTheme` | In welk thema? | In which theme? |
| `lessonIdeas.chooseWay` | Op welke manier? | In which way? |
| `lessonIdeas.advice` | Ons advies | Our advice |
| `lessonIdeas.goals` | Dit leren je leerlingen | What your students learn |
| `lessonIdeas.subject` | Hier gaat het over | What it is about |
| `lessonIdeas.words` | Woorden voor de klas | Words for the class |
| `lessonIdeas.story` | Het verhaal | The story |
| `lessonIdeas.settings` | Instellingen | Settings |
| `lessonIdeas.automatic` | Dit staat vanzelf goed | Already set for you |
| `lessonIdeas.auto.way` | Het beeld en de werkwijze | The picture and the way of working |
| `lessonIdeas.auto.sounds` | De geluiden van {{theme}} | The sounds of {{theme}} |
| `lessonIdeas.auto.card` | De uitleg voor leerlingen | The instructions for students |
| `lessonIdeas.auto.duration` | De duur: {{duration}} | The duration: {{duration}} |
| `lessonIdeas.auto.peer` | Klasgenoten laten luisteren: uit | Let classmates listen: off |
| `lessonIdeas.youDo` | Dit doe jij | What you do |
| `lessonIdeas.then` | Daarna | Then |
| `lessonIdeas.thenCode` | Zet de code op het bord. Dan begint iedereen tegelijk. | Put the code on the board. Then everyone starts at the same time. |
| `lessonIdeas.lessonPlan` | Zo loopt de les | How the lesson goes |
| `lessonIdeas.pupils` | Leerlingen | Students |
| `lessonIdeas.you` | Jij | You |
| `lessonIdeas.soundsIn` | Geluiden in {{theme}} | Sounds in {{theme}} |
| `lessonIdeas.example` | Voorbeeld, alleen voor jou | Example, for you only |
| `lessonIdeas.exampleHint` | Laat dit niet vooraf zien, want dan maken ze het na. Elke kleur is één geluid. | Do not show this beforehand, or they will copy it. Each colour is one sound. |
| `lessonIdeas.easier` | Makkelijker | Easier |
| `lessonIdeas.harder` | Moeilijker | Harder |
| `lessonIdeas.listenTogether` | Samen luisteren | Listening together |
| `lessonIdeas.rubric` | Kijkwijzer | What to look for |
| `lessonIdeas.rubricHint` | Dezelfde niveaus als bij je feedback. | The same levels as in your feedback. |
| `lessonIdeas.background` | Achtergrond: PICRAT, kerndoelen en bron | Background: PICRAT, core objectives and source |
| `lessonIdeas.picrat.replaces` | Vervangt | Replaces |
| `lessonIdeas.picrat.amplifies` | Versterkt | Amplifies |
| `lessonIdeas.picrat.transforms` | Maakt mogelijk | Transforms |
| `lessonIdeas.picrat.creative` | Creatief | Creative |
| `lessonIdeas.picrat.interactive` | Interactief | Interactive |
| `lessonIdeas.picrat.passive` | Passief | Passive |

## templates

| Sleutel | NL | EN |
|---|---|---|
| `templates.activeBanner` | Opdracht: | Assignment: |
| `templates.lockedClip` | Deze clip is vergrendeld door de docent | This clip is locked by the teacher |
| `templates.dashboardTitle` | Mijn opdrachten | My assignments |
| `templates.storyboardFrames_one` | {{count}} beeld | {{count}} image |
| `templates.storyboardFrames_other` | {{count}} beelden | {{count}} images |
| `templates.templatesTitle` | Mijn templates | My templates |
| `templates.templatesDescription` | Maak zelf eerst een basis; je leerlingen gaan daar vervolgens mee aan de slag. | First make a starting point yourself; your students then build on it. |
| `templates.templatesEmpty` | Nog geen templates. Maak een compositie in SoundScout en sla deze op als opdracht via het podium. | No templates yet. Create a composition in SoundScout and save it as an assignment from the stage. |
| `templates.newTemplate` | Nieuwe template | New template |
| `templates.newTemplateModalTitle` | Template maken | Create a template |
| `templates.newTemplateModalStep1` | 1. Bouw een compositie in de studio — plaats geluiden op de timeline zoals je wilt dat leerlingen beginnen. | 1. Build a composition in the studio — place sounds on the timeline as you want students to start. |
| `templates.newTemplateModalStep2` | 2. Ga naar het podium en kies "Opslaan als opdracht". | 2. Go to the stage and choose "Save as assignment". |
| `templates.newTemplateModalStep3` | 3. Stel vergrendelingen in (bijv. clips vastzetten) en geef de opdracht een naam. | 3. Set lock options (e.g. lock clips) and give the assignment a name. |
| `templates.newTemplateModalButton` | Ga naar SoundScout | Go to SoundScout |
| `templates.typeTemplate` | Template | Template |
| `templates.typePraatplaat` | Praatplaat | Sound map |
| `templates.typeStoryboard` | Storyboard | Storyboard |
| `templates.typeFree` | Vrije compositie | Free composition |
| `templates.copyCode` | Kopieer code | Copy code |
| `templates.active` | Actief | Active |
| `templates.inactive` | Inactief | Inactive |
| `templates.locked` | Clips vergrendeld | Clips locked |
| `templates.unlocked` | Clips vrij | Clips free |
| `templates.activate` | Activeren | Activate |
| `templates.deactivate` | Deactiveren | Deactivate |
| `templates.deleteTitle` | Opdracht verwijderen | Delete Assignment |
| `templates.deleteConfirm` | Weet je zeker dat je deze opdracht wilt verwijderen? Dit kan niet ongedaan worden. | Are you sure you want to delete this assignment? This cannot be undone. |
| `templates.deleteError` | Kon opdracht niet verwijderen | Could not delete assignment |
| `templates.toggleError` | Kon status niet wijzigen | Could not change status |
| `templates.saveAsTemplate` | Opslaan als opdracht | Save as assignment |
| `templates.saveTitle` | Opslaan als opdracht | Save as assignment |
| `templates.savedTitle` | Opdracht aangemaakt! | Assignment created! |
| `templates.savedDescription` | Deel deze code met je leerlingen. Zij voeren de code in op het startscherm. | Share this code with your students. They enter it on the start screen. |
| `templates.saveError` | Kon opdracht niet opslaan | Could not save assignment |
| `templates.saveButton` | Opslaan | Save |
| `templates.nameLabel` | Naam | Name |
| `templates.namePlaceholder` | Bijv. Regengeluiden compositie | E.g. Rain sounds composition |
| `templates.descriptionLabel` | Beschrijving (optioneel) | Description (optional) |
| `templates.descriptionPlaceholder` | Korte beschrijving van de opdracht | Brief description of the assignment |
| `templates.instructionsLabel` | Instructies voor leerlingen (optioneel) | Instructions for students (optional) |
| `templates.instructionsPlaceholder` | Bijv. Voeg minstens 3 eigen samples toe aan de compositie | E.g. Add at least 3 of your own samples to the composition |
| `templates.lockOptionsTitle` | Vergrendeling | Lock settings |
| `templates.lockClipsLabel` | Clips vergrendelen | Lock clips |
| `templates.lockClipsDescription` | Leerlingen kunnen de vooraf geplaatste clips niet verplaatsen of verwijderen | Students cannot move or delete the pre-placed clips |
| `templates.lockClipsShort` | Clips | Clips |
| `templates.lockSectionsLabel` | Secties vergrendelen | Lock sections |
| `templates.lockSectionsDescription` | Leerlingen kunnen geen secties toevoegen, verwijderen of aanpassen | Students cannot add, delete, or modify sections |
| `templates.lockSectionsShort` | Secties | Sections |
| `templates.lockLibraryLabel` | Bibliotheek vergrendelen | Lock library |
| `templates.lockLibraryDescription` | Leerlingen kunnen geen extra geluiden verzamelen op de kaart | Students cannot collect extra sounds from the map |
| `templates.allowNewClipsLabel` | Nieuwe clips toestaan | Allow new clips |
| `templates.allowNewClipsDescription` | Leerlingen mogen eigen clips toevoegen aan de tijdlijn | Students can add their own clips to the timeline |
| `templates.libraryLockedBanner` | Geluiden verzamelen is vergrendeld voor deze opdracht | Collecting sounds is locked for this assignment |
| `templates.storyboardIncluded` | Storyboard wordt meegenomen | Storyboard included |
| `templates.storyboardIncludedDescription` | Leerlingen krijgen het actieve storyboard met afbeeldingen bij deze opdracht | Students will receive the active storyboard with images for this assignment |
| `templates.makeLessonCard` | Maak er een leskaart van | Turn into a lesson card |
| `templates.lessonCardSaved` | Leskaart opgeslagen — je vindt hem in je dashboard bij Leskaarten. | Lesson card saved — find it in your dashboard under Lesson cards. |

## error

| Sleutel | NL | EN |
|---|---|---|
| `error.title` | Oeps! Er ging iets mis | Oops! Something went wrong |
| `error.description` | Er is een onverwachte fout opgetreden. | An unexpected error occurred. |
| `error.retryButton` | Probeer opnieuw | Try again |
| `error.sendReportButton` | Stuur foutmelding | Send error report |
| `error.technicalDetails` | Technische details | Technical details |
| `error.featureError` | {{feature}} kon niet geladen worden | {{feature}} could not be loaded |
| `error.featureDescription` | Dit onderdeel heeft een fout. Je kunt het opnieuw proberen. | Something went wrong in this part of the app. You can try again. |

## auth

| Sleutel | NL | EN |
|---|---|---|
| `auth.emailAlreadyRegistered` | Dit e-mailadres is al geregistreerd | This email address is already registered |
| `auth.invalidEmail` | Voer een geldig e-mailadres in | Please enter a valid email address |
| `auth.passwordTooShort` | Wachtwoord moet minimaal 8 tekens zijn | Password must be at least 8 characters |
| `auth.invalidCredentials` | Onjuist e-mailadres of wachtwoord | Incorrect email address or password |
| `auth.emailNotConfirmed` | Bevestig eerst je e-mailadres | Please confirm your email address first |
| `auth.logoutError` | Fout bij uitloggen | Error logging out |
| `auth.rateLimited` | Te veel verzoeken. Probeer het later opnieuw. | Too many requests. Please try again later. |
| `auth.resetEmailFailed` | Kon reset-email niet versturen. Probeer het opnieuw. | Could not send reset email. Please try again. |
| `auth.updatePasswordFailed` | Kon het wachtwoord niet wijzigen. Probeer het opnieuw. | Could not change the password. Please try again. |
| `auth.resendConfirmationFailed` | Kon de bevestigingsmail niet versturen. Probeer het opnieuw. | Could not send the confirmation email. Please try again. |

## peerReview

| Sleutel | NL | EN |
|---|---|---|
| `peerReview.title` | Luister naar klasgenoten | Listen to classmates |
| `peerReview.openButton` | Luister naar klasgenoten | Listen to classmates |
| `peerReview.loading` | Soundscapes van klasgenoten ophalen... | Loading your classmates’ soundscapes... |
| `peerReview.emptyTitle` | Nog geen soundscapes om te beluisteren | No soundscapes to listen to yet |
| `peerReview.emptyHint` | Misschien heeft nog niemand anders ingeleverd, heb je al 3 klasgenoten beoordeeld, of is de feedbackronde gesloten. | Maybe no one else has handed in yet, you've already reviewed 3 classmates, or the feedback round has closed. |
| `peerReview.loadError` | De soundscapes konden niet worden opgehaald. Probeer het later opnieuw. | Could not load the soundscapes. Please try again later. |
| `peerReview.submitError` | Kon je compliment niet versturen. | Could not send your review. |
| `peerReview.retry` | Opnieuw proberen | Try again |
| `peerReview.blockedTitle` | Je beoordeling is niet opgeslagen | Your review was not saved |
| `peerReview.progress` | Soundscape {{current}} van {{total}} | Soundscape {{current}} of {{total}} |
| `peerReview.anonymous` | Soundscape van een klasgenoot | A classmate’s soundscape |
| `peerReview.anonymousHint` | Je weet niet van wie deze is — luister goed en kies wat jij ervan vindt. | You don't know who made this. Listen carefully and say what you think. |
| `peerReview.starsLabel` | Geef sterren per onderdeel: | Give stars for each part: |
| `peerReview.starsHint` | 1 = op weg · 2 = goed · 3 = top. Beoordeel minstens één onderdeel. | 1 = good try · 2 = well done · 3 = really strong. Rate at least one part. |
| `peerReview.starTitle` | {{stars}} van 3 sterren: {{word}} | {{stars}} of 3 stars: {{word}} |
| `peerReview.capReached` | Je hebt het maximum van 3 beoordelingen bereikt. | You have reached the maximum of 3 reviews. |
| `peerReview.windowClosed` | De feedbackronde is gesloten door je docent. | Your teacher has closed the feedback round. |
| `peerReview.chipsLabel` | Kies 1 tot 3 complimenten: | Choose 1 to 3 compliments: |
| `peerReview.sendAndNext` | Versturen en volgende | Send & next |
| `peerReview.sendAndFinish` | Versturen en afronden | Send and finish |
| `peerReview.doneTitle` | Je hebt alle soundscapes beluisterd! | You've listened to all the soundscapes! |
| `peerReview.doneHint` | Je beoordelingen zijn anoniem verstuurd. Zo help je je klasgenoten met hun soundscape. | Your reviews were sent anonymously. This helps your classmates with their soundscapes. |

## studentFeedback

| Sleutel | NL | EN |
|---|---|---|
| `studentFeedback.bannerTitle` | Feedback van je docent: | Feedback from your teacher: |
| `studentFeedback.complimentsTitle` | Van je klasgenoten: | From your classmates: |
| `studentFeedback.avgStars` | gemiddeld {{stars}} sterren | average {{stars}} stars |
| `studentFeedback.noticeButton` | Je hebt een reactie op "{{name}}"! | You’ve got feedback on "{{name}}"! |
| `studentFeedback.modalTitle` | Feedback van je docent | Feedback from your teacher |
| `studentFeedback.modalHint` | Verder werken aan je soundscape? Typ je code {{code}} bij "Ik heb een code". | Want to keep working on your soundscape? Enter your code {{code}} under "I have a code". |
| `studentFeedback.modalClose` | Oké | OK |

## submissions

| Sleutel | NL | EN |
|---|---|---|
| `submissions.validateClassCodeError` | Kon klas niet controleren | Could not verify class |
| `submissions.classCodeNotFound` | Klascode niet gevonden. Controleer de code en probeer opnieuw. | Class code not found. Check the code and try again. |
| `submissions.submitError` | Kon compositie niet versturen. Probeer opnieuw. | Could not submit composition. Please try again. |
| `submissions.shareLinkError` | Kon link niet aanmaken. Probeer opnieuw. | Could not create link. Please try again. |
| `submissions.loadError` | Kon compositie niet laden. | Could not load composition. |
| `submissions.dataInvalid` | Deze compositie kon niet worden geladen: de opgeslagen gegevens zijn ongeldig. Meld dit via het feedbackformulier. | This composition could not be loaded: the saved data is invalid. Please report this via the feedback form. |
| `submissions.cooldown` | Even geduld! Wacht {{seconds}} seconden voordat je opnieuw kunt versturen. | Please wait {{seconds}} seconds before sending again. |
| `submissions.rateLimitError` | Te veel verzoeken. Wacht even en probeer opnieuw. | Too many requests. Please wait and try again. |
| `submissions.autoSubmitSuccess` | Ingeleverd bij {{className}} | Handed in to {{className}} |
| `submissions.autoSubmitUpdated` | Bijgewerkt bij {{className}} | Updated for {{className}} |
| `submissions.autoSubmitFailed` | Inleveren mislukt — wordt opnieuw geprobeerd bij volgende opslaan | Couldn't hand in. We'll try again next time you save. |
| `submissions.praatplaatNoPosition` | Kies eerst een plek op de praatplaat voordat je inlevert. | Choose a spot on the sound map before you submit. |

## errors

| Sleutel | NL | EN |
|---|---|---|
| `errors.notLoggedIn` | Je moet ingelogd zijn | You need to be signed in |
| `errors.networkTimeout` | De verbinding is te traag. Bij de volgende keer opslaan proberen we het opnieuw. | The connection is too slow. We'll try again next time you save. |
| `errors.templates.load` | Kon templates niet laden | Could not load templates |
| `errors.templates.code` | Kon template-code niet genereren | Could not generate a template code |
| `errors.templates.create` | Kon template niet aanmaken | Could not create the template |
| `errors.templates.delete` | Kon template niet verwijderen | Could not delete the template |
| `errors.templates.status` | Kon template-status niet wijzigen | Could not change the template status |
| `errors.lessonCards.load` | Kon leskaarten niet laden | Could not load lesson cards |
| `errors.lessonCards.create` | Kon leskaart niet aanmaken | Could not create the lesson card |
| `errors.lessonCards.update` | Kon leskaart niet bijwerken | Could not update the lesson card |
| `errors.lessonCards.delete` | Kon leskaart niet verwijderen | Could not delete the lesson card |
| `errors.lessonCards.activate` | Kon leskaart niet activeren | Could not activate the lesson card |
| `errors.assignmentCards.load` | Kon opdrachtkaarten niet laden | Could not load assignment cards |
| `errors.assignmentCards.create` | Kon opdrachtkaart niet aanmaken | Could not create the assignment card |
| `errors.assignmentCards.update` | Kon opdrachtkaart niet bijwerken | Could not update the assignment card |
| `errors.assignmentCards.delete` | Kon opdrachtkaart niet verwijderen | Could not delete the assignment card |
| `errors.assignments.load` | Kon actieve opdracht niet laden | Could not load the active assignment |
| `errors.assignments.activate` | Kon opdracht niet activeren | Could not activate the assignment |
| `errors.assignments.deactivate` | Kon opdracht niet deactiveren | Could not deactivate the assignment |
| `errors.assignments.activateTemplate` | Kon template niet activeren | Could not activate the template |
| `errors.assignments.activateStoryboard` | Kon storyboard niet activeren | Could not activate the storyboard |
| `errors.assignments.activateFree` | Kon vrije opdracht niet activeren | Could not activate the free assignment |
| `errors.assignments.duration` | Kon tijdsduur niet opslaan | Could not save the duration |
| `errors.assignments.card` | Kon de opdrachtkaart niet bijwerken | Could not update the assignment card |
| `errors.assignments.praatplaatTheme` | Kon het thema van de praatplaat niet wijzigen | Could not change the sound map's theme |
| `errors.assignments.delete` | Deze opdracht kon niet uit je overzicht worden gehaald. | This assignment could not be removed from your overview. |
| `errors.assignments.titleSetting` | Kon de titelinstelling niet opslaan | Could not save the title setting |
| `errors.assignments.showSpots` | Kon "Plekken tonen" niet opslaan | Could not save "Show spots" |
| `errors.classes.load` | Kon klassen niet laden | Could not load your classes |
| `errors.classes.code` | Kon klas-code niet genereren | Could not generate a class code |
| `errors.classes.codeInvalid` | Ongeldige klas-code ontvangen van de server | Received an invalid class code from the server |
| `errors.classes.notLoggedIn` | Je moet ingelogd zijn om een klas aan te maken | You need to be signed in to create a class |
| `errors.classes.create` | Kon klas niet aanmaken | Could not create the class |
| `errors.classes.delete` | Kon klas niet verwijderen | Could not delete the class |
| `errors.classes.limitReached_one` | Je hebt het maximum van {{count}} klas bereikt. Verwijder een klas om een nieuwe te maken. | You have reached the maximum of {{count}} class. Delete a class to create a new one. |
| `errors.classes.limitReached_other` | Je hebt het maximum van {{count}} klassen bereikt. Verwijder een klas om een nieuwe te maken. | You have reached the maximum of {{count}} classes. Delete a class to create a new one. |
| `errors.classes.maxReached` | Je hebt het maximum van {{max}} klassen bereikt. Verwijder een oude klas om een nieuwe te maken. | You have reached the maximum of {{max}} classes. Delete an old class to create a new one. |
| `errors.praatplaten.load` | Kon praatplaten niet laden | Could not load sound maps |
| `errors.praatplaten.create` | Kon praatplaat niet aanmaken | Could not create the sound map |
| `errors.praatplaten.activate` | Kon praatplaat niet activeren | Could not activate the sound map |
| `errors.praatplaten.deactivate` | Kon praatplaat niet deactiveren | Could not deactivate the sound map |
| `errors.praatplaten.delete` | Kon praatplaat niet verwijderen | Could not delete the sound map |
| `errors.submissions.load` | Kon composities niet laden | Could not load compositions |
| `errors.submissions.delete` | Kon compositie niet verwijderen | Could not delete the composition |
| `errors.export.mp3` | Export mislukt | Export failed |
| `errors.export.video` | Video-export mislukt | Video export failed |

## teacher

| Sleutel | NL | EN |
|---|---|---|
| `teacher.common.backToSoundScout` | Terug naar SoundScout | Back to SoundScout |
| `teacher.guide.title` | Docentenhandleiding | Teacher guide |
| `teacher.guide.subtitle` | Alles wat je nodig hebt om SoundScout in de klas te gebruiken | Everything you need to use SoundScout in the classroom |
| `teacher.guide.back` | Terug naar dashboard | Back to dashboard |
| `teacher.guide.playVideo` | Video afspelen | Play video |
| `teacher.guide.openSection` | Uitleg openen | Open help |
| `teacher.guide.openFullGuide` | Bekijk de volledige handleiding | View the full guide |
| `teacher.guide.moreVideosTitle` | Meer instructievideo's nodig? | Need more instruction videos? |
| `teacher.guide.moreVideosDescription` | In de algemene tutorial-sectie van SoundScout vind je extra video's over de studio, effecten, opslaan en delen — handig om ook aan je leerlingen te laten zien. | The general tutorial section of SoundScout has extra videos about the studio, effects, saving and sharing — handy to show your students too. |
| `teacher.guide.sections.getting-started.title` | Aan de slag | Getting started |
| `teacher.guide.sections.getting-started.content.0` | Welkom! SoundScout is een web-app waarmee leerlingen muziek leren componeren door geluiden te verzamelen op locaties en die op een timeline te plaatsen. Als docent heb je een eigen dashboard waar je klassen beheert, opdrachten klaarzet en inzendingen bekijkt. | Welcome! SoundScout is a web app where students learn to compose music by collecting sounds at locations and placing them on a timeline. As a teacher you have your own dashboard to manage classes, set up assignments, and review submissions. |
| `teacher.guide.sections.getting-started.content.1.type` | heading | heading |
| `teacher.guide.sections.getting-started.content.1.text` | Account aanmaken | Creating an account |
| `teacher.guide.sections.getting-started.content.2` | Je hebt een docentenaccount nodig. Registreren gaat via de loginpagina — klik op 'Nog geen account?' en volg de stappen. Je ontvangt een bevestigingsmail; activeer je account via de link daarin. | You need a teacher account. Register via the login page — click 'No account yet?' and follow the steps. You'll receive a confirmation email; activate your account via the link. |
| `teacher.guide.sections.getting-started.content.3.type` | heading | heading |
| `teacher.guide.sections.getting-started.content.3.text` | Eerste klas aanmaken | Creating your first class |
| `teacher.guide.sections.getting-started.content.4` | Na het inloggen maak je je eerste klas aan via de knop 'Maak je eerste klas' (later: 'Nieuwe klas'). Elke klas krijgt automatisch een 4-cijferige klascode. Daarna ga je meteen door naar het klaarzetten van een opdracht. De klascode deel je met je leerlingen — zij vullen die in op het startscherm om gekoppeld te worden aan jouw klas. | After logging in, create your first class with the 'Create your first class' button (later: 'New class'). Each class automatically gets a 4-digit class code. You then go straight on to setting up an assignment. Share the class code with your students — they enter it on the start screen to join your class. |
| `teacher.guide.sections.getting-started.content.5` | Tip: schrijf de klascode op het digibord of print hem op een werkblad. Leerlingen kunnen ook via een link met ingebouwde klascode binnenkomen (handig als je met een Chromebook-trolley werkt). | Tip: write the class code on the whiteboard or print it on a worksheet. Students can also enter via a link with the class code embedded (handy when using a Chromebook cart). |
| `teacher.guide.sections.classes.title` | Klassen beheren | Managing classes |
| `teacher.guide.sections.classes.content.0` | Op je dashboard staat bovenaan de klas waar je nu mee bezig bent (de klas die je het laatst opende), met de knoppen 'Open klas', 'Presenteren' en 'Code op het bord'. Daaronder staan je andere klassen. Je kunt maximaal 8 klassen tegelijk hebben (gratis account). Elke klas heeft een eigen klascode die niet verandert — leerlingen hoeven hem dus maar één keer te krijgen. | At the top of your dashboard is the class you are working with now (the one you opened last), with the buttons 'Open class', 'Present' and 'Code on the board'. Your other classes are listed below. You can have up to 8 classes at a time (free account). Each class has its own class code that never changes — students only need to get it once. |
| `teacher.guide.sections.classes.content.1` | Een klas verwijderen doe je in de klas zelf: tabblad '1 · Klaarzetten' → 'Meer opties' → 'Klas verwijderen'. Let op: als je een klas verwijdert, worden ook alle bijbehorende inzendingen verwijderd. Deze actie kan niet ongedaan worden gemaakt. | To delete a class, open it: tab '1 · Set up' → 'More options' → 'Delete class'. Note: deleting a class also removes all related submissions. This cannot be undone. |
| `teacher.guide.sections.classes.content.2` | Een klas is ingedeeld zoals een les verloopt, in drie tabbladen: '1 · Klaarzetten' (de opdracht kiezen en controleren), '2 · Tijdens de les' (wie is klaar, wie is nog bezig) en '3 · Terugkijken' (eerdere opdrachten, delen en wat klasgenoten ervan vonden). Bovenaan staan altijd 'Presenteren' en 'Feedback geven'. | A class is organised the way a lesson runs, in three tabs: '1 · Set up' (choose and check the assignment), '2 · During the lesson' (who is done, who is still working) and '3 · Look back' (earlier assignments, sharing and what classmates thought). 'Present' and 'Give feedback' are always at the top. |
| `teacher.guide.sections.dashboard-tour.title` | Je dashboard in één oogopslag | Your dashboard at a glance |
| `teacher.guide.sections.dashboard-tour.content.0` | Na het inloggen kom je eerst op de docentenpagina; via 'Ga naar je dashboard' kom je op je dashboard. Bovenaan staan drie tabbladen die je hele docent-werk verdelen. | After logging in you first land on the teacher page; 'Go to your dashboard' takes you to your dashboard. At the top are three tabs that divide all of your teacher work. |
| `teacher.guide.sections.dashboard-tour.content.1.type` | heading | heading |
| `teacher.guide.sections.dashboard-tour.content.1.text` | De drie tabbladen | The three tabs |
| `teacher.guide.sections.dashboard-tour.content.2` | Mijn klassen — de klas van nu met grote knoppen (Open klas, Presenteren, Code op het bord) en daaronder je andere klassen. Hier maak je ook een nieuwe klas. | My classes — the current class with big buttons (Open class, Present, Code on the board) and your other classes below. This is also where you create a new class. |
| `teacher.guide.sections.dashboard-tour.content.3` | Eigen materiaal — je eigen bouwstenen: uitleg & opdrachtkaarten voor leerlingen en templates. Deze gebruik je over klassen heen. | Own materials — your own building blocks: instructions & assignment cards for students, and templates. You use these across classes. |
| `teacher.guide.sections.dashboard-tour.content.4` | Lesideeën — kant-en-klare lessen (ingebouwd of zelfgemaakt). Kies er een, kies een klas en controleer wat je leerlingen gaan zien. | Lesson ideas — ready-made lessons (built-in or your own). Pick one, choose a class and check what your students will see. |
| `teacher.guide.sections.dashboard-tour.content.5.type` | heading | heading |
| `teacher.guide.sections.dashboard-tour.content.5.text` | Hulp en uitloggen | Help and logout |
| `teacher.guide.sections.dashboard-tour.content.6` | Rechtsboven vind je de knoppen 'Handleiding' (dit scherm) en 'Uitloggen'. Verspreid over het dashboard zie je kleine ?-knopjes; die brengen je meteen naar het juiste hoofdstuk van deze handleiding. | Top right you'll find the 'Guide' (this screen) and 'Log out' buttons. Throughout the dashboard you'll see small ? buttons; they take you straight to the right chapter of this guide. |
| `teacher.guide.sections.dashboard-tour.content.7.type` | heading | heading |
| `teacher.guide.sections.dashboard-tour.content.7.text` | Zo zet je een klas op | How to set up a class |
| `teacher.guide.sections.dashboard-tour.content.8` | Heb je nog geen klassen, dan zie je een welkomstblok met de drie basisstappen: maak een klas → kies een opdracht → zet de code op het bord. | If you have no classes yet, you see a welcome block with the three basic steps: create a class → choose an assignment → put the code on the board. |
| `teacher.guide.sections.assignments.title` | De vier opdracht-types | The four assignment types |
| `teacher.guide.sections.assignments.content.0` | Je zet per klas één opdracht tegelijk klaar. Dat gaat in drie stappen: 1 Kies (zelf samenstellen of een kant-en-klare les), 2 Controleer & pas aan (je ziet precies wat de leerling ziet), 3 Code op het bord. Je start dit vanuit de klas met 'Kies een opdracht' of 'Andere opdracht kiezen'. Er zijn vier types; leerlingen die de klascode invoeren, worden automatisch naar de juiste flow geleid. | You prepare one active assignment per class at a time, in three steps: 1 Choose (build it yourself or a ready-made lesson), 2 Check & adjust (you see exactly what the student sees), 3 Code on the board. Start from the class with 'Choose an assignment' or 'Choose another assignment'. There are four types; students entering the class code are automatically routed to the right flow. |
| `teacher.guide.sections.assignments.content.1.type` | heading | heading |
| `teacher.guide.sections.assignments.content.1.text` | Vrij componeren | Free composition |
| `teacher.guide.sections.assignments.content.2` | De leerling componeert vrij binnen een thema dat jij kiest (bijvoorbeeld De Stad of Winterspelen). Geen afbeelding of verhaal — puur ontdekken en bouwen. Ideaal voor open, zelfstandige opdrachten. | The student composes freely within a theme you choose (for example The City or Winter Games). No image or story — just exploring and building. Ideal for open, independent assignments. |
| `teacher.guide.sections.assignments.content.3.type` | heading | heading |
| `teacher.guide.sections.assignments.content.3.text` | Bij een afbeelding (praatplaat) | With an image (sound map) |
| `teacher.guide.sections.assignments.content.4` | De hele klas werkt op één gedeelde afbeelding: elke leerling plaatst zijn compositie op een plek, en jij presenteert het resultaat klassikaal op het digibord. Zie het hoofdstuk 'Praatplaat gebruiken'. | The whole class works on one shared image: each student places their composition on a spot, and you present the result to the class on the whiteboard. See the 'Using a sound map' chapter. |
| `teacher.guide.sections.assignments.content.5.type` | heading | heading |
| `teacher.guide.sections.assignments.content.5.text` | Storyboard | Storyboard |
| `teacher.guide.sections.assignments.content.6` | De leerling verklankt een verhaal van meerdere scènes; de tijdlijn wordt automatisch in secties verdeeld. Goed voor opbouw, contrast en vormschema. | The student sets a multi-scene story to sound; the timeline is automatically divided into sections. Good for structure, contrast and form. |
| `teacher.guide.sections.assignments.content.7.type` | heading | heading |
| `teacher.guide.sections.assignments.content.7.text` | Template van docent | Teacher template |
| `teacher.guide.sections.assignments.content.8` | De leerling bouwt verder op een compositie die jij hebt gemaakt, met optionele slotopties. Zie het hoofdstuk 'Templates maken'. | The student builds on a composition you made, with optional lock options. See the 'Creating templates' chapter. |
| `teacher.guide.sections.assignments.content.9` | Aan elke opdracht kun je een opdrachtkaart met instructies koppelen die de leerling vóór het starten ziet — zie 'Opdrachtkaarten maken'. | You can attach an assignment card with instructions to any assignment, which the student sees before starting — see 'Creating assignment cards'. |
| `teacher.guide.sections.assignments.content.10.type` | heading | heading |
| `teacher.guide.sections.assignments.content.10.text` | Titels en live wijzigingen | Titles and live changes |
| `teacher.guide.sections.assignments.content.11` | Onder 'Meer opties' bij de opdracht (en op het codescherm na het klaarzetten) kun je 'Leerlingen typen zelf een titel' uitzetten. De app kiest dan zelf een titel, zonder invoerveld; handig om te voorkomen dat kinderen hun naam in de titel zetten. | Under 'More options' on the assignment (and on the code screen after setting it) you can turn off 'Students type their own title'. The app then picks a title itself, without an input field; handy to stop children putting their name in the title. |
| `teacher.guide.sections.assignments.content.12` | Wijzig je tijdens de les de opdrachtkaart, de tijdsduur, de peer-feedback of de titelinstelling, dan nemen de leerlingen die al bezig zijn dat binnen ongeveer een minuut over. Activeer je een andere opdracht, dan zien ze een melding en kunnen ze hun soundscape afmaken of een nieuwe beginnen. | If you change the assignment card, the duration, peer feedback or the title setting during the lesson, students who are already working pick it up within about a minute. If you activate a different assignment, they see a message and can finish their soundscape or start a new one. |
| `teacher.guide.sections.assignment-cards.title` | Opdrachtkaarten maken | Creating assignment cards |
| `teacher.guide.sections.assignment-cards.content.0` | Een opdrachtkaart is een korte instructiekaart — een titel en maximaal tien bullets — die de leerling ziet ná het invoeren van de klascode en vóór het starten. Zo weet de leerling meteen wat de bedoeling is. | An assignment card is a short instruction card — a title and up to ten bullets — that the student sees after entering the class code and before starting. So the student knows right away what the task is. |
| `teacher.guide.sections.assignment-cards.content.1.type` | heading | heading |
| `teacher.guide.sections.assignment-cards.content.1.text` | Vorm-onafhankelijk en herbruikbaar | Form-independent and reusable |
| `teacher.guide.sections.assignment-cards.content.2` | Dezelfde opdrachtkaart werkt bij elk opdracht-type (vrij, praatplaat, storyboard of template) en je hergebruikt hem over klassen heen. De kaart hangt aan de opdracht, niet aan het type. | The same assignment card works with any assignment type (free, sound map, storyboard or template) and you reuse it across classes. The card is attached to the assignment, not the type. |
| `teacher.guide.sections.assignment-cards.content.3.type` | heading | heading |
| `teacher.guide.sections.assignment-cards.content.3.text` | Aanmaken en beheren | Creating and managing |
| `teacher.guide.sections.assignment-cards.content.4` | Ga naar het tabblad 'Eigen materiaal' → 'Uitleg & opdrachtkaarten voor leerlingen'. Klik op 'Nieuwe opdrachtkaart', geef een titel en voeg bullets toe (bijvoorbeeld 'Gebruik minstens drie verschillende geluiden'). Kaarten kun je later bewerken en verwijderen. | Go to the 'Own materials' tab → 'Instructions & assignment cards for students'. Click 'New assignment card', give it a title and add bullets (for example 'Use at least three different sounds'). You can edit and delete cards later. |
| `teacher.guide.sections.assignment-cards.content.5.type` | heading | heading |
| `teacher.guide.sections.assignment-cards.content.5.text` | Koppelen aan een opdracht | Linking to an assignment |
| `teacher.guide.sections.assignment-cards.content.6` | In stap 2 van het klaarzetten (Controleer & pas aan) kies je optioneel een opdrachtkaart; rechts zie je meteen hoe de leerling hem ziet. Kies je er geen, dan toont de app een standaard-uitleg die bij het opdracht-type past. Later wijzigen kan via 'Meer opties' in de klas. | In step 2 of setting up (Check & adjust) you optionally choose an assignment card; on the right you immediately see how the student sees it. If you pick none, the app shows a default explanation matching the assignment type. You can change it later under 'More options' in the class. |
| `teacher.guide.sections.lesson-cards.title` | Lesideeën gebruiken | Using lesson ideas |
| `teacher.guide.sections.lesson-cards.content.0` | Onder het tabblad 'Lesideeën' vind je lessen die al klaar zijn. Er zijn twee soorten: compositieopdrachten en leskaarten. Zoek op een woord of kies een groep, een muzikaal onderwerp of een thema. | Under the 'Lesson ideas' tab you find lessons that are ready to use. There are two kinds: composition assignments and lesson cards. Search for a word, or choose an age group, a musical topic or a theme. |
| `teacher.guide.sections.lesson-cards.content.1.type` | heading | heading |
| `teacher.guide.sections.lesson-cards.content.1.text` | Compositieopdrachten | Composition assignments |
| `teacher.guide.sections.lesson-cards.content.2` | Een compositieopdracht is een hele les rond één muzikaal idee. Op de pagina staan vier tabs: over de les, wat je vooraf doet, hoe leerlingen het maken en hoe je nabespreekt. Kies zelf het thema en de werkwijze; bij één werkwijze staat ons advies. Titel, beeld, geluiden en uitleg voor leerlingen passen zich aan je keuze aan. | A composition assignment is a complete lesson around one musical idea. The page has four tabs: about the lesson, what you do before, how students create it and how you discuss it. You choose the theme and the way of working; one of them is marked as our advice. The title, picture, sounds and student instructions follow your choice. |
| `teacher.guide.sections.lesson-cards.content.3.type` | heading | heading |
| `teacher.guide.sections.lesson-cards.content.3.text` | Ingebouwde en eigen leskaarten | Built-in and your own lesson cards |
| `teacher.guide.sections.lesson-cards.content.4` | Een leskaart is korter: een opdracht met een bron (bijvoorbeeld een storyboard of praatplaat), uitleg voor leerlingen, een lesdoel en fasen. | A lesson card is shorter: an assignment with a source (for example a storyboard or sound map), instructions for students, a learning goal and phases. |
| `teacher.guide.sections.lesson-cards.content.5` | Er zijn ingebouwde leskaarten (bijvoorbeeld Robotfabriek, Verspringen, Vrij componeren en Drum beat) die voor elke docent klaarstaan. Daarnaast kun je zelf leskaarten samenstellen. | There are built-in lesson cards (for example Robot Factory, Long Jump, Free composition and Drum beat) ready for every teacher. You can also compose your own lesson cards. |
| `teacher.guide.sections.lesson-cards.content.6.type` | heading | heading |
| `teacher.guide.sections.lesson-cards.content.6.text` | Klaarzetten | Setting up |
| `teacher.guide.sections.lesson-cards.content.7` | Open een les en klik op 'Zet klaar voor een klas'. Kies een klas of maak er een. Met 'Zet de code op het bord' staat de les meteen klaar en verschijnt de klascode groot op het scherm. Met 'Eerst aanpassen' controleer je eerst wat leerlingen zien. | Open a lesson and click 'Set up for a class'. Choose a class or create one. 'Put the code on the board' sets the lesson up right away and shows the class code large on screen. 'Adjust first' lets you check what students see. |
| `teacher.guide.sections.lesson-cards.content.8.type` | heading | heading |
| `teacher.guide.sections.lesson-cards.content.8.text` | Zelf een leskaart maken | Creating your own lesson card |
| `teacher.guide.sections.lesson-cards.content.9` | Klik op 'Nieuwe leskaart'. Kies het type, de bron uit de catalogus, optioneel een opdrachtkaart, en vul titel, niveau, lesdoel en fasen in. Een cover-afbeelding wordt automatisch afgeleid uit de gekozen bron. Je eigen leskaarten kun je bewerken en verwijderen; de ingebouwde niet. | Click 'New lesson card'. Choose the type, the resource from the catalogue, optionally an assignment card, and fill in title, level, learning goal and phases. A cover image is derived automatically from the chosen resource. You can edit and delete your own lesson cards; built-in ones you cannot. |
| `teacher.guide.sections.lesson-cards.content.10.type` | heading | heading |
| `teacher.guide.sections.lesson-cards.content.10.text` | PDF bij de les | PDF with the lesson |
| `teacher.guide.sections.lesson-cards.content.11` | Hangt er een pdf aan de leskaart, dan open je die op de pagina van de les. Handig om te printen of te delen met collega's. | If a pdf is attached to the lesson card, you open it on the lesson page. Handy to print or share with colleagues. |
| `teacher.guide.sections.compose-modes.title` | Compositiemodi | Composition modes |
| `teacher.guide.sections.compose-modes.content.0` | Wanneer een leerling op 'Nieuwe compositie' klikt, kiest hij of zij eerst een modus. Elke modus past bij een ander leerdoel. | When a student clicks 'New soundscape', they first choose a mode. Each mode suits a different learning objective. |
| `teacher.guide.sections.compose-modes.content.1.type` | heading | heading |
| `teacher.guide.sections.compose-modes.content.1.text` | Vrij componeren | Free composition |
| `teacher.guide.sections.compose-modes.content.2` | De leerling kiest een thema (bijv. De Stad of Winterspelen) en gaat zelf op ontdekkingstocht. Er zijn geen afbeeldingen of secties — de leerling bepaalt zelf de structuur. Dit past bij open opdrachten en zelfstandig verkennen. | The student picks a theme (e.g. The City or Winter Games) and explores freely. There are no images or sections — the student decides the structure. This suits open-ended assignments and independent exploration. |
| `teacher.guide.sections.compose-modes.content.3.type` | heading | heading |
| `teacher.guide.sections.compose-modes.content.3.text` | Bij een afbeelding | With an image |
| `teacher.guide.sections.compose-modes.content.4` | De leerling kiest een afbeelding (bijv. Koningsdag, Sportveld) en componeert een klanklandschap dat bij dat beeld past. Het thema wordt automatisch bepaald door de afbeelding. Dit is geschikt voor luister- en verklankingsopdrachten: 'Welke geluiden hoor je op deze plek?' | The student picks an image (e.g. King's Day, Sports Field) and creates a soundscape to match that scene. The theme is automatically determined by the image. This suits listening and sound-illustration tasks: 'What sounds do you hear in this place?' |
| `teacher.guide.sections.compose-modes.content.5.type` | heading | heading |
| `teacher.guide.sections.compose-modes.content.5.text` | Bij een storyboard | With a storyboard |
| `teacher.guide.sections.compose-modes.content.6` | De leerling kiest een verhaal van meerdere afbeeldingen (bijv. Start → Sprong → Landing). De tijdlijn wordt automatisch opgedeeld in secties die overeenkomen met de afbeeldingen, zodat de leerling oefent met muzikale opbouw en vormschema. Dit past bij opdrachten over spanning, contrast en structuur. | The student picks a story of multiple images (e.g. Start → Jump → Landing). The timeline is automatically divided into sections matching the images, so the student practises musical structure and form. This suits assignments about tension, contrast and structure. |
| `teacher.guide.sections.compose-modes.content.7.type` | heading | heading |
| `teacher.guide.sections.compose-modes.content.7.text` | Template + storyboard combineren | Template + storyboard combined |
| `teacher.guide.sections.compose-modes.content.8` | Als docent kun je ook een template koppelen aan een storyboard. De leerling krijgt dan een vaste compositie als startpunt, inclusief de secties en afbeeldingen van het storyboard. Zo combineer je een gerichte opdracht met visuele begeleiding. | As a teacher you can also link a template to a storyboard. The student then gets a fixed composition as starting point, including the storyboard's sections and images. This combines a guided assignment with visual support. |
| `teacher.guide.sections.templates.title` | Templates maken | Creating templates |
| `teacher.guide.sections.templates.content.0` | Een template is een compositie die jij als startpunt voor leerlingen klaarzet. Bijvoorbeeld: een lege track-structuur, een vast ritme, of een halfafgemaakt lied dat leerlingen afmaken. | A template is a composition you prepare as a starting point for students. For example: an empty track structure, a fixed rhythm, or a half-finished song that students complete. |
| `teacher.guide.sections.templates.content.1.type` | heading | heading |
| `teacher.guide.sections.templates.content.1.text` | Template aanmaken | Creating a template |
| `teacher.guide.sections.templates.content.2` | Bouw een compositie op in de studio en ga naar het podium. Ben je ingelogd, dan zie je bovenaan een docentbalk met 'Opslaan als opdracht'. Je kunt een naam en beschrijving geven, en slotopties kiezen: wil je dat leerlingen de bestaande clips kunnen aanpassen? Mogen ze tracks toevoegen? Wordt de sample-bibliotheek vastgezet? | Build a composition in the studio and go to the stage. When you are logged in, you see a teacher bar at the top with 'Save as assignment'. You can give it a name and description, and choose lock options: can students modify existing clips? Can they add tracks? Is the sample library locked? |
| `teacher.guide.sections.templates.content.3.type` | heading | heading |
| `teacher.guide.sections.templates.content.3.text` | Template activeren | Activating a template |
| `teacher.guide.sections.templates.content.4` | Na opslaan verschijnt de template onder 'Eigen materiaal'. Zet hem klaar voor een klas via 'Kies een opdracht' → 'Een begin afmaken'. Let op: een template is gekoppeld aan een thema — leerlingen krijgen automatisch hetzelfde thema als jij gebruikt hebt. | After saving, the template appears under 'Own materials'. Set it up for a class via 'Choose an assignment' → 'Finish a beginning'. Note: a template is linked to a theme — students automatically get the same theme you used. |
| `teacher.guide.sections.templates.content.5.type` | heading | heading |
| `teacher.guide.sections.templates.content.5.text` | Slotopties | Lock options |
| `teacher.guide.sections.templates.content.6` | Bij het opslaan bepaal je met vier slotopties hoeveel vrijheid de leerling krijgt: | When saving you decide with four lock options how much freedom the student gets: |
| `teacher.guide.sections.templates.content.7` | Clips vergrendelen — de leerling kan jouw bestaande clips niet verplaatsen, trimmen of verwijderen. | Lock clips — the student cannot move, trim or delete your existing clips. |
| `teacher.guide.sections.templates.content.8` | Secties vergrendelen — de sectie-indeling (het vormschema) ligt vast. | Lock sections — the section layout (the form) is fixed. |
| `teacher.guide.sections.templates.content.9` | Bibliotheek vastzetten — de leerling kan geen nieuwe geluiden verzamelen; alleen de meegegeven samples zijn beschikbaar. | Lock library — the student cannot collect new sounds; only the provided samples are available. |
| `teacher.guide.sections.templates.content.10` | Nieuwe clips toestaan — staat dit uit, dan kan de leerling niets aan de timeline toevoegen en alleen bestaande clips bewerken. | Allow new clips — if turned off, the student cannot add anything to the timeline and can only edit existing clips. |
| `teacher.guide.sections.templates.content.11` | Combineer ze naar wens: van een volledig open startpunt tot een strak afgebakende oefening. | Combine them as you like: from a fully open starting point to a tightly bounded exercise. |
| `teacher.guide.sections.praatplaat.title` | Praatplaat gebruiken | Using a sound map |
| `teacher.guide.sections.praatplaat.content.0` | Een praatplaat is een gezamenlijke klankkaart: elke leerling maakt een kleine compositie en plaatst die op een positie op een afbeelding (bijvoorbeeld een bos, een stad, een markt). Als docent kun je de praatplaat daarna klassikaal presenteren — je klikt op een spot en hoort wat die leerling heeft gemaakt. | A sound map is a shared picture full of sounds: each student creates a small composition and places it on a position on an image (e.g. a forest, a city, a market). As teacher you can then present the sound map to the class — click a spot and hear what that student made. |
| `teacher.guide.sections.praatplaat.content.1.type` | heading | heading |
| `teacher.guide.sections.praatplaat.content.1.text` | Praatplaat aanmaken | Creating a sound map |
| `teacher.guide.sections.praatplaat.content.2` | Open de klas en kies 'Kies een opdracht' (of 'Andere opdracht kiezen'). Kies 'Samen één plaat verklanken' en daarna een plaat. In stap 2 kies je het geluidsthema; dat staat al ingesteld op het thema dat bij de plaat past. Per klas kan er maar één opdracht tegelijk actief zijn. | Open the class and choose 'Choose an assignment' (or 'Choose another assignment'). Pick 'Score one picture together' and then an image. In step 2 you choose the sound theme; it is already set to the theme that fits the image. Each class can only have one active assignment at a time. |
| `teacher.guide.sections.praatplaat.content.3.type` | heading | heading |
| `teacher.guide.sections.praatplaat.content.3.text` | Wat leerlingen zien | What students see |
| `teacher.guide.sections.praatplaat.content.4` | Leerlingen voeren de 4-cijferige klascode in op het startscherm. Ze zien dan een voorvertoning van de praatplaat. Na klikken op 'Starten' kiezen ze een plek op de afbeelding waar ze hun compositie willen plaatsen. Daarna maken ze hun compositie zoals gewoonlijk in de studio. Wanneer ze opslaan, wordt de compositie automatisch aan de gekozen plek gekoppeld. Via de knop 'Kies een nieuwe plek' kunnen ze daarna nog een compositie toevoegen op een andere plek. | Students enter the 4-digit class code on the start screen. They then see a preview of the sound map. After clicking 'Start' they choose a spot on the image where they want to place their composition. Then they build their composition as usual in the studio. When they save, the composition is automatically linked to the chosen spot. Using the 'Choose a new spot' button they can then add another composition at a different location. |
| `teacher.guide.sections.praatplaat.content.5.type` | heading | heading |
| `teacher.guide.sections.praatplaat.content.5.text` | Presenteren op het digibord | Presenting on the whiteboard |
| `teacher.guide.sections.praatplaat.content.6` | Klik in de klas op 'Presenteren'. Bij een praatplaat zie je de afbeelding met luidspreker-iconen op de plekken waar leerlingen composities hebben geplaatst. Klik op een icoon om de compositie af te spelen. Als meerdere leerlingen dicht bij elkaar staan, worden de spots automatisch geclusterd — je kiest dan uit een lijst. Klik op het vernieuw-icoon rechtsboven om nieuwe composities op te halen. | Click 'Present' in the class. For a sound map you see the image with speaker icons at the spots where students placed compositions. Click an icon to play the composition. If multiple students are close together, spots are automatically clustered — you then pick from a list. Click the refresh icon in the top right to load newly added compositions. |
| `teacher.guide.sections.praatplaat.content.7.type` | heading | heading |
| `teacher.guide.sections.praatplaat.content.7.text` | Link delen met leerlingen | Sharing a link with students |
| `teacher.guide.sections.praatplaat.content.8` | Open in de klas het tabblad '3 · Terugkijken' en kies bij de praatplaat het ⋯-menu → 'Delen met ouders (link)'. Je krijgt een directe URL en een QR-code. Ideaal om op het digibord te projecteren of mee te sturen naar huis. | Open the '3 · Look back' tab in the class and choose the ⋯ menu next to the sound map → 'Share with parents (link)'. You get a direct URL and a QR code. Ideal for projecting on the whiteboard or sending home. |
| `teacher.guide.sections.praatplaat.content.9.type` | heading | heading |
| `teacher.guide.sections.praatplaat.content.9.text` | Publieke luisterpagina | Public listening page |
| `teacher.guide.sections.praatplaat.content.10` | In het deelvenster vind je onderaan de optie 'Luisterpagina'. Klik op 'Maak luisterpagina aan' om een publieke link te genereren. Iedereen met deze link — ook ouders, collega's of gasten — kan de praatplaat bekijken en alle composities beluisteren, zonder login. De link is 30 dagen geldig en kan verlengd worden door opnieuw op de knop te klikken. Er is ook een QR-code beschikbaar om af te drukken of te delen. | At the bottom of the share dialog you'll find the 'Listening page' option. Click 'Create listening page' to generate a public link. Anyone with this link — including parents, colleagues or guests — can view the sound map and listen to all compositions, without logging in. The link is valid for 30 days and can be extended by clicking the button again. A QR code is also available for printing or sharing. |
| `teacher.guide.sections.submissions.title` | Inzendingen bekijken | Reviewing submissions |
| `teacher.guide.sections.submissions.content.0` | In de klas zie je onder '2 · Tijdens de les' alle composities die leerlingen bij jouw klas hebben opgeslagen of ingeleverd, de nieuwste bovenaan. Elke tegel toont de schuilnaam van de leerling en hoe lang geleden het werk binnenkwam. | In the class, '2 · During the lesson' shows all compositions students have saved or handed in for your class, newest first. Each tile shows the student's nickname and how long ago the work came in. |
| `teacher.guide.sections.submissions.content.1.type` | heading | heading |
| `teacher.guide.sections.submissions.content.1.text` | Tabbladen | Tabs |
| `teacher.guide.sections.submissions.content.2` | 'Ingeleverd' toont composities die leerlingen formeel hebben ingeleverd. 'Nog bezig' toont composities die ze wel hebben opgeslagen maar nog niet hebben ingeleverd, met de tijd van de laatste keer opslaan. | 'Handed in' shows compositions students have formally handed in. 'Still working' shows compositions they have saved but not handed in yet, with the time they last saved. |
| `teacher.guide.sections.submissions.content.3.type` | heading | heading |
| `teacher.guide.sections.submissions.content.3.text` | Wat kun je doen? | What can you do? |
| `teacher.guide.sections.submissions.content.4` | Klik op 'Feedback geven' om de inzendingen één voor één te beluisteren. Je ziet het beeld (de plaat of de scènes) boven de tijdlijn, kiest een sticker, sterren en een korte tekst en klikt op 'Opslaan & volgende'. Met 'Presenteren' speel je inzendingen klassikaal af. | Click 'Give feedback' to listen to the submissions one by one. You see the visual (the image or the scenes) above the timeline, choose a sticker, stars and a short text, and click 'Save & next'. Use 'Present' to play submissions for the whole class. |
| `teacher.guide.sections.submissions.content.5.type` | heading | heading |
| `teacher.guide.sections.submissions.content.5.text` | Versies en opnieuw inleveren | Versions and handing in again |
| `teacher.guide.sections.submissions.content.6` | Een leerling kan na feedback verder werken en opnieuw inleveren ('Lever versie 2 in'). Je ziet altijd de nieuwste versie; de schuilnaam blijft hetzelfde. Een leerling kan ook 'Nog één voor deze opdracht' maken: dat wordt een aparte inzending. | After feedback a student can keep working and hand in again ('Hand in version 2'). You always see the latest version; the nickname stays the same. A student can also make 'Another one for this assignment': that becomes a separate submission. |
| `teacher.guide.sections.save-codes.title` | Codes voor leerlingen | Codes for students |
| `teacher.guide.sections.save-codes.content.0` | Leerlingen werken vaak op gedeelde apparaten. Met bewaarcodes kunnen ze verder werken op een ander apparaat — bijvoorbeeld thuis afmaken wat ze op school begonnen zijn. | Students often work on shared devices. Save codes let them continue on another device — for example, finish at home what they started at school. |
| `teacher.guide.sections.save-codes.content.1.type` | heading | heading |
| `teacher.guide.sections.save-codes.content.1.text` | Soorten codes | Code types |
| `teacher.guide.sections.save-codes.content.2` | Vier soorten codes die leerlingen kunnen tegenkomen: een 4-cijferige klascode (om aan jouw klas te koppelen), een leerlingcode zoals ABC-1234 (optioneel; die zet jij klaar, zie hieronder), een 6-tekens bewaarcode (om een eigen soundscape op te slaan en later verder te werken), en een 8-tekens share- of template-code (om alleen te luisteren of een template te openen). | Four code types students may encounter: a 4-digit class code (to link to your class), a student code like ABC-1234 (optional; you set these up, see below), a 6-character save code (to save their own soundscape and continue later), and an 8-character share or template code (for listen-only or opening a template). |
| `teacher.guide.sections.save-codes.content.3.type` | heading | heading |
| `teacher.guide.sections.save-codes.content.3.text` | Hoe werkt het? | How does it work? |
| `teacher.guide.sections.save-codes.content.4` | Een bewaarcode maakt een leerling op het podium in de stap 'Bewaar je soundscape' met de knop 'Bewaar'. Dat gaat zonder naam in te vullen. De app toont een muziekkaart met de 6-tekens code en een QR-code; die schrijft de leerling op of scant hij op het andere apparaat. Op dat andere apparaat voert de leerling de code in op het startscherm om verder te werken. | A student creates a save code on the stage, in the step 'Save your soundscape', with the 'Save' button. No name is needed. The app shows a music card with the 6-character code and a QR code; the student writes it down or scans it on the other device. On that device they enter the code on the start screen to keep working. |
| `teacher.guide.sections.save-codes.content.5.type` | heading | heading |
| `teacher.guide.sections.save-codes.content.5.text` | Verlopen | Expiry |
| `teacher.guide.sections.save-codes.content.6` | Soundscapes met een bewaarcode buiten de klas verlopen automatisch na 60 dagen inactiviteit. Als een leerling tussendoor verder werkt, wordt die teller gereset. Werk dat in de klas is ingeleverd, wordt één jaar na de laatste wijziging automatisch verwijderd. | Soundscapes with a save code outside class automatically expire after 60 days of inactivity. If a student continues working, the counter resets. Work handed in in class is deleted automatically one year after the last change. |
| `teacher.guide.sections.save-codes.content.7.type` | heading | heading |
| `teacher.guide.sections.save-codes.content.7.text` | Leerlingcodes (optioneel) | Student codes (optional) |
| `teacher.guide.sections.save-codes.content.8` | Met leerlingcodes krijgt elk kind een eigen code voor dit schooljaar, bijvoorbeeld ABC-1234. Het kind heeft dan altijd dezelfde schuilnaam, hoeft de klascode niet meer in te voeren en kan op elk apparaat verder werken met 'Verder met je laatste soundscape'. De klascode blijft gewoon werken, bijvoorbeeld voor een invaller of een kind zonder kaartje. | With student codes, each child gets their own code for this school year, for example ABC-1234. The child then always has the same nickname, no longer needs the class code and can keep working on any device with 'Continue with your latest soundscape'. The class code keeps working, for example for a substitute or a child without a card. |
| `teacher.guide.sections.save-codes.content.9` | Je maakt de codes in het klas-detailscherm, in het blok 'Leerlingcodes': kies het aantal en klik op 'Maak codes'. Met 'Print kaartjes' krijg je per code een kaartje met de code, de schuilnaam en een regel waar je de echte naam op schrijft. Die naam staat alleen op papier bij jou; SoundScout slaat geen echte namen op. | You create the codes in the class detail screen, in the 'Student codes' block: choose the number and click 'Create codes'. 'Print cards' gives you one card per code with the code, the nickname and a line where you write the real name. That name stays on paper with you; SoundScout stores no real names. |
| `teacher.guide.sections.save-codes.content.10` | Is een kaartje kwijt of wordt een code misbruikt? Kies 'Nieuwe code': het kind krijgt een nieuwe code, met dezelfde schuilnaam en hetzelfde werk. Met 'Zet uit' schakel je een code tijdelijk uit. Codes gelden tot 31 juli; met 'Bewaar voor volgend jaar' verleng je ze met een jaar. Verlopen codes worden na een jaar automatisch verwijderd, en een klas verwijderen wist ook de codes. | Lost a card or a misused code? Choose 'New code': the child gets a new code, with the same nickname and the same work. 'Turn off' disables a code temporarily. Codes are valid until 31 July; 'Keep for next year' extends them by a year. Expired codes are deleted automatically after a year, and deleting a class also deletes its codes. |
| `teacher.guide.sections.save-codes.content.11` | Een leerlingcode is net zo persoonlijk als een wachtwoord: vraag leerlingen het kaartje goed te bewaren en niet te delen. Na te veel foute pogingen vanaf één netwerk wordt dat netwerk tijdelijk geblokkeerd; een hele school achter één netwerk kan gewoon inloggen. | A student code is as personal as a password: ask students to keep the card safe and not share it. After too many failed attempts from one network, that network is blocked for a while; a whole school behind one network can still log in. |
| `teacher.guide.sections.save-codes.content.12.type` | heading | heading |
| `teacher.guide.sections.save-codes.content.12.text` | Gedeelde computers | Shared computers |
| `teacher.guide.sections.save-codes.content.13` | Op een gedeelde computer zie je soms het werk van de vorige leerling. Na het inleveren staat op het podium de knop 'Klaar, ik stop': die haalt het werk, de code en de feedback van dit apparaat. Het ingeleverde werk blijft veilig bij jou staan. Werk dat nog niet is afgerond, vergeet de app na 12 uur. Vraag leerlingen op een computerlokaal om altijd 'Klaar, ik stop' te kiezen als ze weggaan. Zelf opruimen kan ook: 'Les afronden' op de tab Tijdens de les maakt het werkblad leeg op alle apparaten van de klas. Ingeleverd en bewaard werk blijft staan. | On a shared computer you may see the previous student's work. After handing in, the stage shows an 'I'm done' button: it removes the work, the code and the feedback from this device. The handed-in work stays safe with you. Unfinished work is forgotten by the app after 12 hours. Ask students in a computer room to always choose 'I'm done' when they leave. You can also clear up yourself: 'End the lesson' on the During the lesson tab clears the workspace on every device in the class. Work that was handed in or saved stays. |
| `teacher.guide.sections.classroom-tips.title` | Tips voor de klas | Classroom tips |
| `teacher.guide.sections.classroom-tips.content.0.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.0.text` | Koptelefoons | Headphones |
| `teacher.guide.sections.classroom-tips.content.1` | Koptelefoons zijn bijna onmisbaar. Zonder koptelefoon is het chaotisch in een klas met 25 leerlingen die tegelijk geluiden afspelen. Tip: zet klassikaal de volumes van de Chromebooks op maximaal 50% om gehoorschade te voorkomen. | Headphones are almost essential. Without them it's chaotic in a class of 25 students playing sounds at once. Tip: set Chromebook volumes to max 50% class-wide to prevent hearing damage. |
| `teacher.guide.sections.classroom-tips.content.2.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.2.text` | Geluid werkt niet? | Sound not working? |
| `teacher.guide.sections.classroom-tips.content.3` | Browsers blokkeren standaard audio totdat de gebruiker iets klikt. SoundScout vangt dit op bij de eerste klik of tap — leerlingen hoeven hier niets voor te doen, maar als geluid ontbreekt, laat ze dan even op het scherm tikken. Als een sample echt niet laadt, vernieuw dan de pagina — de compositie blijft lokaal bewaard. | Browsers block audio by default until the user clicks. SoundScout handles this on the first click or tap — students don't need to do anything, but if there's no sound, have them tap the screen. If a sample really won't load, refresh the page — the composition is saved locally. |
| `teacher.guide.sections.classroom-tips.content.4.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.4.text` | Apparaten | Devices |
| `teacher.guide.sections.classroom-tips.content.5` | SoundScout werkt op Chromebooks en iPads. iPad: gebruik het landschapsformaat voor meer werkruimte. Safari werkt het beste. Chromebook: zorg dat het apparaat niet in slaapstand gaat tijdens opnames — dat onderbreekt het web-audio-systeem. | SoundScout works on Chromebooks and iPads. iPad: use landscape orientation for more workspace. Safari works best. Chromebook: make sure the device doesn't go to sleep during recordings — it interrupts the web audio system. |
| `teacher.guide.sections.classroom-tips.content.6.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.6.text` | Sectie-loop: eerst een sectie maken | Section loop: create a section first |
| `teacher.guide.sections.classroom-tips.content.7` | In de studio kan een deel van de tijdlijn herhaald worden: tik op een sectie en zet 'Loop deze sectie' aan. Let op: dit werkt pas nadat er een sectie is gemaakt met de vlag-knop in de tijdlijnbalk (bij een storyboard staan de secties er automatisch). Zonder sectie-loop herhaalt de loop-knop de hele tijdlijn. | In the studio, part of the timeline can be repeated: tap a section and turn on 'Loop this section'. Note: this only works after a section has been created with the flag button in the timeline bar (with a storyboard, sections are added automatically). Without a section loop, the loop button repeats the entire timeline. |
| `teacher.guide.sections.classroom-tips.content.8.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.8.text` | Tijdsplanning | Timing |
| `teacher.guide.sections.classroom-tips.content.9` | Reken ongeveer 15-20 minuten voor de eerste kennismaking (verkennen, geluiden verzamelen), en 30-45 minuten voor het daadwerkelijk componeren. Een complete les met template of praatplaat past meestal in één blok van 45 minuten. | Plan about 15-20 minutes for first exploration (exploring, collecting sounds), and 30-45 minutes for actual composing. A complete lesson with template or sound map usually fits in a 45-minute block. |
| `teacher.guide.sections.classroom-tips.content.10.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.10.text` | Klaarzetten vóór de les | Set up before the lesson |
| `teacher.guide.sections.classroom-tips.content.11` | Zet de opdracht alvast klaar en zet de klascode op het bord met 'Code op het bord' (groot, ook schermvullend; je ziet de namen van leerlingen binnenkomen). Test één apparaat vooraf: code invoeren, geluid aan, koptelefoon erin. Wil je een tijdsduur meegeven? Vul die in bij stap 2 of onder 'Meer opties' — leerlingen zien hem op hun startscherm. | Set up the assignment in advance and put the class code on the board with 'Code on the board' (large, also fullscreen; you see students' names coming in). Test one device beforehand: enter the code, sound on, headphones in. Want to share a duration? Fill it in at step 2 or under 'More options' — pupils see it on their start screen. |
| `teacher.guide.sections.classroom-tips.content.12.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.12.text` | Werkvormen | Ways of working |
| `teacher.guide.sections.classroom-tips.content.13` | In tweetallen werkt SoundScout het prettigst: één bedient, één luistert mee en adviseert — halverwege wisselen. Klassikaal starten met de praatplaat op het digibord geeft focus: verken samen het beeld en verdeel de plekken voordat iedereen zelf begint. | SoundScout works best in pairs: one operates, one listens along and advises — swap halfway. Starting together with the sound map on the whiteboard creates focus: explore the image as a class and divide the spots before everyone starts. |
| `teacher.guide.sections.classroom-tips.content.14.type` | heading | heading |
| `teacher.guide.sections.classroom-tips.content.14.text` | Afronden en presenteren | Wrapping up and presenting |
| `teacher.guide.sections.classroom-tips.content.15` | Reserveer de laatste tien minuten voor het presenteren: klik in de klas op 'Presenteren' en speel een paar inzendingen klassikaal af. Leerlingen die klaar zijn kunnen ondertussen elkaars werk beluisteren (als je 'Klasgenoten laten luisteren' aanzette) of hun compositie verfijnen met effecten. | Reserve the last ten minutes for presenting: click 'Present' in the class and play a few submissions together. Pupils who finish early can listen to each other's work (if you turned on 'Let classmates listen') or refine their composition with effects. |
| `teacher.guide.sections.classroom-tips.content.16` | Sequencer: laat leerlingen eerst één spoor vullen en pas daarna een tweede toevoegen. Het verschil tussen 'uitklinken' en 'afkappen' is een mooie luisteropdracht: hetzelfde patroon klinkt er heel anders door. | Sequencer: have students fill one track first and only then add a second. The difference between 'ring out' and 'cut off' makes a fine listening task: the same pattern sounds completely different. |
| `teacher.guide.sections.feedback-tips.title` | Tips voor feedback geven | Tips for giving feedback |
| `teacher.guide.sections.feedback-tips.content.0` | Feedback geven op muziek voelt voor veel docenten lastiger dan op een tekst of werkstuk — er is geen goed of fout. Deze aanpak maakt het concreet, ook zonder muzikale achtergrond. | Giving feedback on music feels harder than on a text or project for many teachers — there is no right or wrong. This approach makes it concrete, even without a musical background. |
| `teacher.guide.sections.feedback-tips.content.1.type` | heading | heading |
| `teacher.guide.sections.feedback-tips.content.1.text` | Beschrijf wat je hoort | Describe what you hear |
| `teacher.guide.sections.feedback-tips.content.2` | De sterkste feedback begint met luisteren en benoemen, niet met beoordelen. "Ik hoor dat het rustig begint en dan steeds drukker wordt" is voor een leerling waardevoller dan "goed gedaan". Wat je beschrijft laat zien dát je geluisterd hebt — en leert leerlingen woorden geven aan muziek. | The strongest feedback starts with listening and naming, not judging. "I hear it starts calm and gets busier" is worth more to a pupil than "well done". Describing shows that you listened — and teaches pupils words for music. |
| `teacher.guide.sections.feedback-tips.content.3.type` | heading | heading |
| `teacher.guide.sections.feedback-tips.content.3.text` | Koppel aan een keuze van de leerling | Connect it to a choice the pupil made |
| `teacher.guide.sections.feedback-tips.content.4` | Vraag naar de bedoeling: "Waarom heb je hier dit geluid gekozen?" of benoem een keuze: "Je hebt de vogels zachter gezet dan de voetstappen — daardoor lijkt het alsof je door het park loopt." Zo wordt feedback een gesprek over compositiekeuzes in plaats van een cijfer. | Ask about intent: "Why did you pick this sound here?" or name a choice: "You made the birds quieter than the footsteps — it feels like walking through the park." Feedback becomes a conversation about composing choices instead of a grade. |
| `teacher.guide.sections.feedback-tips.content.5.type` | heading | heading |
| `teacher.guide.sections.feedback-tips.content.5.text` | Gebruik sticker, sterren en tekst samen | Use sticker, stars and text together |
| `teacher.guide.sections.feedback-tips.content.6` | De sticker en sterren zijn snelle aanmoediging; het tekstvak is de plek voor één concrete observatie of vraag. Eén goede zin is genoeg — kies desnoods een van de tipzinnen. Met 'Opslaan & volgende' ga je meteen door naar de volgende leerling; leerlingen lezen je reactie op hun eigen podium terug. | The sticker and stars are quick encouragement; the text box is the place for one concrete observation or question. One good sentence is enough — pick one of the tip sentences if you like. 'Save & next' takes you straight to the next student; students read your reaction on their own stage. |
| `teacher.guide.sections.feedback-tips.content.7.type` | heading | heading |
| `teacher.guide.sections.feedback-tips.content.7.text` | Voorbeeldzinnen | Example sentences |
| `teacher.guide.sections.feedback-tips.content.8` | "Sterk begin — het eerste geluid zet meteen de sfeer." · "Ik hoor een duidelijke herhaling, dat maakt het echt muziek." · "Wat zou er gebeuren als je hier een stilte laat vallen?" · "Jouw einde is abrupt — expres, of wil je het laten uitdoven met een fade?" · "De twee lagen passen mooi bij elkaar; durf je er een derde bij te zoeken?" | "Strong opening — the first sound sets the mood right away." · "I hear a clear repetition, that makes it real music." · "What would happen if you left a silence here?" · "Your ending is abrupt — on purpose, or would a fade-out help?" · "The two layers fit nicely; would you dare to add a third?" |
| `teacher.guide.sections.feedback-tips.content.9.type` | heading | heading |
| `teacher.guide.sections.feedback-tips.content.9.text` | Peer feedback als opwarmer | Peer feedback as a warm-up |
| `teacher.guide.sections.feedback-tips.content.10` | Zet 'Klasgenoten laten luisteren' aan zodat leerlingen elkaars werk eerst beoordelen op de criteria van jouw feedbackkaart. Dat traint hun luistertaal — en jouw feedback landt daarna beter, omdat de klas al in "luistermodus" staat. | Turn on 'Let classmates listen' so students first rate each other's work on the criteria of your feedback card. That trains their listening vocabulary — and your feedback lands better afterwards, because the class is already in "listening mode". |
| `teacher.guide.sections.sequencer.title` | De sequencer | The sequencer |
| `teacher.guide.sections.sequencer.content.0` | De sequencer is een raster waarin een leerling een ritme bouwt dat zichzelf herhaalt. Het is geen aparte compositievorm, maar gereedschap bínnen de studio: je kunt hem gebruiken bij vrij componeren, bij een afbeelding, bij een storyboard en bij een praatplaat. | The sequencer is a grid in which a student builds a rhythm that repeats itself. It is not a separate way of composing but a tool inside the studio: it works with free composing, with an image, with a storyboard and with a sound map. |
| `teacher.guide.sections.sequencer.content.1.type` | heading | heading |
| `teacher.guide.sections.sequencer.content.1.text` | Hoe het werkt | How it works |
| `teacher.guide.sections.sequencer.content.2` | Elk vakje in het raster is één tel; zestien vakjes zijn dus vier maten. De leerling koppelt per spoor één geluid uit de eigen bibliotheek en klikt vakjes aan: op elk aangeklikt vakje klinkt dat geluid. Een sequence start met drie sporen en kan groeien tot acht. De lengte is instelbaar van vier tot tweeëndertig vakjes. | Every cell in the grid is one beat, so sixteen cells make four bars. The student links one sound from their own library to each track and clicks cells: on every active cell that sound plays. A sequence starts with three tracks and can grow to eight. The length is adjustable from four to thirty-two cells. |
| `teacher.guide.sections.sequencer.content.3` | Zodra een sequence gemaakt is, verschijnt hij als gekleurd blokje in de bibliotheek. Dat blokje sleept de leerling naar de tijdlijn, net als een gewoon geluid. Uitrekken laat het patroon zich herhalen; dupliceren en volume werken zoals bij elk ander blokje. Bewerkt de leerling het patroon later, dan veranderen álle geplaatste kopieën mee. | Once a sequence exists it appears as a coloured block in the library. The student drags that block onto the timeline just like an ordinary sound. Stretching it repeats the pattern; duplicating and volume work as with any other block. If the student edits the pattern later, every placed copy changes along with it. |
| `teacher.guide.sections.sequencer.content.4.type` | heading | heading |
| `teacher.guide.sections.sequencer.content.4.text` | Uitklinken of afkappen | Ring out or cut off |
| `teacher.guide.sections.sequencer.content.5` | Per spoor kiest de leerling wat er gebeurt als een geluid nog klinkt terwijl de volgende stap begint. Bij 'uitklinken' mogen geluiden over elkaar heen doorklinken — dat geeft een vloeiend, filmisch resultaat. Bij 'afkappen' stopt het vorige geluid meteen, wat een strak en percussief ritme oplevert. Laat leerlingen het verschil bewust vergelijken: het is een mooie ingang voor de begrippen legato en staccato. | For each track the student chooses what happens when a sound is still playing as the next step begins. With 'ring out' sounds may overlap, which gives a flowing, cinematic result. With 'cut off' the previous sound stops immediately, producing a tight, percussive rhythm. Let students compare the two on purpose: it is a fine way into the concepts legato and staccato. |
| `teacher.guide.sections.sequencer.content.6.type` | heading | heading |
| `teacher.guide.sections.sequencer.content.6.text` | Didactische waarde | Educational value |
| `teacher.guide.sections.sequencer.content.7` | De sequencer maakt maatstructuur zichtbaar: leerlingen zien de vier tellen per maat letterlijk als vakjes. Dat helpt bij puls, maatsoort en herhaling, en het is een natuurlijke brug naar notatie — het raster ís een grafische partituur. Omdat het patroon blijft doorlopen, hoort de leerling direct wat een verandering doet; dat nodigt uit tot experimenteren zonder faalangst. | The sequencer makes metre visible: students literally see the four beats of a bar as cells. That supports pulse, time signature and repetition, and it is a natural bridge to notation — the grid is a graphic score. Because the pattern keeps looping, students hear the effect of a change straight away, which invites experimenting without fear of failure. |
| `teacher.guide.sections.sequencer.content.8` | Mooie opdrachten zijn bijvoorbeeld: bouw een ritme dat past bij het weer op de praatplaat, maak een spannende ondergrond voor scène drie van het storyboard, of laat twee leerlingen om de beurt twee maten vullen (vraag en antwoord). | Good assignments include: build a rhythm that matches the weather on the sound map, make a tense underlay for scene three of the storyboard, or let two students fill two bars each in turn (call and response). |
| `teacher.guide.sections.sequencer.content.9.type` | heading | heading |
| `teacher.guide.sections.sequencer.content.9.text` | Praktisch | Practical |
| `teacher.guide.sections.sequencer.content.10` | Sequences horen bij de compositie: ze gaan automatisch mee bij opslaan, bij de bewaarcode, bij het delen van een luisterlink en bij het inleveren via de klascode. Ook in de MP3- en video-export klinkt het patroon precies zoals in de studio. Je hoeft dus niets apart te bewaren. | Sequences belong to the composition: they are included automatically when saving, in the save code, when sharing a listening link and when handing in with a class code. In the MP3 and video export the pattern sounds exactly as it does in the studio. There is nothing separate to store. |
| `teacher.validation.emailRequired` | Voer je e-mailadres in | Please enter your email address |
| `teacher.validation.passwordRequired` | Voer je wachtwoord in | Please enter your password |
| `teacher.validation.nameRequired` | Voer je naam in | Please enter your name |
| `teacher.validation.passwordMinLength` | Wachtwoord moet minimaal 8 tekens zijn | Password must be at least 8 characters |
| `teacher.validation.educatorRequired` | Bevestig dat je docent of onderwijsprofessional bent. | Confirm that you are a teacher or education professional. |
| `teacher.validation.passwordMismatch` | Wachtwoorden komen niet overeen | Passwords do not match |
| `teacher.validation.genericError` | Er ging iets mis | Something went wrong |
| `teacher.validation.passwordLettersDigits` | Gebruik letters én cijfers in je wachtwoord | Use both letters and numbers in your password |
| `teacher.login.subtitle` | Inloggen voor docenten | Teacher login |
| `teacher.login.emailLabel` | E-mailadres | Email address |
| `teacher.login.emailPlaceholder` | docent@school.nl | teacher@school.com |
| `teacher.login.passwordLabel` | Wachtwoord | Password |
| `teacher.login.forgotPassword` | Wachtwoord vergeten? | Forgot password? |
| `teacher.login.submit` | Inloggen | Log in |
| `teacher.login.submitLoading` | Inloggen... | Logging in... |
| `teacher.login.noAccount` | Nog geen account? | Don't have an account? |
| `teacher.login.registerLink` | Registreer hier | Register here |
| `teacher.login.resendConfirmation` | Bevestigingsmail opnieuw sturen | Resend confirmation email |
| `teacher.login.resendLoading` | Versturen... | Sending... |
| `teacher.login.resendSuccess` | Verstuurd! Kijk in je inbox (en spam-map). | Sent! Check your inbox (and spam folder). |
| `teacher.resetPassword.title` | Nieuw wachtwoord | New password |
| `teacher.resetPassword.subtitle` | Kies een nieuw wachtwoord voor je account | Choose a new password for your account |
| `teacher.resetPassword.newPasswordLabel` | Nieuw wachtwoord | New password |
| `teacher.resetPassword.confirmPasswordLabel` | Bevestig nieuw wachtwoord | Confirm new password |
| `teacher.resetPassword.submit` | Wachtwoord wijzigen | Change password |
| `teacher.resetPassword.submitLoading` | Wijzigen... | Changing... |
| `teacher.resetPassword.mismatch` | De wachtwoorden komen niet overeen | The passwords do not match |
| `teacher.resetPassword.successTitle` | Wachtwoord gewijzigd! | Password changed! |
| `teacher.resetPassword.successMessage` | Je kunt nu verder met je nieuwe wachtwoord. | You can now continue with your new password. |
| `teacher.resetPassword.toDashboard` | Naar het dashboard | Go to dashboard |
| `teacher.resetPassword.expiredTitle` | Link verlopen | Link expired |
| `teacher.resetPassword.expiredMessage` | Deze reset-link is verlopen of al gebruikt. Vraag een nieuwe link aan om je wachtwoord te wijzigen. | This reset link has expired or was already used. Request a new link to change your password. |
| `teacher.resetPassword.requestNew` | Nieuwe link aanvragen | Request new link |
| `teacher.register.educatorDeclaration` | Ik ben docent of onderwijsprofessional en gebruik SoundScout voor mijn onderwijs. | I am a teacher or education professional and use SoundScout for my teaching. |
| `teacher.register.subtitle` | Maak een docentenaccount | Create a teacher account |
| `teacher.register.nameLabel` | Naam | Name |
| `teacher.register.namePlaceholder` | Juf Marieke | Ms Smith |
| `teacher.register.emailLabel` | E-mailadres | Email address |
| `teacher.register.emailPlaceholder` | docent@school.nl | teacher@school.com |
| `teacher.register.passwordLabel` | Wachtwoord | Password |
| `teacher.register.passwordPlaceholder` | Minimaal 6 tekens | At least 6 characters |
| `teacher.register.confirmPasswordLabel` | Bevestig wachtwoord | Confirm password |
| `teacher.register.confirmPasswordPlaceholder` | Herhaal je wachtwoord | Repeat your password |
| `teacher.register.submit` | Account aanmaken | Create account |
| `teacher.register.privacyNote` | We bewaren je e-mailadres en naam voor je account. Leerlingen zien je naam bij een opdracht die je zelf maakt. Verwerkersovereenkomst voor je school? Mail hello@soundscout.nl. | We keep your email address and name for your account. Students see your name with an assignment you make yourself. Need a data processing agreement for your school? Email hello@soundscout.nl. |
| `teacher.register.submitLoading` | Account aanmaken... | Creating account... |
| `teacher.register.hasAccount` | Al een account? | Already have an account? |
| `teacher.register.loginLink` | Log hier in | Log in here |
| `teacher.register.successTitle` | Bijna klaar! | Almost there! |
| `teacher.register.successMessage` | We hebben een bevestigingsmail gestuurd naar | We've sent a confirmation email to |
| `teacher.register.successHint` | Controleer ook je spam/ongewenste mail folder als je de mail niet ziet. | Also check your spam/junk folder if you don't see the email. |
| `teacher.register.tipLabel` | Tip: | Tip: |
| `teacher.register.activationInfo` | Klik op de link in de mail om je account te activeren. | Click the link in the email to activate your account. |
| `teacher.forgotPassword.title` | Wachtwoord vergeten? | Forgot password? |
| `teacher.forgotPassword.subtitle` | Geen probleem! We sturen je een reset-link. | No problem! We'll send you a reset link. |
| `teacher.forgotPassword.emailLabel` | E-mailadres | Email address |
| `teacher.forgotPassword.emailPlaceholder` | docent@school.nl | teacher@school.com |
| `teacher.forgotPassword.submit` | Verstuur reset-link | Send reset link |
| `teacher.forgotPassword.submitLoading` | Versturen... | Sending... |
| `teacher.forgotPassword.backToLogin` | Terug naar inloggen | Back to login |
| `teacher.forgotPassword.successTitle` | Check je inbox! | Check your inbox! |
| `teacher.forgotPassword.successMessage` | We hebben een reset-link gestuurd naar | We've sent a reset link to |
| `teacher.forgotPassword.successHint` | Controleer ook je spam/ongewenste mail folder als je de mail niet ziet. | Also check your spam/junk folder if you don't see the email. |
| `teacher.forgotPassword.tipLabel` | Tip: | Tip: |
| `teacher.forgotPassword.resetInfo` | Klik op de link in de mail om een nieuw wachtwoord in te stellen. | Click the link in the email to set a new password. |
| `teacher.dashboard.title` | Docenten Dashboard | Teacher Dashboard |
| `teacher.dashboard.welcome` | Welkom, {{name}} | Welcome, {{name}} |
| `teacher.dashboard.logout` | Uitloggen | Log out |
| `teacher.dashboard.guide` | Handleiding | Guide |
| `teacher.dashboard.myClasses` | Mijn Klassen | My Classes |
| `teacher.dashboard.tabClasses` | Mijn klassen | My classes |
| `teacher.dashboard.tabAssignments` | Eigen materiaal | Own materials |
| `teacher.dashboard.tabLessons` | Lesideeën | Lesson ideas |
| `teacher.dashboard.newClass` | Nieuwe Klas | New Class |
| `teacher.dashboard.loading` | Klassen laden... | Loading classes... |
| `teacher.dashboard.emptyTitle` | Nog geen klassen | No classes yet |
| `teacher.dashboard.emptyDescription` | Maak je eerste klas aan om composities van leerlingen te ontvangen. | Create your first class to receive student compositions. |
| `teacher.dashboard.createFirstClass` | Eerste Klas Aanmaken | Create First Class |
| `teacher.dashboard.createClassError` | Kon klas niet aanmaken | Could not create class |
| `teacher.dashboard.deleteClassTitle` | Klas verwijderen | Delete Class |
| `teacher.dashboard.deleteClassConfirm` | Weet je zeker dat je deze klas wilt verwijderen?<br><br>Alle composities van leerlingen worden ook verwijderd! | Are you sure you want to delete this class?<br><br>All student compositions will also be deleted! |
| `teacher.dashboard.deleteClassError` | Kon klas niet verwijderen | Could not delete class |
| `teacher.dashboard.howItWorks` | Hoe werkt het? | How does it work? |
| `teacher.dashboard.step1` | 1. Maak een klas aan en krijg een 4-cijferige code | 1. Create a class and get a 4-digit code |
| `teacher.dashboard.step2` | 2. Deel de code met je leerlingen | 2. Share the code with your students |
| `teacher.dashboard.step3` | 3. Leerlingen maken een compositie en voeren de code in bij "Delen" | 3. Students create a composition and enter the code under "Share" |
| `teacher.dashboard.step4` | 4. Bekijk alle composities hier in je dashboard | 4. View all compositions here in your dashboard |
| `teacher.dashboard.setup.title` | Zo zet je een klas op | How to set up a class |
| `teacher.dashboard.setup.step1.title` | Maak een klas | Create a class |
| `teacher.dashboard.setup.step1.description` | Je krijgt meteen een klascode van vier cijfers. | You get a four-digit class code straight away. |
| `teacher.dashboard.setup.step2.title` | Kies een opdracht | Choose an assignment |
| `teacher.dashboard.setup.step2.description` | Activeer een praatplaat, storyboard of template voor je klas. | Activate a sound map, storyboard or template for your class. |
| `teacher.dashboard.setup.step3.title` | Deel de klascode | Share the class code |
| `teacher.dashboard.setup.step3.description` | Leerlingen typen de code in en je ziet hun composities hier. | Students type in the code and you see their compositions here. |
| `teacher.dashboard.setupMaterials.title` | Zo bouw je eigen materiaal | How to build your own materials |
| `teacher.dashboard.setupMaterials.step1.title` | Maak een opdrachtkaart | Create an assignment card |
| `teacher.dashboard.setupMaterials.step1.description` | Een korte uitlegkaart (titel + punten) die leerlingen zien vóór ze beginnen — herbruikbaar bij elke opdracht. | A short instruction card (title + bullet points) pupils see before they start — reusable for any assignment. |
| `teacher.dashboard.setupMaterials.step2.title` | Bouw een template | Build a template |
| `teacher.dashboard.setupMaterials.step2.description` | Componeer zelf in de studio en kies op het podium "Opslaan als opdracht" — leerlingen bouwen erop voort. | Compose in the studio yourself and choose "Save as assignment" on the stage — pupils build on it. |
| `teacher.dashboard.setupMaterials.step3.title` | Maak er een leskaart van | Turn it into a lesson card |
| `teacher.dashboard.setupMaterials.step3.description` | Bundel je materiaal met een lesdoel en fases tot een leskaart; je vindt hem terug bij Lesideeën. | Bundle your materials with a learning goal and phases into a lesson card; you'll find it under Lesson ideas. |
| `teacher.dashboard.setupLessons.title` | Zo werk je met lesideeën | How to work with lesson ideas |
| `teacher.dashboard.setupLessons.step1.title` | Kies een les | Choose a lesson |
| `teacher.dashboard.setupLessons.step1.description` | Standaard of zelfgemaakt — filter op thema en groep om snel de juiste les te vinden. | Built-in or your own — filter by theme and age group to find the right lesson quickly. |
| `teacher.dashboard.setupLessons.step2.title` | Zet klaar voor een klas | Set up for a class |
| `teacher.dashboard.setupLessons.step2.description` | Kies een klas, controleer wat leerlingen zien en zet de code op het bord. | Choose a class, check what students will see and put the code on the board. |
| `teacher.dashboard.setupLessons.step3.title` | Presenteer en geef feedback | Present and give feedback |
| `teacher.dashboard.setupLessons.step3.description` | Volg de inzendingen in de klas, presenteer op het digibord en geef feedback. | Follow submissions in the classroom, present on the whiteboard and give feedback. |
| `teacher.dashboard.adminLink` | Beheer | Admin |
| `teacher.classCodeMeaning` | Leerlingen typen deze code in om mee te doen. | Students type this code to join. |
| `teacher.classDetail.back` | Terug naar overzicht | Back to overview |
| `teacher.classDetail.dashboardCrumb` | Dashboard | Dashboard |
| `teacher.classDetail.compositionCount_one` | {{count}} compositie | {{count}} composition |
| `teacher.classDetail.compositionCount_other` | {{count}} composities | {{count}} compositions |
| `teacher.classDetail.refreshTitle` | Ververs composities | Refresh compositions |
| `teacher.classDetail.classCodeLabel` | Klascode | Class code |
| `teacher.classDetail.loading` | Composities laden... | Loading compositions... |
| `teacher.classDetail.emptyTitle` | Nog geen composities | No compositions yet |
| `teacher.classDetail.emptyDescription` | Deel de klascode {{code}} met je leerlingen. Zodra leerlingen hun compositie delen, verschijnen ze hier. | Share the class code {{code}} with your students. Once students share their composition, they will appear here. |
| `teacher.classDetail.deleteTitle` | Compositie verwijderen | Delete Composition |
| `teacher.classDetail.deleteConfirm` | Weet je zeker dat je deze compositie wilt verwijderen? | Are you sure you want to delete this composition? |
| `teacher.classDetail.deleteError` | Kon niet verwijderen | Could not delete |
| `teacher.classDetail.instruction` | Leerlingen voeren de klascode {{code}} in op het startscherm ('Ik heb een code') en leveren in vanaf het podium met 'Lever in'. | Students enter the class code {{code}} on the start screen ('I have a code') and hand in from the stage with 'Hand in'. |
| `teacher.classDetail.submissionsTitle` | Inzendingen van leerlingen | Student submissions |
| `teacher.classDetail.submissionsDescription` | Composities die leerlingen hebben ingeleverd via de klascode. | Compositions submitted by students using the class code. |
| `teacher.classDetail.tabSubmitted` | Ingeleverd ({{count}}) | Submitted ({{count}}) |
| `teacher.classDetail.tabWip` | In bewerking ({{count}}) | In progress ({{count}}) |
| `teacher.classDetail.wipDescription` | Deze leerlingen zijn bezig met een compositie en hebben jouw klascode ingevuld bij het online bewaren. Ze zijn nog niet officieel ingeleverd. | These students are working on a composition and entered your class code when saving online. They haven't officially submitted yet. |
| `teacher.classDetail.newCount` | {{count}} nieuw | {{count}} new |
| `teacher.classDetail.retentionWarning_one` | Let op: {{count}} inzending van deze klas wordt vanaf {{date}} automatisch verwijderd (1 jaar na de laatste wijziging). Exporteer of deel het werk dat je wilt bewaren. | Note: {{count}} submission from this class will be deleted automatically from {{date}} (one year after the last change). Export or share any work you want to keep. |
| `teacher.classDetail.retentionWarning_other` | Let op: {{count}} inzendingen van deze klas worden vanaf {{date}} automatisch verwijderd (1 jaar na de laatste wijziging). Exporteer of deel het werk dat je wilt bewaren. | Note: {{count}} submissions from this class will be deleted automatically from {{date}} (one year after the last change). Export or share any work you want to keep. |
| `teacher.presentation.title` | Presentatiemodus | Presentation mode |
| `teacher.presentation.openButton` | Presenteren | Present |
| `teacher.presentation.chooseTitle` | Wat wil je presenteren? | What do you want to present? |
| `teacher.presentation.chooseDescription` | Presenteer alleen de inzendingen van de actieve opdracht, of alle composities van de klas. | Present only the submissions for the active assignment, or all compositions from the class. |
| `teacher.presentation.chooseActive` | Actieve opdracht ({{count}}) | Active assignment ({{count}}) |
| `teacher.presentation.chooseActiveEmpty` | Nog geen inzendingen bij deze opdracht | No submissions for this assignment yet |
| `teacher.presentation.chooseAll` | Alle composities ({{count}}) | All compositions ({{count}}) |
| `teacher.presentation.chooseAllHint` | Inclusief eerdere opdrachten en vrij werk | Including earlier assignments and free work |
| `teacher.presentation.refresh` | Ververs inzendingen (gaat ook automatisch elke 20 seconden) | Refresh submissions (also happens automatically every 20 seconds) |
| `teacher.presentation.nowPlaying` | Nu te horen | Now playing |
| `teacher.presentation.autoAdvance` | Doorspelen | Play through |
| `teacher.presentation.autoAdvanceHint` | Speel na afloop automatisch de volgende compositie | Automatically play the next composition when one ends |
| `teacher.presentation.feedbackRow` | Feedback geven | Give feedback |
| `teacher.presentation.stickerSaved` | Bewaard bij {{name}} | Saved for {{name}} |
| `teacher.presentation.stickerRemoved` | Sticker weg bij {{name}} | Sticker removed for {{name}} |
| `teacher.presentation.togglePlaylist` | Afspeellijst tonen/verbergen | Show/hide playlist |
| `teacher.presentation.montageLine` | Montagelijn tonen/verbergen | Show/hide timeline strip |
| `teacher.presentation.fullscreen` | Volledig scherm | Full screen |
| `teacher.presentation.exitFullscreen` | Volledig scherm sluiten | Exit full screen |
| `teacher.presentation.feedbackStatus` | Feedback-status | Feedback status |
| `teacher.presentation.feedbackStatusHint` | Toon per inzending of je al feedback hebt gegeven | Show per submission whether you have given feedback |
| `teacher.presentation.openPlaylist` | Afspeellijst openen | Open playlist |
| `teacher.presentation.submissions` | Inzendingen ({{count}}) | Submissions ({{count}}) |
| `teacher.presentation.starsHint` | {{count}} sterren van klasgenoten | {{count}} stars from classmates |
| `teacher.presentation.status.new` | Nieuw | New |
| `teacher.presentation.status.seen` | Beluisterd | Listened |
| `teacher.presentation.status.reviewed` | Beoordeeld | Reviewed |
| `teacher.presentation.openMontage` | Open montage | Open timeline |
| `teacher.presentation.closeMontage` | Sluit montage | Close timeline |
| `teacher.presentation.revealSpot` | Toon plek | Show spot |
| `teacher.presentation.hideSpot` | Verberg plek | Hide spot |
| `teacher.presentation.revealAll` | Alle plekken | All spots |
| `teacher.peerOverview.title` | Wat klasgenoten ervan vonden | What classmates thought |
| `teacher.peerOverview.openButton` | Feedback-overzicht | Feedback overview |
| `teacher.peerOverview.empty` | Nog geen beoordelingen van klasgenoten. Zet "Peer feedback" aan bij de actieve opdracht. | No peer reviews yet. Enable "Peer feedback" on the active assignment. |
| `teacher.peerOverview.loadError` | Kon de peer-feedback niet laden. Controleer je verbinding en probeer het opnieuw. | Could not load peer feedback. Check your connection and try again. |
| `teacher.peerOverview.top3Title` | Top 3 — door de klas gekozen | Top 3 — chosen by the class |
| `teacher.peerOverview.presentTop3` | Presenteer top 3 | Present top 3 |
| `teacher.peerOverview.starsTotal` | {{stars}} sterren · {{raters}} beoordelaars | {{stars}} stars · {{raters}} reviewers |
| `teacher.peerOverview.tabReceived` | Ontvangen | Received |
| `teacher.peerOverview.tabGiven` | Gegeven | Given |
| `teacher.peerOverview.gaveCount` | {{count}} gegeven | {{count}} given |
| `teacher.peerOverview.unknownGiver` | Onbekend | Unknown |
| `teacher.peerReview.title` | Klasgenoten laten luisteren | Let classmates listen |
| `teacher.peerReview.hint` | Klasgenoten geven feedback aan elkaar. Wie heeft ingeleverd, luistert naar 3 anonieme composities van klasgenoten en geeft sterren. | Classmates give each other feedback. Students who handed in listen to 3 anonymous classmate compositions and give stars. |
| `teacher.peerReview.cardLabel` | Feedbackkaart | Feedback card |
| `teacher.peerReview.ownCard` | eigen kaart | own card |
| `teacher.peerReview.newCard` | Nieuwe kaart | New card |
| `teacher.peerReview.deleteCard` | Kaart verwijderen | Delete card |
| `teacher.peerReview.cardTitlePlaceholder` | Titel van de kaart (bv. Ritme & vorm) | Card title (e.g. Rhythm & form) |
| `teacher.peerReview.chipsPlaceholder` | Eén compliment per regel (2-8), bv.:<br>Lekker ritme!<br>Mooie opbouw! | One compliment per line (2-8), e.g.:<br>Great rhythm!<br>Nice build-up! |
| `teacher.peerReview.saveCard` | Kaart opslaan en gebruiken | Save and use card |
| `teacher.peerReview.cardValidation` | Geef de kaart een titel en 2 tot 8 complimenten (één per regel). | Give the card a title and 2 to 8 compliments (one per line). |
| `teacher.peerReview.loadCardsError` | Kon feedbackkaarten niet laden. | Could not load feedback cards. |
| `teacher.peerReview.saveCardError` | Kon de feedbackkaart niet opslaan. | Could not save the feedback card. |
| `teacher.peerReview.deleteCardError` | Kon de feedbackkaart niet verwijderen. | Could not delete the feedback card. |
| `teacher.peerReview.settingError` | Kon de instelling niet opslaan. Probeer het opnieuw. | Could not save the setting. Please try again. |
| `teacher.peerReview.timerLabel` | Tijdslot | Time window |
| `teacher.peerReview.timerNone` | Geen tijdslot | No time limit |
| `teacher.peerReview.timerMinutes` | Sluit na {{minutes}} min | Close after {{minutes}} min |
| `teacher.peerReview.closesIn` | sluit over {{minutes}} min | closes in {{minutes}} min |
| `teacher.peerReview.windowClosed` | Ronde gesloten. | Round closed. |
| `teacher.peerReview.reopen` | Opnieuw openen | Reopen |
| `teacher.peerReview.deleteCardConfirmTitle` | Feedbackkaart “{{title}}” verwijderen? | Delete feedback card “{{title}}”? |
| `teacher.peerReview.deleteCardConfirmText` | Bij deze opdracht schakelt de app over op de standaardkaart. Gebruikt een andere klas deze kaart, dan stopt daar ‘Klasgenoten laten luisteren’ tot je een andere kaart kiest. | For this assignment the app switches to the standard card. If another class uses this card, ‘Let classmates listen’ stops there until you choose another card. |
| `teacher.feedback.stickerLabel` | Kies een sticker | Choose a sticker |
| `teacher.feedback.levelLabel` | Niveau (1-3 sterren) | Level (1-3 stars) |
| `teacher.feedback.levelTitle` | {{level}} van 3 sterren: {{word}} | {{level}} of 3 stars: {{word}} |
| `teacher.feedback.textPlaceholder` | Schrijf een persoonlijk berichtje (niet verplicht)... | Write a personal message (optional)... |
| `teacher.feedback.send` | Feedback versturen | Send feedback |
| `teacher.feedback.saved` | Verstuurd | Sent |
| `teacher.feedback.saveError` | Kon feedback niet opslaan. Probeer het opnieuw. | Could not save feedback. Please try again. |
| `teacher.feedback.stickers.star` | Knap gedaan! | Well done! |
| `teacher.feedback.stickers.rhythm` | Lekker ritme! | Great rhythm! |
| `teacher.feedback.stickers.build` | Mooie opbouw! | Nice build-up! |
| `teacher.feedback.stickers.teamwork` | Goed samengewerkt! | Great teamwork! |
| `teacher.feedback.stickers.surprise` | Verrassend geluid! | Surprising sound! |
| `teacher.feedback.stickers.target` | Past bij de opdracht! | Fits the assignment! |
| `teacher.createClassModal.title` | Nieuwe klas | New class |
| `teacher.createClassModal.nameLabel` | Klasnaam | Class name |
| `teacher.createClassModal.namePlaceholder` | Bijv. Groep 5B of Muziekles 2025 | e.g. Class 5B or Music 2025 |
| `teacher.createClassModal.nameRequired` | Voer een klasnaam in | Please enter a class name |
| `teacher.createClassModal.nameMinLength` | Klasnaam moet minimaal 2 tekens zijn | Class name must be at least 2 characters |
| `teacher.createClassModal.codeInfo` | Je krijgt meteen een code van 4 cijfers. Daarna kies je stap voor stap een opdracht. | You immediately get a 4-digit code. Then you choose an assignment step by step. |
| `teacher.createClassModal.cancel` | Annuleren | Cancel |
| `teacher.createClassModal.submit` | Maak klas en kies een opdracht | Create class and choose an assignment |
| `teacher.createClassModal.submitLoading` | Aanmaken... | Creating... |
| `teacher.submissionPlayer.by` | Door: | By: |
| `teacher.submissionPlayer.loading` | Samples laden... | Loading samples... |
| `teacher.submissionPlayer.noSamplesError` | Geen samples gevonden in deze compositie | No samples found in this composition |
| `teacher.submissionPlayer.loadWarning` | Sommige samples konden niet worden geladen: | Some samples could not be loaded: |
| `teacher.submissionPlayer.audioLoadError` | Kon audio niet laden | Could not load audio |
| `teacher.submissionPlayer.errorHint` | Probeer de pagina te verversen. | Try refreshing the page. |
| `teacher.submissionPlayer.withStoryboard` | Met storyboard | With storyboard |
| `teacher.classCard.createdOn` | Aangemaakt op {{date}} | Created on {{date}} |
| `teacher.classCard.view` | Bekijken | View |
| `teacher.classCard.showOnScreen` | Toon op scherm | Show on screen |
| `teacher.classCard.compositionLabel_one` | compositie | composition |
| `teacher.classCard.compositionLabel_other` | composities | compositions |
| `teacher.classCard.compositionCount_one` | {{count}} compositie | {{count}} composition |
| `teacher.classCard.compositionCount_other` | {{count}} composities | {{count}} compositions |
| `teacher.classCodeOverlay.label` | Klascode | Class Code |
| `teacher.classCodeOverlay.escapeHint` | Druk op ESC om te sluiten | Press ESC to close |
| `teacher.submissionCard.play` | Afspelen | Play |
| `teacher.submissionCard.by` | Door: | By: |
| `teacher.submissionCard.delete` | Verwijderen | Delete |
| `teacher.submissionCard.withStoryboard` | Storyboard | Storyboard |
| `teacher.submissionCard.wip` | In bewerking | In progress |
| `teacher.submissionCard.lastEdited` | Laatst bewerkt: | Last edited: |
| `teacher.submissionCard.fromTemplate` | Template | Template |
| `teacher.submissionCard.fromPraatplaat` | Praatplaat | Sound map |
| `teacher.submissionCard.new` | Nieuw | New |
| `teacher.submissionCard.seen` | Beluisterd | Listened |
| `teacher.submissionCard.reviewed` | Beoordeeld | Reviewed |
| `teacher.submissionCard.withImage` | Afbeelding | Image |
| `teacher.praatplaat.sectionTitle` | Praatplaten | Sound maps |
| `teacher.praatplaat.create` | Nieuwe praatplaat | New sound map |
| `teacher.praatplaat.createError` | Kon praatplaat niet aanmaken | Could not create sound map |
| `teacher.praatplaat.active` | Actief | Active |
| `teacher.praatplaat.inactive` | Inactief | Inactive |
| `teacher.praatplaat.activate` | Activeer | Activate |
| `teacher.praatplaat.deactivate` | Deactiveer | Deactivate |
| `teacher.praatplaat.activatedMessage` | Praatplaat is actief! Leerlingen voeren deze klascode in: | Sound map is active! Students enter this class code: |
| `teacher.praatplaat.activateError` | Kon praatplaat niet activeren | Could not activate sound map |
| `teacher.praatplaat.deactivateError` | Kon praatplaat niet deactiveren | Could not deactivate sound map |
| `teacher.praatplaat.deleteTitle` | Praatplaat verwijderen | Delete sound map |
| `teacher.praatplaat.deleteConfirm` | Weet je zeker dat je deze praatplaat wilt verwijderen?<br><br>Alle ingestuurde composities worden ook verwijderd! | Are you sure you want to delete this sound map?<br><br>All submitted compositions will also be deleted! |
| `teacher.praatplaat.deleteError` | Kon praatplaat niet verwijderen | Could not delete sound map |
| `teacher.praatplaat.view` | Bekijken | View |
| `teacher.praatplaat.openPraatplaat` | Open praatplaat | Open sound map |
| `teacher.praatplaat.submissionCount_one` | {{count}} compositie | {{count}} composition |
| `teacher.praatplaat.submissionCount_other` | {{count}} composities | {{count}} compositions |
| `teacher.praatplaat.fetchError` | Kon praatplaten niet laden | Could not load sound maps |
| `teacher.praatplaat.fetchSubmissionsError` | Kon composities niet laden | Could not load compositions |
| `teacher.praatplaat.playbackError` | Kan deze compositie niet afspelen | Cannot play this composition |
| `teacher.praatplaat.emptyTitle` | Nog geen praatplaten | No sound maps yet |
| `teacher.praatplaat.emptyDescription` | Maak een praatplaat aan zodat leerlingen hun compositie op een locatie kunnen plaatsen. | Create a sound map so students can place their composition on a location. |
| `teacher.praatplaat.share` | Deel link | Share link |
| `teacher.praatplaat.shareTitle` | Deel praatplaat | Share sound map |
| `teacher.praatplaat.shareDescription` | Deel deze link zodat leerlingen direct naar de praatplaat "{{name}}" worden geleid. | Share this link so students go directly to the sound map "{{name}}". |
| `teacher.praatplaat.copyLink` | Kopieer link | Copy link |
| `teacher.praatplaat.shareClassCode` | Klascode: {{code}} | Class code: {{code}} |
| `teacher.praatplaat.showQr` | Toon QR-code | Show QR code |
| `teacher.praatplaat.hideQr` | Verberg QR-code | Hide QR code |
| `teacher.praatplaat.qrAlt` | QR-code voor praatplaat {{name}} | QR code for sound map {{name}} |
| `teacher.praatplaat.qrHint` | Projecteer deze QR-code op het digibord zodat leerlingen direct kunnen scannen. | Project this QR code on the digital board so students can scan directly. |
| `teacher.praatplaat.shareError` | Kon de deellink niet aanmaken | Could not create the share link |
| `teacher.praatplaat.shareListenTitle` | Luisterpagina | Listening page |
| `teacher.praatplaat.shareListenDescription` | Maak een publieke luisterpagina aan die iedereen (ook ouders) kan openen om de praatplaat te bekijken en composities te beluisteren. | Create a public listening page that anyone (including parents) can open to view the sound map and listen to compositions. |
| `teacher.praatplaat.generateShareLink` | Maak luisterpagina aan | Create listening page |
| `teacher.praatplaat.shareListenExpiry` | De link is 30 dagen geldig. Bij opnieuw aanmaken wordt de link verlengd. | The link is valid for 30 days. Recreating extends the expiry. |
| `teacher.praatplaat.viewer.emptyTitle` | Nog geen composities | No compositions yet |
| `teacher.praatplaat.viewer.emptyDescription` | Zodra leerlingen hun compositie opslaan, verschijnen ze hier op de praatplaat. | Once students save their composition, they will appear here on the sound map. |
| `teacher.shareWithTeacher.title` | Deel met docent | Share with teacher |
| `teacher.shareWithTeacher.step1Title` | Klascode | Class code |
| `teacher.shareWithTeacher.step1Description` | Voer de code in die je van je docent hebt gekregen | Enter the code you received from your teacher |
| `teacher.shareWithTeacher.codePlaceholder` | 4-cijferige code | 4-digit code |
| `teacher.shareWithTeacher.step2Title` | Gevonden! | Found! |
| `teacher.shareWithTeacher.className` | Klas: | Class: |
| `teacher.shareWithTeacher.teacherName` | Docent: | Teacher: |
| `teacher.shareWithTeacher.yourName` | Jouw naam (optioneel) | Your name (optional) |
| `teacher.shareWithTeacher.namePlaceholder` | Of we verzinnen een grappige naam | Or we'll make up a fun name |
| `teacher.shareWithTeacher.step3Title` | Verstuurd! | Sent! |
| `teacher.shareWithTeacher.step3Description` | Je docent kan je compositie nu bekijken. | Your teacher can now view your composition. |
| `teacher.shareWithTeacher.next` | Volgende | Next |
| `teacher.shareWithTeacher.send` | Versturen | Send |
| `teacher.shareWithTeacher.sending` | Versturen... | Sending... |
| `teacher.shareWithTeacher.done` | Klaar | Done |
| `teacher.shareWithTeacher.invalidCode` | Voer een 4-cijferige code in | Please enter a 4-digit code |
| `teacher.shareWithTeacher.classNotFound` | Klas niet gevonden. Controleer de code. | Class not found. Check the code. |
| `teacher.shareWithTeacher.checkingCode` | Code controleren... | Checking code... |
| `teacher.shareWithTeacher.sendError` | Versturen mislukt. Probeer opnieuw. | Failed to send. Please try again. |
| `teacher.shareWithTeacher.nameHint` | Alleen je voornaam, of laat leeg voor een schuilnaam. | First name only, or leave it empty for an alias. |
| `teacher.stats.title` | Statistieken | Statistics |
| `teacher.stats.subtitle` | Anoniem gebruik van SoundScout — alleen tellingen per dag, zonder persoonsgegevens. | Anonymous SoundScout usage — daily counts only, no personal data. |
| `teacher.stats.chartTitle` | Sessies per dag (laatste 30 dagen) | Sessions per day (last 30 days) |
| `teacher.stats.today` | vandaag | today |
| `teacher.stats.colEvent` | Gebeurtenis | Event |
| `teacher.stats.colToday` | Vandaag | Today |
| `teacher.stats.col7` | 7 dagen | 7 days |
| `teacher.stats.col30` | 30 dagen | 30 days |
| `teacher.stats.empty` | Nog geen tellingen. Zodra de app gebruikt wordt, verschijnen ze hier. | No counts yet. They will appear here once the app is used. |
| `teacher.stats.loadError` | Statistieken laden mislukt. Probeer het later opnieuw. | Failed to load statistics. Please try again later. |
| `teacher.stats.privacyNote` | Er wordt niets over gebruikers opgeslagen: geen id’s, geen IP-adressen, geen cookies. Alleen een teller per gebeurtenis per dag. | Nothing about users is stored: no IDs, no IP addresses, no cookies. Just one counter per event per day. |
| `teacher.stats.events.app_start` | Sessies (app gestart) | Sessions (app started) |
| `teacher.stats.events.composition_started` | Composities gestart | Compositions started |
| `teacher.stats.events.stage_reached` | Podium bereikt | Stage reached |
| `teacher.stats.events.composition_saved` | Composities opgeslagen | Compositions saved |
| `teacher.stats.events.composition_submitted` | Ingeleverd bij docent | Submitted to teacher |
| `teacher.stats.events.save_code_created` | Bewaarcodes gemaakt | Save codes created |
| `teacher.stats.events.class_code_entered` | Klascodes ingevoerd | Class codes entered |
| `teacher.stats.events.share_link_created` | Deellinks gemaakt | Share links created |
| `teacher.stats.events.mp3_export` | MP3-exports | MP3 exports |
| `teacher.stats.events.video_export` | Video-exports | Video exports |
| `teacher.stats.events.teacher_dashboard_opened` | Docentendashboard geopend | Teacher dashboard opened |
| `teacher.stats.events.client_error` | Sessies met een fout | Sessions with an error |
| `teacher.stats.events.first_sound_20s` | Eerste geluid binnen 20 seconden | First sound within 20 seconds |
| `teacher.stats.events.first_sound_60s` | Eerste geluid binnen 1 minuut | First sound within 1 minute |
| `teacher.stats.events.first_sound_slow` | Eerste geluid na meer dan 1 minuut | First sound after more than 1 minute |
| `teacher.share.button` | Delen | Share |
| `teacher.share.chooseTitle` | Wat wil je delen? | What do you want to share? |
| `teacher.share.chooseDescription` | Van een praatplaat kun je twee dingen delen: het bord om op te klikken, of de composities als afspeellijst. | A sound map can be shared two ways: the board to click on, or the compositions as a playlist. |
| `teacher.share.chooseBoard` | Het bord | The board |
| `teacher.share.chooseBoardHint` | De plaat met klikbare plekken — luisteraars klikken zelf rond | The image with clickable spots — listeners explore it themselves |
| `teacher.share.chooseAlbum` | De composities | The compositions |
| `teacher.share.chooseAlbumHint` | Alle ingeleverde composities als afspeellijst achter elkaar | All submitted compositions as one playlist |
| `teacher.wizard.title` | Opdracht klaarzetten | Set up an assignment |
| `teacher.wizard.steps.choose` | Kies | Choose |
| `teacher.wizard.steps.check` | Controleer & pas aan | Check & adjust |
| `teacher.wizard.steps.board` | Code op het bord | Code on the board |
| `teacher.wizard.replaceWarning` | {{className}} werkt nu aan {{name}}. Kies je iets nieuws, dan vervang je die. De inzendingen blijven bewaard. | {{className}} is now working on {{name}}. Choosing something new replaces it. Submissions are kept. |
| `teacher.wizard.replaceWarningShort` | Hiermee vervang je {{name}}. Inzendingen blijven bewaard onder Terugkijken. | This replaces {{name}}. Submissions are kept under Look back. |
| `teacher.wizard.tabs.own` | Zelf samenstellen | Build it yourself |
| `teacher.wizard.tabs.ownSub` | kies een vorm en een bron | choose a format and a source |
| `teacher.wizard.tabs.lesson` | Kant-en-klare les | Ready-made lesson |
| `teacher.wizard.tabs.lessonSub` | met lesdoel en fases | with learning goal and phases |
| `teacher.wizard.whatDo` | Wat gaan je leerlingen doen? | What will your students do? |
| `teacher.wizard.pick.praatplaat` | Kies een plaat | Choose a picture |
| `teacher.wizard.pick.storyboard` | Kies een storyboard | Choose a storyboard |
| `teacher.wizard.pick.template` | Kies een template | Choose a template |
| `teacher.wizard.pick.free` | Kies een thema | Choose a theme |
| `teacher.wizard.noTemplates` | Je hebt nog geen templates. Maak een compositie in de studio en sla die op het podium op als template. | You don't have any templates yet. Make a composition in the studio and save it as a template on the stage. |
| `teacher.wizard.noLessons` | Nog geen kant-en-klare lessen. | No ready-made lessons yet. |
| `teacher.wizard.storyboardScenes_one` | {{count}} scène | {{count}} scene |
| `teacher.wizard.storyboardScenes_other` | {{count}} scènes | {{count}} scenes |
| `teacher.wizard.types.praatplaat.plain` | Samen één plaat verklanken | Score one picture together |
| `teacher.wizard.types.praatplaat.desc` | Iedereen kiest een plek op dezelfde plaat. | Everyone picks a spot on the same picture. |
| `teacher.wizard.types.storyboard.plain` | Een verhaal op muziek zetten | Set a story to music |
| `teacher.wizard.types.storyboard.desc` | Meerdere scènes; muziek per scène. | Several scenes; music for each scene. |
| `teacher.wizard.types.template.plain` | Een begin afmaken | Finish a beginning |
| `teacher.wizard.types.template.desc` | Jij zet de start klaar, zij maken het af. | You prepare the start, they finish it. |
| `teacher.wizard.types.free.plain` | Vrij componeren | Free composing |
| `teacher.wizard.types.free.desc` | Een eigen stuk met geluiden uit één thema. | Their own piece with sounds from one theme. |
| `teacher.wizard.previewTitle` | Zo ziet de leerling het | What the student sees |
| `teacher.wizard.previewEmpty` | Kies een opdracht om te zien wat de leerling krijgt. | Choose an assignment to see what the student gets. |
| `teacher.wizard.previewStart` | Starten | Start |
| `teacher.wizard.mobilePreview` | Leerlingen zien: {{name}} met {{count}} stapjes uitleg. | Students see: {{name}} with {{count}} short steps. |
| `teacher.wizard.next` | Volgende | Next |
| `teacher.wizard.back` | Terug | Back |
| `teacher.wizard.activate` | Zet klaar | Set it up |
| `teacher.wizard.activating` | Bezig met klaarzetten… | Setting up… |
| `teacher.wizard.autoStarting` | De les wordt klaargezet… | Setting up the lesson… |
| `teacher.wizard.chosenFor` | Voor {{className}} | For {{className}} |
| `teacher.wizard.change` | Wijzig | Change |
| `teacher.wizard.settingsTitle` | Instellingen | Settings |
| `teacher.wizard.settingsHint` | Staan al goed. Je kunt dit later nog wijzigen, ook als de les al loopt. | These are fine as they are. You can change them later, even during the lesson. |
| `teacher.wizard.settings.card` | Uitleg voor leerlingen | Instructions for students |
| `teacher.wizard.settings.cardDefault` | Standaarduitleg | Standard instructions |
| `teacher.wizard.settings.cardFromLesson` | Uitleg van de les | Instructions from the lesson |
| `teacher.wizard.settings.theme` | Geluiden uit thema | Sounds from theme |
| `teacher.wizard.settings.duration` | Duur | Duration |
| `teacher.wizard.settings.durationHint` | zien leerlingen | students see this |
| `teacher.wizard.settings.durationPlaceholder` | bijv. 2 lessen | e.g. 2 lessons |
| `teacher.wizard.settings.peer` | Klasgenoten laten luisteren | Let classmates listen |
| `teacher.wizard.settings.peerHint` | Klasgenoten geven feedback aan elkaar. | Classmates give each other feedback. |
| `teacher.wizard.settings.peerOn` | Aan · na het inleveren luistert elke leerling naar 3 klasgenoten en geeft sterren | On · after handing in, each student listens to 3 classmates and gives stars |
| `teacher.wizard.settings.peerOff` | Uit · kun je later aanzetten | Off · you can switch it on later |
| `teacher.wizard.seasonNotice` | Dit thema is nu buiten seizoen en staat niet in de kiezers van leerlingen. Klaarzetten kan gewoon. | This theme is out of season and hidden from the student pickers. You can still set it up. |
| `teacher.wizard.activateError` | Kon de opdracht niet klaarzetten. Probeer het opnieuw. | Could not set up the assignment. Please try again. |
| `teacher.wizard.settingsPartial` | De opdracht staat klaar, maar niet alle instellingen zijn opgeslagen. Controleer ze in de klas onder Meer opties. | The assignment is ready, but not all settings were saved. Check them in the class under More options. |
| `teacher.codeBoard.ready` | {{className}} · {{name}} staat klaar | {{className}} · {{name}} is ready |
| `teacher.codeBoard.goTo` | Ga naar | Go to |
| `teacher.codeBoard.andType` | en typ: | and type: |
| `teacher.codeBoard.active_one` | {{count}} leerling is bezig of klaar | {{count}} student is working or done |
| `teacher.codeBoard.active_other` | {{count}} leerlingen zijn bezig of klaar | {{count}} students are working or done |
| `teacher.codeBoard.activeNone` | Namen verschijnen hier zodra leerlingen hun werk voor het eerst opslaan. | Names appear here as soon as students save their work for the first time. |
| `teacher.codeBoard.fullscreen` | Volledig scherm | Full screen |
| `teacher.codeBoard.exitFullscreen` | Volledig scherm sluiten | Exit full screen |
| `teacher.codeBoard.settings` | Instellingen | Settings |
| `teacher.codeBoard.toClass` | Naar de klas | To the class |
| `teacher.codeBoard.settingsLive` | Wijzigingen gelden meteen, ook voor leerlingen die al bezig zijn. | Changes apply immediately, also for students who are already working. |
| `teacher.codeBoard.done` | Klaar | Done |
| `teacher.liveSettings.saved` | Opgeslagen | Saved |
| `teacher.liveSettings.error` | Kon de instelling niet opslaan. Probeer het opnieuw. | Could not save the setting. Please try again. |
| `teacher.classPage.tabs.prepare` | 1 · Klaarzetten | 1 · Set up |
| `teacher.classPage.tabs.prepareSub` | opdracht kiezen | choose an assignment |
| `teacher.classPage.tabs.live` | 2 · Tijdens de les | 2 · During the lesson |
| `teacher.classPage.tabs.liveSub` | wie is klaar? | who is done? |
| `teacher.classPage.tabs.review` | 3 · Terugkijken | 3 · Look back |
| `teacher.classPage.tabs.reviewSub` | eerder werk · delen | earlier work · share |
| `teacher.classPage.activeSince` | Nu actief · sinds {{date}} | Active · since {{date}} |
| `teacher.classPage.noActiveTitle` | Er staat nog niets klaar voor {{className}} | Nothing is set up for {{className}} yet |
| `teacher.classPage.noActiveText` | Leerlingen die code {{code}} intypen, kunnen nu alleen vrij componeren. Kies een opdracht, dan staat die voor ze klaar. | Students who type code {{code}} can only compose freely right now. Choose an assignment and it will be ready for them. |
| `teacher.classPage.chooseAssignment` | Kies een opdracht | Choose an assignment |
| `teacher.classPage.present` | Presenteren | Present |
| `teacher.classPage.feedback` | Feedback geven | Give feedback |
| `teacher.classPage.newBadge` | {{count}} nieuw | {{count}} new |
| `teacher.classPage.codeOnBoard` | Op het bord | On the board |
| `teacher.classPage.backToOverview` | Overzicht | Overview |
| `teacher.classPage.crumb` | Mijn klassen | My classes |
| `teacher.classPage.prepare.ready` | {{name}} staat klaar. | {{name}} is ready. |
| `teacher.classPage.prepare.change` | Andere opdracht kiezen | Choose another assignment |
| `teacher.classPage.prepare.studentView` | Zoals leerlingen het zien | What students see |
| `teacher.classPage.prepare.moreOptions` | Meer opties | More options |
| `teacher.classPage.prepare.stopHint` | leerlingen kunnen dan alleen vrij componeren | students can then only compose freely |
| `teacher.classPage.prepare.classLabel` | Klas | Class |
| `teacher.classPage.prepare.deleteClass` | Klas verwijderen… | Delete class… |
| `teacher.classPage.prepare.deleteClassTitle` | {{className}} verwijderen? | Delete {{className}}? |
| `teacher.classPage.prepare.deleteClassBody` | De klas, de klascode en alle inzendingen worden verwijderd. Dit kun je niet ongedaan maken. | The class, its code and all submissions will be deleted. This cannot be undone. |
| `teacher.classPage.prepare.stopAssignment` | Opdracht stoppen… | Stop assignment… |
| `teacher.classPage.live.title` | Wie is klaar? | Who is done? |
| `teacher.classPage.live.autoRefresh` | ververst vanzelf | refreshes automatically |
| `teacher.classPage.live.endLesson.button` | Les afronden | End the lesson |
| `teacher.classPage.live.endLesson.title` | Les afronden? | End the lesson? |
| `teacher.classPage.live.endLesson.body` | {{done}} van {{total}} hebben ingeleverd. Afronden maakt het werkblad leeg op alle apparaten van deze klas. Ingeleverd en bewaard werk blijft staan. | {{done}} of {{total}} have handed in. Ending clears the workspace on every device in this class. Work that was handed in or saved stays. |
| `teacher.classPage.live.endLesson.bodyEmpty` | Afronden maakt het werkblad leeg op alle apparaten van deze klas. Ingeleverd en bewaard werk blijft staan. | Ending clears the workspace on every device in this class. Work that was handed in or saved stays. |
| `teacher.classPage.live.endLesson.confirm` | Les afronden | End the lesson |
| `teacher.classPage.live.endLesson.done` | De les is afgerond. Apparaten ruimen op zodra ze weer geopend worden. | The lesson has ended. Devices clear up as soon as they are opened again. |
| `teacher.classPage.live.endLesson.error` | De les afronden lukte niet. Probeer het opnieuw. | Ending the lesson did not work. Please try again. |
| `teacher.classPage.live.submitted` | ingeleverd | handed in |
| `teacher.classPage.live.wip` | nog bezig | still working |
| `teacher.classPage.live.emptySubmitted` | Nog niets ingeleverd. Zet de code op het bord: leerlingen typen {{code}} in. | Nothing handed in yet. Put the code on the board: students type {{code}}. |
| `teacher.classPage.live.emptyWip` | Niemand is nog bezig. | Nobody is working yet. |
| `teacher.classPage.live.sortNote` | Nieuwste bovenaan, op het moment van inleveren. Tik op een naam om te luisteren en feedback te geven. | Newest first, by the moment of handing in. Tap a name to listen and give feedback. |
| `teacher.classPage.live.activeOnlyNote` | Alleen werk bij {{name}}. Ouder werk vind je onder Terugkijken. | Only work for {{name}}. Older work is under Look back. |
| `teacher.classPage.live.lastSaved` | laatst opgeslagen {{time}} | last saved {{time}} |
| `teacher.classPage.status.new` | Nieuw | New |
| `teacher.classPage.status.seen` | Beluisterd | Listened |
| `teacher.classPage.status.reviewed` | Feedback gegeven | Feedback given |
| `teacher.classPage.status.wip` | Bezig | Working |
| `teacher.classPage.review.title` | (Eerdere) opdrachten | (Earlier) assignments |
| `teacher.classPage.review.activeBadge` | nu actief | active |
| `teacher.classPage.review.count_one` | {{count}} compositie | {{count}} composition |
| `teacher.classPage.review.count_other` | {{count}} composities | {{count}} compositions |
| `teacher.classPage.review.view` | Bekijk | View |
| `teacher.classPage.review.more` | Meer acties | More actions |
| `teacher.classPage.review.share` | Delen met ouders (link) | Share with parents (link) |
| `teacher.classPage.review.reuse` | Opnieuw gebruiken | Use again |
| `teacher.classPage.review.remove` | Uit de lijst halen | Remove from list |
| `teacher.classPage.review.empty` | Nog geen opdrachten. | No assignments yet. |
| `teacher.classPage.review.peerTitle` | Wat klasgenoten ervan vonden | What classmates thought |
| `teacher.classPage.review.peerAll` | Bekijk alles | View all |
| `teacher.classPage.review.peerEmpty` | Nog geen sterren van klasgenoten. Zet 'Klasgenoten laten luisteren' aan onder Klaarzetten → Meer opties. | No stars from classmates yet. Switch on 'Let classmates listen' under Set up → More options. |
| `teacher.classPage.review.presentAll` | Alle composities presenteren | Present all compositions |
| `teacher.classPage.time.justNow` | net | just now |
| `teacher.classPage.time.minutes` | {{count}} min | {{count}} min |
| `teacher.classPage.time.hours` | {{count}} uur | {{count}} h |
| `teacher.classPage.stopTitle` | Opdracht stoppen? | Stop this assignment? |
| `teacher.classPage.stopConfirm` | Leerlingen die code {{code}} intypen, kunnen daarna alleen vrij componeren. Het werk dat al is ingeleverd blijft bewaard. | Students who type code {{code}} can then only compose freely. Work that was already handed in is kept. |
| `teacher.classPage.stopAction` | Stoppen | Stop |
| `teacher.feedbackScreen.title` | Feedback geven | Give feedback |
| `teacher.feedbackScreen.back` | Terug naar de klas | Back to the class |
| `teacher.feedbackScreen.filters.todo` | Nog doen | To do |
| `teacher.feedbackScreen.filters.new` | Nieuw | New |
| `teacher.feedbackScreen.filters.all` | Alles | All |
| `teacher.feedbackScreen.assignmentAll` | Alle opdrachten | All assignments |
| `teacher.feedbackScreen.assignmentLabel` | Opdracht | Assignment |
| `teacher.feedbackScreen.by` | door {{name}} | by {{name}} |
| `teacher.feedbackScreen.submitted` | ingeleverd · {{time}} | handed in · {{time}} |
| `teacher.feedbackScreen.spot` | plek op de plaat | spot on the picture |
| `teacher.feedbackScreen.scene` | Scène {{n}} | Scene {{n}} |
| `teacher.feedbackScreen.listenHint` | Tik op afspelen of sleep over de tijdlijn (werkt ook met je vinger). | Tap play or drag across the timeline (works with your finger too). |
| `teacher.feedbackScreen.play` | Afspelen | Play |
| `teacher.feedbackScreen.pause` | Pauze | Pause |
| `teacher.feedbackScreen.loading` | Geluiden laden… | Loading sounds… |
| `teacher.feedbackScreen.step1` | 1. Kies een compliment | 1. Choose a compliment |
| `teacher.feedbackScreen.step2` | 2. Hoe ver is het? | 2. How far along is it? |
| `teacher.feedbackScreen.step3` | 3. Een tip | 3. A tip |
| `teacher.feedbackScreen.step3Hint` | (mag leeg blijven) | (optional) |
| `teacher.feedbackScreen.levelNone` | nog niet gekozen | not chosen yet |
| `teacher.feedbackScreen.tips.0` | Probeer eens een stil moment. | Try a moment of silence. |
| `teacher.feedbackScreen.tips.1` | Laat het geluid langer doorklinken. | Let the sound ring out longer. |
| `teacher.feedbackScreen.tips.2` | Begin rustig en bouw op. | Start quietly and build up. |
| `teacher.feedbackScreen.tips.3` | Herhaal je mooiste stukje. | Repeat your favourite part. |
| `teacher.feedbackScreen.tips.4` | Past het geluid bij jouw plek? | Does the sound fit your spot? |
| `teacher.feedbackScreen.saveNext` | Opslaan & volgende | Save & next |
| `teacher.feedbackScreen.saving` | Opslaan… | Saving… |
| `teacher.feedbackScreen.saved` | Opgeslagen | Saved |
| `teacher.feedbackScreen.needSomething` | Kies minstens een compliment of sterren. | Choose at least a compliment or stars. |
| `teacher.feedbackScreen.studentSees` | De leerling ziet dit met de bewaarcode op het Podium. | The student sees this with their save code on the Stage. |
| `teacher.feedbackScreen.emptyTitle` | Alles heeft feedback | Everything has feedback |
| `teacher.feedbackScreen.emptyHint` | Nieuwe inzendingen verschijnen hier vanzelf. | New submissions appear here automatically. |
| `teacher.feedbackScreen.pick` | Kies links een inzending. | Choose a submission on the left. |
| `teacher.feedbackScreen.delete` | Inzending verwijderen | Delete submission |
| `teacher.feedbackScreen.noSamples` | Deze compositie heeft geen geluiden om af te spelen. | This composition has no sounds to play. |
| `teacher.feedbackScreen.doneBack` | Klaar? Terug naar de klas | Done? Back to the class |
| `teacher.feedbackScreen.peer.title` | Wat klasgenoten zeiden | What classmates said |
| `teacher.feedbackScreen.peer.count_one` | {{count}} klasgenoot | {{count}} classmate |
| `teacher.feedbackScreen.peer.count_other` | {{count}} klasgenoten | {{count}} classmates |
| `teacher.feedbackScreen.peer.avg` | gemiddeld {{avg}} van 3 sterren | average {{avg}} out of 3 stars |
| `teacher.feedbackScreen.peer.chosen_one` | {{count}}× gekozen | chosen {{count}}× |
| `teacher.feedbackScreen.peer.chosen_other` | {{count}}× gekozen | chosen {{count}}× |
| `teacher.feedbackScreen.peer.from` | Van: {{names}} (alleen jij ziet de namen) | From: {{names}} (only you can see the names) |
| `teacher.feedbackScreen.peer.loadError` | De reacties van klasgenoten konden niet geladen worden. | Classmates' reactions could not be loaded. |
| `teacher.today.greeting.morning` | Goedemorgen, {{name}} | Good morning, {{name}} |
| `teacher.today.greeting.afternoon` | Goedemiddag, {{name}} | Good afternoon, {{name}} |
| `teacher.today.greeting.evening` | Goedenavond, {{name}} | Good evening, {{name}} |
| `teacher.today.now` | Nu | Now |
| `teacher.today.otherClasses` | Andere klassen | Other classes |
| `teacher.today.running` | {{name}} loopt | {{name}} is running |
| `teacher.today.submitted_one` | {{count}} ingeleverd | {{count}} handed in |
| `teacher.today.submitted_other` | {{count}} ingeleverd | {{count}} handed in |
| `teacher.today.noAssignment` | nog geen opdracht | no assignment yet |
| `teacher.today.nothingReady` | Nog geen opdracht klaargezet | No assignment set up yet |
| `teacher.today.openClass` | Open klas | Open class |
| `teacher.today.present` | Presenteren | Present |
| `teacher.today.codeOnBoard` | Code op het bord | Code on the board |
| `teacher.today.chooseAssignment` | Opdracht kiezen | Choose assignment |
| `teacher.today.newClass` | Nieuwe klas | New class |
| `teacher.today.classesUsed` | {{used}} van {{max}} klassen gebruikt | {{used}} of {{max}} classes used |
| `teacher.today.maxReachedText` | Verwijder een oude klas (in de klas onder Meer opties) of mail ons voor meer ruimte. | Delete an old class (in the class under More options) or email us for more room. |
| `teacher.today.welcomeTitle` | Welkom bij SoundScout! | Welcome to SoundScout! |
| `teacher.today.welcomeText` | Maak een klas. Je krijgt een code van 4 cijfers die je leerlingen intypen. Daarna kies je stap voor stap een opdracht. | Create a class. You get a 4-digit code that your students type in. Then you choose an assignment step by step. |
| `teacher.today.createFirst` | Maak je eerste klas | Create your first class |
| `teacher.today.lessonsHint` | Liever eerst rondkijken? | Rather look around first? |
| `teacher.today.lessonsLink` | Bekijk de lesideeën | Browse the lesson ideas |
| `teacher.today.howTitle` | Zo zet je een klas op | How to set up a class |
| `teacher.today.how1Title` | Maak een klas | Create a class |
| `teacher.today.how1Desc` | Je krijgt meteen een klascode van vier cijfers. | You immediately get a four-digit class code. |
| `teacher.today.how2Title` | Kies een opdracht | Choose an assignment |
| `teacher.today.how2Desc` | Zelf samenstellen of een kant-en-klare les; je ziet meteen wat de leerling ziet. | Build it yourself or use a ready-made lesson; you see right away what the student sees. |
| `teacher.today.how3Title` | Zet de code op het bord | Put the code on the board |
| `teacher.today.how3Desc` | Leerlingen typen de code in en je ziet hun composities binnenkomen. | Students type the code and you see their compositions come in. |

## praatplaatImages

| Sleutel | NL | EN |
|---|---|---|
| `praatplaatImages.koningsdag` | Koningsdag | King's Day |
| `praatplaatImages.robotfabriek` | Robotfabriek | Robot Factory |
| `praatplaatImages.sportveld` | Sportveld | Sports Field |
| `praatplaatImages.piratenmarkt` | Piratenmarkt | Pirate market |
| `praatplaatImages.sinterklaasPaleis` | Het Sinterklaaspaleis | St Nicholas' Palace |
| `praatplaatImages.kersthuis` | Het huis van de kerstman | Santa's House |

## praatplaat

| Sleutel | NL | EN |
|---|---|---|
| `praatplaat.select.instruction` | Klik op de plek waar jij een soundscape voor gaat maken | Click the spot where you'll create a soundscape |
| `praatplaat.select.confirmHint` | Tevreden? Druk op de knop om te beginnen! | Happy with your spot? Press the button to start! |
| `praatplaat.select.confirm` | Ga verder | Continue |
| `praatplaat.select.tapHint` | Tik op de afbeelding om je plek te kiezen | Tap the image to choose your spot |
| `praatplaat.select.imageAria` | Praatplaat — kies een positie | Sound map — choose a position |
| `praatplaat.fetchError` | Kon praatplaat niet laden | Could not load sound map |
| `praatplaat.submitError` | Je soundscape kon niet worden ingeleverd | Could not hand in your soundscape |

## composeMode

| Sleutel | NL | EN |
|---|---|---|
| `composeMode.title` | Hoe wil je componeren? | How do you want to compose? |
| `composeMode.subtitle` | Kies hoe je je soundscape maakt | Choose how to make your soundscape |
| `composeMode.next` | Volgende | Next |
| `composeMode.free` | Vrij componeren | Compose freely |
| `composeMode.freeDescription` | Maak je eigen soundscape zonder afbeeldingen | Make your own soundscape without images |
| `composeMode.image` | Bij een afbeelding | To a picture |
| `composeMode.imageDescription` | Maak een soundscape bij één afbeelding | Create a soundscape for a single image |
| `composeMode.storyboard` | Bij een storyboard | To a storyboard |
| `composeMode.storyboardDescription` | Maak een soundscape bij een reeks afbeeldingen | Create a soundscape for a series of images |
| `composeMode.pickImage` | Kies een afbeelding | Choose an image |
| `composeMode.pickStoryboard` | Kies een storyboard | Choose a storyboard |
| `composeMode.noImages` | Er zijn nog geen afbeeldingen beschikbaar. | No pictures available yet. |
| `composeMode.noStoryboards` | Er zijn nog geen storyboards beschikbaar. | No storyboards available yet. |
| `composeMode.images_one` | {{count}} afbeelding | {{count}} image |
| `composeMode.images_other` | {{count}} afbeeldingen | {{count}} images |
| `composeMode.back` | Terug | Back |
| `composeMode.viewMode` | Weergave | View mode |
| `composeMode.viewLibrary` | Geluiden | Sounds |
| `composeMode.viewSplit` | Geluiden & Beeld | Sounds & Image |
| `composeMode.viewImage` | Beeld | Image |
| `composeMode.viewScenes` | Scènes | Scenes |
| `composeMode.prevImage` | Vorige afbeelding | Previous image |
| `composeMode.nextImage` | Volgende afbeelding | Next image |

## storyboardLightbox

| Sleutel | NL | EN |
|---|---|---|
| `storyboardLightbox.openPreview` | Bekijk afbeeldingen | View images |
| `storyboardLightbox.previous` | Vorige afbeelding | Previous image |
| `storyboardLightbox.next` | Volgende afbeelding | Next image |
| `storyboardLightbox.counter` | {{current}} / {{total}} | {{current}} / {{total}} |
| `storyboardLightbox.goTo` | Ga naar afbeelding {{index}} | Go to image {{index}} |

## saveOnline

| Sleutel | NL | EN |
|---|---|---|
| `saveOnline.title` | Bewaar online | Save online |
| `saveOnline.description` | Met een code werk je op elk apparaat verder. | With a code you can carry on on any device. |
| `saveOnline.nameLabel` | Jouw naam (optioneel) | Your name (optional) |
| `saveOnline.namePlaceholder` | Bijv. Lisa of Groep 5 | e.g. Lisa |
| `saveOnline.classCodeLabel` | Klascode (optioneel) | Class code (optional) |
| `saveOnline.classCodePlaceholder` | 4 cijfers | 4 digits |
| `saveOnline.saveButton` | Bewaar | Save |
| `saveOnline.saving` | Bezig met bewaren... | Saving... |
| `saveOnline.successDescription` | Je soundscape is online bewaard! | Your soundscape has been saved online! |
| `saveOnline.yourCode` | Jouw bewaarcode | Your save code |
| `saveOnline.rememberCode` | Onthoud deze code goed! | Remember this code! |
| `saveOnline.copyCode` | Kopieer code | Copy code |
| `saveOnline.expiryNote` | Je soundscape blijft 60 dagen na de laatste wijziging bewaard. | Your soundscape is kept for 60 days after your last change. |
| `saveOnline.saveError` | Bewaren mislukt. Probeer het opnieuw. | Save failed. Please try again. |
| `saveOnline.updateError` | Bijwerken mislukt. Probeer het opnieuw. | Update failed. Please try again. |
| `saveOnline.invalidSecret` | Ongeldige bewaarcode of je hebt geen toegang meer. | Invalid save code or you no longer have access. |
| `saveOnline.codeNotFound` | Bewaarcode niet gevonden of verlopen. | Save code not found or expired. |
| `saveOnline.claimError` | De soundscape kon niet worden opgehaald. Probeer het opnieuw. | Could not load the soundscape. Please try again. |
| `saveOnline.nameHint` | Alleen je voornaam, of laat leeg voor een schuilnaam. | First name only, or leave it empty for an alias. |

## takeHome

| Sleutel | NL | EN |
|---|---|---|
| `takeHome.copyLink` | Kopieer link | Copy link |
| `takeHome.mail` | Mail | Email |
| `takeHome.qr` | QR-code | QR code |
| `takeHome.qrAlt` | QR-code met de link naar je soundscape | QR code with the link to your soundscape |
| `takeHome.qrHint` | Scan met een telefoon om je soundscape thuis te openen. | Scan with a phone to open your soundscape at home. |
| `takeHome.privacyHint` | Deel de link of code alleen thuis, niet in de klas. Wie hem heeft, kan je soundscape veranderen. | Only share the link or code at home, not in class. Anyone who has it can change your soundscape. |
| `takeHome.mailSubject` | Mijn soundscape in SoundScout | My soundscape in SoundScout |
| `takeHome.mailBody` | Mijn soundscape "{{name}}" staat in SoundScout.<br><br>Open deze link om te luisteren of verder te werken:<br>{{link}}<br><br>Of ga naar soundscout.nl, kies "Ik heb een code" en typ: {{code}} | My soundscape "{{name}}" is in SoundScout.<br><br>Open this link to listen or keep working:<br>{{link}}<br><br>Or go to soundscout.nl, choose "I have a code" and type: {{code}} |

## storyboards

| Sleutel | NL | EN |
|---|---|---|
| `storyboards.verspringen.name` | Verspringen | Long Jump |
| `storyboards.verspringen.description` | Een robot zet een sprong in: aanloop, sprong en landing | A robot makes a long jump: run-up, jump and landing |
| `storyboards.verspringen.start` | Start | Start |
| `storyboards.verspringen.sprong` | Sprong | Jump |
| `storyboards.verspringen.landing` | Landing | Landing |
| `storyboards.schattenjacht.name` | De schattenjacht | The treasure hunt |
| `storyboards.schattenjacht.description` | Een robot-piraat volgt de kaart naar de schat. | A robot pirate follows the map to the treasure. |
| `storyboards.schattenjacht.kaart` | Kaart | Map |
| `storyboards.schattenjacht.jungle` | Jungle | Jungle |
| `storyboards.schattenjacht.graven` | Graven | Digging |
| `storyboards.schattenjacht.schat` | Schat | Treasure |
| `storyboards.kraken.name` | De Vriendelijke Kraken | The Friendly Kraken |
| `storyboards.kraken.description` | Een zeemonster dat alleen maar muziek wil maken. | A sea monster that just wants to make music. |
| `storyboards.kraken.schrik` | Schrik | Fright |
| `storyboards.kraken.vlucht` | Vlucht | Flee |
| `storyboards.kraken.cadeaus` | Cadeaus | Gifts |
| `storyboards.kraken.feest` | Feest | Party |

## privacy

| Sleutel | NL | EN |
|---|---|---|
| `privacy.title` | Privacy & gegevens | Privacy & data |
| `privacy.button` | Privacy | Privacy |
| `privacy.dataTitle` | Hoe SoundScout met je gegevens omgaat | How SoundScout handles your data |
| `privacy.dataText` | Je hebt geen account nodig. Je soundscape wordt bewaard op je eigen apparaat (in de browser). Bewaar je hem online met een bewaarcode, dan staat hij op onze server in de EU, met een automatische schuilnaam. 60 dagen na de laatste wijziging wordt hij automatisch verwijderd. Wie je bewaarcode of link heeft, kan je soundscape openen en veranderen: deel hem dus alleen thuis. | You don't need an account. Your soundscape is stored on your own device (in the browser). If you save it online with a save code, it is stored on our server in the EU, with an automatic nickname. It is deleted automatically 60 days after the last change. Anyone who has your save code or link can open and change your soundscape, so only share it at home. |
| `privacy.classCodeTitle` | Klascode & docent | Class code & teacher |
| `privacy.classCodeText` | Met een klascode lever je je soundscape in bij je docent. Je krijgt een willekeurige schuilnaam, zoals 'Zingende Zeehond'. De app vraagt niet om je naam. Zet je achternaam niet in de titel. Je docent hoort je soundscape en kan feedback geven. Klasgenoten die sterren geven, zien niet van wie het is, en jij ziet niet wie de sterren gaf. Je docent ziet dat wel, met schuilnaam. Heb je een leerlingcode van je docent? Dan heb je altijd dezelfde schuilnaam en kun je op elk apparaat verder werken. Het kaartje met je code is net zo persoonlijk als een wachtwoord: bewaar het goed en deel je code niet. Deelt je docent een klasalbum, dan kan iedereen met die link de soundscapes met schuilnaam beluisteren. Ingeleverd werk wordt één jaar na de laatste wijziging automatisch verwijderd. De school is verantwoordelijk voor deze gegevens; SoundScout verwerkt ze in opdracht van de school. | With a class code you hand in your soundscape to your teacher. You get a random alias, like 'Singing Seal'. The app does not ask for your name. Don't put your last name in the title. Your teacher listens to your soundscape and can give feedback. Classmates who give stars don't see whose it is, and you don't see who gave the stars. Your teacher does see that, by alias. Do you have a student code from your teacher? Then you always have the same alias and can keep working on any device. The card with your code is as personal as a password: keep it safe and don't share your code. If your teacher shares a class album, anyone with that link can listen to the soundscapes with aliases. Submitted work is deleted automatically one year after the last change. The school is responsible for this data; SoundScout processes it on behalf of the school. |
| `privacy.cookiesTitle` | Cookies, tracking en andere partijen | Cookies, tracking and other parties |
| `privacy.cookiesText` | SoundScout gebruikt geen cookies, geen tracking en geen advertenties. We tellen alleen anoniem hoe vaak de app wordt gebruikt (aantallen per dag, zonder persoonsgegevens); de instelling 'Do Not Track' wordt gerespecteerd. Op je apparaat bewaren we alleen je soundscapes, je taalkeuze, je codes, kleine instellingen, bestanden van de app zelf (zodat hij ook zonder internet werkt) en het werk waar je nu aan werkt (maximaal 12 uur). Op een gedeelde computer haalt "Klaar, ik stop" de soundscape weg waar je aan werkte. Online opslag loopt via Supabase (servers in Ierland) en de website staat bij Strato (Duitsland). Op pagina's met uitlegvideo's komen de voorbeeldplaatjes en de video's van YouTube. Stuur je ons een bericht met het formulier, dan loopt dat via EmailJS (servers in de Verenigde Staten). | SoundScout uses no cookies, no tracking and no ads. We only count anonymously how often the app is used (daily totals, without personal data); the 'Do Not Track' setting is respected. On your device we only store your soundscapes, your language choice, your codes, small settings, files of the app itself (so it also works offline) and the work you are doing now (at most 12 hours). On a shared computer, "I'm done" removes the soundscape you were working on. Online storage runs on Supabase (servers in Ireland) and the website is hosted by Strato (Germany). On pages with explainer videos, the preview images and the videos come from YouTube. If you send us a message with the form, it goes through EmailJS (servers in the United States). |
| `privacy.fullLink` | Lees de volledige privacyverklaring | Read the full privacy statement |
| `privacy.contact` | Vragen over privacy? Neem contact op via <mail>hello@soundscout.nl</mail>. | Questions about privacy? Contact us at <mail>hello@soundscout.nl</mail>. |

## shareCodeModal

| Sleutel | NL | EN |
|---|---|---|
| `shareCodeModal.title` | Typ je code | Enter your code |

## assignmentLanding

| Sleutel | NL | EN |
|---|---|---|
| `assignmentLanding.classCodeLabel` | Klascode | Class code |
| `assignmentLanding.classLabel` | Klas: | Class: |
| `assignmentLanding.back` | Terug | Back |
| `assignmentLanding.start` | Starten | Start |
| `assignmentLanding.starting` | Bezig... | Starting... |
| `assignmentLanding.startError` | Starten is niet gelukt. Probeer het opnieuw. | Could not start. Please try again. |
| `assignmentLanding.missingContext` | Geen opdracht gevonden. Ga terug naar het startscherm. | No assignment found. Return to the start screen. |
| `assignmentLanding.backToStart` | Terug naar start | Back to start |
| `assignmentLanding.template.kind` | Opdracht van de docent | Assignment from your teacher |
| `assignmentLanding.template.by` | Van {{teacher}} | By {{teacher}} |
| `assignmentLanding.template.instructions` | Instructies | Instructions |
| `assignmentLanding.template.storyboardCount_one` | {{count}} afbeelding | {{count}} image |
| `assignmentLanding.template.storyboardCount_other` | {{count}} afbeeldingen | {{count}} images |
| `assignmentLanding.praatplaat.kind` | Praatplaat | Sound map |
| `assignmentLanding.praatplaat.description` | Je kiest straks een plek op deze afbeelding. Daar hoort jouw soundscape bij. | Next, you'll pick a spot on this picture. Your soundscape goes there. |
| `assignmentLanding.storyboard.kind` | Storyboard | Storyboard |
| `assignmentLanding.storyboard.description` | Maak een soundscape die bij elke scène van dit verhaal past. Je verzamelt eerst geluiden op de kaart. | Make a soundscape that fits each scene of this story. First collect sounds on the map. |
| `assignmentLanding.free.kind` | Vrije soundscape | Free soundscape |
| `assignmentLanding.free.description` | Verzamel geluiden op de kaart en maak je eigen soundscape. Laat je fantasie de vrije loop. | Collect sounds on the map and make your own soundscape. Let your imagination run wild. |
| `assignmentLanding.none.heading` | Nog geen opdracht klaar | No assignment ready yet |
| `assignmentLanding.none.message` | Deze klas heeft nog geen opdracht actief. Wacht even of vraag je docent. Je kunt ook vrij gaan componeren. | This class doesn't have an active assignment yet. Wait a moment or ask your teacher. You can also compose freely. |
| `assignmentLanding.none.composeFree` | Vrij componeren | Compose freely |
| `assignmentLanding.none.otherCode` | Andere code proberen | Try another code |
| `assignmentLanding.duration` | Tijdsduur: {{duration}} | Duration: {{duration}} |

## sharedPraatplaat

| Sleutel | NL | EN |
|---|---|---|
| `sharedPraatplaat.fetchError` | Kon de praatplaat niet laden | Could not load the sound map |
| `sharedPraatplaat.audioError` | Kon audio niet initialiseren | Could not initialize audio |
| `sharedPraatplaat.notFoundTitle` | Praatplaat niet gevonden | Sound map not found |
| `sharedPraatplaat.notFoundDescription` | Deze link is ongeldig of de praatplaat is verwijderd. | This link is invalid or the sound map has been removed. |
| `sharedPraatplaat.expiredTitle` | Link verlopen | Link expired |
| `sharedPraatplaat.expiredDescription` | De deellink voor deze praatplaat is verlopen. Vraag de docent om een nieuwe link. | The share link for this sound map has expired. Ask the teacher for a new link. |
| `sharedPraatplaat.errorTitle` | Er ging iets mis | Something went wrong |
| `sharedPraatplaat.errorDescription` | Probeer het later opnieuw. | Please try again later. |
| `sharedPraatplaat.backToStart` | Terug naar SoundScout | Back to SoundScout |
| `sharedPraatplaat.submissionCount_one` | {{count}} soundscape op de praatplaat | {{count}} soundscape on the sound map |
| `sharedPraatplaat.submissionCount_other` | {{count}} soundscapes op de praatplaat | {{count}} soundscapes on the sound map |
| `sharedPraatplaat.noSubmissions` | Er staan nog geen soundscapes op deze praatplaat | There are no soundscapes on this sound map yet |
| `sharedPraatplaat.gestureHint` | Klik op de knop hieronder om de praatplaat te openen en de soundscapes te beluisteren. | Click the button below to open the sound map and listen to the soundscapes. |
| `sharedPraatplaat.startListening` | Luister naar de praatplaat | Listen to the sound map |
| `sharedPraatplaat.emptyTitle` | Nog geen soundscapes | No soundscapes yet |
| `sharedPraatplaat.emptyDescription` | Er staan nog geen soundscapes op deze praatplaat. | There are no soundscapes on this sound map yet. |

## teacherLanding

| Sleutel | NL | EN |
|---|---|---|
| `teacherLanding.header.login` | Inloggen | Log in |
| `teacherLanding.tabs.getStarted` | Aan de slag met SoundScout | Get started with SoundScout |
| `teacherLanding.tabs.why` | Waarom SoundScout | Why SoundScout |
| `teacherLanding.hero.eyebrow` | Compositietool voor het basisonderwijs | A composition tool for primary education |
| `teacherLanding.hero.title` | SoundScout | SoundScout |
| `teacherLanding.hero.subtitle` | Jij deelt een klascode, zij beginnen meteen. | You share a class code, they start right away. |
| `teacherLanding.hero.ctaDashboard` | Ga naar dashboard | Go to dashboard |
| `teacherLanding.hero.ctaLogin` | Log in of maak een gratis account | Log in or create a free account |
| `teacherLanding.hero.ctaDemo` | Bekijk de demo | Watch the demo |
| `teacherLanding.hero.animationCaption` | Zo werkt SoundScout: geluiden verzamelen, componeren in de studio, presenteren op het podium. | How SoundScout works: collect sounds, compose in the studio, present on stage. |
| `teacherLanding.hero.loginLink` | Al overtuigd? Log in of maak een gratis account | Already convinced? Log in or create a free account |
| `teacherLanding.compose.title` | Drie manieren om te componeren | Three ways to compose |
| `teacherLanding.compose.subtitle` | Kies per opdracht de vorm die bij je les past — van samen op het digibord tot vrij experimenteren. | Pick the form that fits your lesson — from working together on the whiteboard to free experimentation. |
| `teacherLanding.compose.variants.praatplaat.tag` | Samen · digibord | Together · whiteboard |
| `teacherLanding.compose.variants.praatplaat.title` | Praatplaat | Sound map |
| `teacherLanding.compose.variants.praatplaat.description` | De hele klas op één beeld. Elk tweetal verklankt een plek. | The whole class on one image. Each pair gives voice to a spot. |
| `teacherLanding.compose.variants.storyboard.tag` | Scène voor scène | Scene by scene |
| `teacherLanding.compose.variants.storyboard.title` | Storyboard | Storyboard |
| `teacherLanding.compose.variants.storyboard.description` | Drie tot vier beelden vormen een verhaal — soundtrack per scène. | Three to four images form a story — a soundtrack per scene. |
| `teacherLanding.compose.variants.vrij.tag` | Open | Open |
| `teacherLanding.compose.variants.vrij.title` | Vrij componeren | Free composing |
| `teacherLanding.compose.variants.vrij.description` | Een klankcompositie zonder beeld — pure verkenning. | A sound composition without an image — pure exploration. |
| `teacherLanding.compose.captions.praatplaat` | De hele klas werkt op één beeld en verklankt samen een klanklandschap. | The whole class works on one image and gives voice to a soundscape together. |
| `teacherLanding.compose.captions.storyboard` | Een verhaal in drie tot vier scènes — leerlingen maken een soundtrack per beeld. | A story in three to four scenes — students make a soundtrack for each image. |
| `teacherLanding.compose.captions.vrij` | Een klankcompositie zonder beeld — leerlingen bouwen vrij op de tijdlijn. | A sound composition without an image — students build freely on the timeline. |
| `teacherLanding.steps.title` | Zo zet je een klas op | How to set up a class |
| `teacherLanding.steps.animationTitle` | Animatie: de klascode op het bord | Animation: the class code on the board |
| `teacherLanding.steps.step1.title` | Maak een klas | Create a class |
| `teacherLanding.steps.step1.description` | Je krijgt meteen een klascode van vier cijfers. | You get a four-digit class code straight away. |
| `teacherLanding.steps.step2.title` | Kies een opdracht | Choose an assignment |
| `teacherLanding.steps.step2.description` | Activeer een praatplaat, storyboard of template voor je klas. | Activate a sound map, storyboard or template for your class. |
| `teacherLanding.steps.step3.title` | Deel de klascode | Share the class code |
| `teacherLanding.steps.step3.description` | Leerlingen typen de code in en komen er direct in. | Students type in the code and get in right away. |
| `teacherLanding.steps.ctaDashboard` | Ga naar je dashboard | Go to your dashboard |
| `teacherLanding.steps.ctaStart` | Maak een gratis account en start je klas | Create a free account and start your class |
| `teacherLanding.lessons.title` | Kant-en-klare leskaarten | Ready-made lesson cards |
| `teacherLanding.lessons.download` | Download pdf | Download pdf |
| `teacherLanding.lessons.openForClass` | Open voor je klas | Open for your class |
| `teacherLanding.lessons.viewAll` | Bekijk alle leskaarten | View all lesson cards |
| `teacherLanding.lessons.goalLabel` | Lesdoel. | Goal. |
| `teacherLanding.lessons.phasesTitle` | Fasen | Phases |
| `teacherLanding.lessons.empty` | Leskaarten worden binnenkort geladen. | Lesson cards are loading soon. |
| `teacherLanding.lessons.viewLessonPage` | Bekijk de leskaart | View the lesson page |
| `teacherLanding.curriculum.title` | Sluit aan op de leerlijn muziek | Connects to the music curriculum |
| `teacherLanding.curriculum.intro` | SoundScout raakt drie kerndoelen muziek — zo maak je de inzet richting directie en ICC'er verantwoord. | SoundScout touches three music curriculum goals — so you can justify using it to your school leadership and coordinator. |
| `teacherLanding.curriculum.pill1` | 54 · luisteren | 54 · listening |
| `teacherLanding.curriculum.pill2` | 55 · spelen en maken | 55 · playing and making |
| `teacherLanding.curriculum.pill3` | 56 · vastleggen en ontwerpen | 56 · capturing and designing |
| `teacherLanding.workshops.title` | Liever samen beginnen? | Prefer to start together? |
| `teacherLanding.workshops.intro` | Je kunt vandaag zelf aan de slag, gratis. Wil je hulp bij de eerste keer? <name>Bert van Uffelen</name>, muziekdocent en maker van SoundScout, komt naar je school. | You can get started today, for free. Would you like help the first time? <name>Bert van Uffelen</name>, music teacher and maker of SoundScout, can come to your school. |
| `teacherLanding.workshops.class.title` | Voor je klas | For your class |
| `teacherLanding.workshops.class.meta` | Geluidenjagers · 60 minuten · groep 5 t/m 8 | Soundhunters · 60 minutes · ages 8 to 12 |
| `teacherLanding.workshops.class.text` | Bert geeft de les, jij kijkt mee. Je leerlingen verzamelen geluiden en maken er een eigen soundscape van. | Bert teaches the lesson while you watch. Your pupils collect sounds and turn them into a soundscape of their own. |
| `teacherLanding.workshops.class.cta` | Bekijk Geluidenjagers | View Soundhunters |
| `teacherLanding.workshops.team.title` | Voor je team | For your team |
| `teacherLanding.workshops.team.meta` | Op maat · bij jullie op school | Custom · at your school |
| `teacherLanding.workshops.team.text` | Van een korte teamsessie tot een hele studiedag over muziek en technologie. Vertel erbij dat je met SoundScout wilt werken, dan bepalen jullie samen met Bert de invulling. | From a short team session to a full study day on music and technology. Mention that you want to work with SoundScout and you will decide on the content together with Bert. |
| `teacherLanding.workshops.team.cta` | Bekijk de training op maat | View custom training |
| `teacherLanding.workshops.site` | De workshops staan op bertvanuffelen.nl. | The workshops are on bertvanuffelen.nl. |
| `teacherLanding.workshops.newTab` | opent in een nieuw tabblad | opens in a new tab |
| `teacherLanding.trust.noAccounts` | Geen leerlingaccounts nodig | No student accounts needed |
| `teacherLanding.trust.byTeacher` | Gemaakt door een muziekdocent | Made by a music teacher |
| `teacherLanding.trust.curriculum` | Sluit aan bij de kerndoelen | Aligned with the curriculum |
| `teacherLanding.usp.title` | Waarom SoundScout | Why SoundScout |
| `teacherLanding.usp.subtitle` | Vier dingen die je nergens anders vindt. | Four things you won't find anywhere else. |
| `teacherLanding.usp.collect.title` | Geluiden verzamelen als spel | Collecting sounds as a game |
| `teacherLanding.usp.collect.description` | Leerlingen verkennen locaties en vangen geluiden — muziek maken begint met goed luisteren. | Students explore locations and catch sounds — making music starts with careful listening. |
| `teacherLanding.usp.noAccounts.title` | Geen leerlingaccounts | No student accounts |
| `teacherLanding.usp.noAccounts.description` | Eén klascode is genoeg. Bij inleveren krijgen leerlingen automatisch een schuilnaam; we bewaren alleen hun compositie. | One class code is enough. Students get an alias automatically when they hand in; we only store their composition. |
| `teacherLanding.usp.praatplaat.title` | Praatplaat op het digibord | Sound map on the whiteboard |
| `teacherLanding.usp.praatplaat.description` | De hele klas plaatst composities op één kijkplaat. Samen luisteren, bespreken en vieren. | The whole class places compositions on one shared picture. Listen, discuss and celebrate together. |
| `teacherLanding.usp.feedback.title` | Feedback die de cirkel rondmaakt | Feedback that closes the loop |
| `teacherLanding.usp.feedback.description` | Jij geeft stickers, sterren en een bericht; klasgenoten geven elkaar anoniem complimenten via jouw feedbackkaart. | You give stickers, stars and a message; classmates give each other anonymous compliments using your feedback card. |
| `teacherLanding.feedbackCycle.title` | De feedback-cirkel | The feedback loop |
| `teacherLanding.feedbackCycle.animationTitle` | Animatie: de feedback-cirkel | Animation: the feedback cycle |
| `teacherLanding.feedbackCycle.subtitle` | Van opdracht tot verbeteren — zonder leerlingaccounts. | From assignment to improving — without student accounts. |
| `teacherLanding.feedbackCycle.steps.assign` | Opdracht | Assignment |
| `teacherLanding.feedbackCycle.steps.create` | Maken | Create |
| `teacherLanding.feedbackCycle.steps.submit` | Inleveren | Submit |
| `teacherLanding.feedbackCycle.steps.feedback` | Feedback | Feedback |
| `teacherLanding.feedbackCycle.steps.improve` | Verbeteren | Improve |
| `teacherLanding.feedbackCycle.description` | Leerlingen leveren in met de klascode en krijgen automatisch een persoonlijke bewaarcode. Jij geeft feedback vanuit je dashboard; met "Peer feedback" beluisteren leerlingen elkaars werk anoniem en geven ze complimenten met de chips die jij instelt. | Students submit with the class code and automatically receive a personal save code. You give feedback from your dashboard; with "Peer feedback" students hear each other's work anonymously and give compliments using the chips you configure. |
| `teacherLanding.themes.title` | Actuele thema's | Current themes |
| `teacherLanding.themes.subtitle` | Elk seizoen nieuwe werelden om geluiden in te verzamelen. | New worlds to collect sounds in, every season. |
| `teacherLanding.themes.seasonal` | Seizoensthema | Seasonal theme |
| `teacherLanding.themes.stats` | {{locations}} locaties · {{sounds}} geluiden | {{locations}} locations · {{sounds}} sounds |
| `teacherLanding.themes.try` | Bekijk dit thema | View this theme |
| `teacherLanding.faq.title` | Veelgestelde vragen | Frequently asked questions |
| `teacherLanding.faq.items.accounts.q` | Moeten leerlingen een account aanmaken? | Do students need to create an account? |
| `teacherLanding.faq.items.accounts.a` | Nee. Leerlingen werken met de klascode van hun docent en krijgen bij het inleveren automatisch een persoonlijke bewaarcode. Er wordt geen account, e-mailadres of wachtwoord gevraagd. Wil je dat een kind op elk apparaat met dezelfde schuilnaam verder kan, dan zet je optioneel leerlingcodes klaar (bijvoorbeeld ABC-1234); de echte naam schrijf je alleen op het papieren kaartje, nooit in SoundScout. | No. Students use their teacher's class code and automatically receive a personal save code when they submit. No account, email address or password is required. If you want a child to keep working on any device with the same nickname, you can optionally set up student codes (for example ABC-1234); you write the real name on the paper card only, never in SoundScout. |
| `teacherLanding.faq.items.avg.q` | Hoe zit het met privacy en de AVG? | What about privacy and the GDPR? |
| `teacherLanding.faq.items.avg.a` | SoundScout is gebouwd om zo weinig mogelijk te bewaren. Leerlingen hebben geen account, geen e-mailadres en geen wachtwoord. Bij inleveren, bewaren en delen krijgen ze automatisch een schuilnaam; de app vraagt een kind niet om een naam. Geen cookies, geen tracking, geen advertenties. Ingeleverd werk wordt één jaar na de laatste wijziging automatisch verwijderd. De school blijft verantwoordelijk voor de leerlinggegevens en SoundScout is verwerker; een verwerkersovereenkomst krijg je op aanvraag via hello@soundscout.nl. Alles staat in de privacyverklaring op soundscout.nl/privacy. | SoundScout is built to store as little as possible. Children have no account, no e-mail address and no password. When they hand in, save or share work, they get an alias automatically; the app does not ask a child for a name. No cookies, no tracking, no ads. Submitted work is deleted automatically one year after the last change. The school remains responsible for student data and SoundScout is the processor; a data processing agreement is available on request via hello@soundscout.nl. Everything is in the privacy statement at soundscout.nl/privacy. |
| `teacherLanding.faq.items.devices.q` | Werkt SoundScout op Chromebooks, iPads en het digibord? | Does SoundScout work on Chromebooks, iPads and the whiteboard? |
| `teacherLanding.faq.items.devices.a` | Ja. SoundScout draait volledig in de browser en is gebouwd voor Chromebooks, iPads, laptops en het digibord. De praatplaat-weergave is speciaal gemaakt voor klassikaal gebruik op het digibord. | Yes. SoundScout runs entirely in the browser and is built for Chromebooks, iPads, laptops and the whiteboard. The sound map view is designed for whole-class use on the whiteboard. |
| `teacherLanding.faq.items.install.q` | Moet ik iets installeren? | Do I need to install anything? |
| `teacherLanding.faq.items.install.a` | Nee. SoundScout is een website — openen en beginnen. Geen installatie, geen updates, geen beheerdersrechten nodig. | No. SoundScout is a website — open it and start. No installation, no updates, no admin rights needed. |
| `teacherLanding.faq.items.groups.q` | Voor welke groepen is SoundScout? | Which grades is SoundScout for? |
| `teacherLanding.faq.items.groups.a` | SoundScout is ontworpen voor groep 5 t/m 8, maar ook bruikbaar in groep 4 (met begeleiding) en de onderbouw van het VO. | SoundScout is designed for ages 8-12, and also works for younger students (with guidance) and early secondary school. |
| `teacherLanding.faq.items.knowledge.q` | Heb ik muzikale voorkennis nodig? | Do I need musical knowledge? |
| `teacherLanding.faq.items.knowledge.a` | Nee. De leskaarten begeleiden je stap voor stap, en de app doet het muzikale werk (maat, tempo, passende geluiden). Jij begeleidt het creatieve proces. | No. The lesson cards guide you step by step, and the app handles the musical side (beat, tempo, matching sounds). You guide the creative process. |
| `teacherLanding.faq.items.duration.q` | Hoe lang duurt een les? | How long does a lesson take? |
| `teacherLanding.faq.items.duration.a` | Een complete les — geluiden verzamelen, componeren en inleveren — past in 45 tot 60 minuten. De leskaarten geven per fase een tijdsindicatie. | A complete lesson — collecting sounds, composing and submitting — fits in 45 to 60 minutes. The lesson cards include timing per phase. |
| `teacherLanding.faq.items.submit.q` | Hoe leveren leerlingen hun werk in? | How do students hand in their work? |
| `teacherLanding.faq.items.submit.a` | Jij zet een opdracht klaar en deelt je 4-cijferige klascode. Leerlingen voeren die in, componeren en leveren in — hun werk verschijnt direct in jouw dashboard. | You set up an assignment and share your 4-digit class code. Students enter it, compose and submit — their work appears directly in your dashboard. |
| `teacherLanding.faq.items.home.q` | Kunnen leerlingen thuis verder werken? | Can students continue working at home? |
| `teacherLanding.faq.items.home.a` | Ja. Met hun persoonlijke bewaarcode openen leerlingen hun compositie op elk apparaat — thuis, in de klas of in de bibliotheek. | Yes. With their personal save code, students can open their composition on any device — at home, in class or at the library. |
| `teacherLanding.faq.items.cost.q` | Wat kost SoundScout? | What does SoundScout cost? |
| `teacherLanding.faq.items.cost.a` | De basis blijft gratis. Je maakt als docent kosteloos een account aan, zet klassen en opdrachten klaar en laat leerlingen werken en inleveren — zonder betaalmuur, zonder proefperiode en zonder advertenties. Leerlingen hebben helemaal geen account nodig. Komt er later een aanvullende, betaalde vorm bij, dan blijft alles wat je nu gebruikt beschikbaar. | The basics stay free. As a teacher you create an account at no cost, set up classes and assignments and let pupils work and hand in — no paywall, no trial period and no advertising. Pupils need no account at all. If a paid addition arrives later, everything you use today remains available. |
| `teacherLanding.faq.items.sequencer.q` | Wat is de sequencer? | What is the sequencer? |
| `teacherLanding.faq.items.sequencer.a` | Een raster in de studio waarin een leerling een herhalend ritme bouwt met zijn eigen verzamelde geluiden. Elk vakje is één tel; per spoor koppel je één geluid. Het gemaakte patroon verschijnt als blokje in de bibliotheek en gaat op de tijdlijn, waar het net als elk ander geluid uitgerekt en gedupliceerd kan worden. De sequencer staat voor iedereen aan en werkt binnen alle opdrachtvormen — je hoeft er niets voor in te stellen. | A grid in the studio where a pupil builds a looping rhythm from the sounds they collected. Each cell is one beat; each track holds one sound. The finished pattern appears as a block in the library and goes onto the timeline, where it can be stretched and duplicated like any other sound. The sequencer is on for everyone and works within every assignment type — there is nothing to switch on. |
| `teacherLanding.privacyBand.title` | Privacy als uitgangspunt | Privacy by design |
| `teacherLanding.privacyBand.point1` | Geen leerlingaccounts | No student accounts |
| `teacherLanding.privacyBand.point2` | Geen tracking of advertenties | No tracking or ads |
| `teacherLanding.privacyBand.point3` | Schuilnaam bij inleveren | Automatic alias when handing in |
| `teacherLanding.privacyBand.point4` | Verwerkersovereenkomst op aanvraag | Data processing agreement on request |
| `teacherLanding.privacyBand.link` | Lees hoe we met gegevens omgaan | Read how we handle data |
| `teacherLanding.footer.workshops` | Workshops | Workshops |
| `teacherLanding.footer.privacy` | Privacy | Privacy |
| `teacherLanding.footer.guide` | Voor docenten | For teachers |
| `teacherLanding.footer.contact` | Contact | Contact |
| `teacherLanding.footer.madeBy` | Gemaakt door Bert van Uffelen | Made by Bert van Uffelen |
| `teacherLanding.footer.about` | Over SoundScout | About |
| `teacherLanding.videos.title` | Zo werkt het — in beeld | How it works — in pictures |
| `teacherLanding.videos.subtitle` | Korte demo's: wat je leerlingen doen, hoe je je klas klaarzet, en hoe je hun werk op het digibord laat horen. | Short demos: what your students do, how you set up your class, and how you play their work on the whiteboard. |
| `teacherLanding.videos.play` | Speel video af | Play video |
| `teacherLanding.videos.student.title` | Zo componeert een leerling | How a student composes |
| `teacherLanding.videos.student.description` | Van geluiden verzamelen tot een compositie op de tijdlijn. | From collecting sounds to a composition on the timeline. |
| `teacherLanding.videos.teacher.title` | Zo beheer je je klas | How you manage your class |
| `teacherLanding.videos.teacher.description` | Klassen, opdrachten en inzendingen in het dashboard. | Classes, assignments and submissions in the dashboard. |
| `teacherLanding.videos.dutchSpoken` | Nederlands gesproken | Dutch spoken |
| `teacherLanding.videos.presentation.title` | Zo klinkt het op het digibord | How it sounds on the whiteboard |
| `teacherLanding.videos.presentation.description` | De composities van je klas achter elkaar, met beeld dat meebeweegt. | Your class's compositions one after another, with the visuals moving along. |
| `teacherLanding.sequencer.eyebrow` | Nieuw in de studio | New in the studio |
| `teacherLanding.sequencer.title` | De sequencer | The sequencer |
| `teacherLanding.sequencer.subtitle` | Een raster waarin een leerling een ritme bouwt dat zichzelf herhaalt — met de geluiden die hij zelf verzameld heeft. | A grid where a pupil builds a rhythm that loops — using the sounds they collected themselves. |
| `teacherLanding.sequencer.animationTitle` | Animatie: zo werkt de sequencer | Animation: how the sequencer works |
| `teacherLanding.sequencer.body` | Elk vakje is één tel. De leerling koppelt per spoor één geluid en klikt vakjes aan; het patroon loopt rond. Zodra het klaar is verschijnt het als gekleurd blokje in de bibliotheek, dat hij net als elk ander geluid op de tijdlijn sleept. De sequencer is geen aparte opdrachtvorm maar gereedschap bínnen de studio: hij werkt bij vrij componeren, bij een afbeelding, bij een storyboard en bij een praatplaat. | Each cell is one beat. The pupil links one sound per track and clicks cells on; the pattern loops round. Once it is done it appears as a coloured block in the library, which they drag onto the timeline like any other sound. The sequencer is not a separate assignment type but a tool inside the studio: it works with free composing, with an image, with a storyboard and with a sound map. |
| `teacherLanding.sequencer.didactic` | Voor jou als leerkracht is dit de plek waar maatstructuur zichtbaar wordt: leerlingen zien de vier tellen van een maat letterlijk als vakjes voor zich. Dat maakt puls en herhaling bespreekbaar zonder dat je één noot hoeft op te schrijven. | For you as a teacher this is where metre becomes visible: pupils literally see the four beats of a bar laid out as cells. That makes pulse and repetition discussable without writing down a single note. |
| `teacherLanding.sequencer.guideLink` | Lees het hoofdstuk in de handleiding | Read the chapter in the guide |

## album

| Sleutel | NL | EN |
|---|---|---|
| `album.shareError` | Album delen is niet gelukt. Probeer het opnieuw. | Sharing the album failed. Please try again. |
| `album.shareTitle` | Klas-album delen | Share class album |
| `album.shareButton` | Deel album | Share album |
| `album.shareDescription` | Deel alle ingeleverde composities van "{{name}}" met één luisterlink — voor de ouderavond, nieuwsbrief of het digibord. | Share all submitted compositions of "{{name}}" with one listening link — for parent evenings, newsletters or the whiteboard. |
| `album.copyLink` | Link kopiëren | Copy link |
| `album.validity` | 30 dagen geldig (opnieuw delen verlengt) | Valid for 30 days (sharing again extends it) |
| `album.showQr` | Toon QR-code | Show QR code |
| `album.hideQr` | Verberg QR-code | Hide QR code |
| `album.qrAlt` | QR-code van de albumlink | QR code of the album link |
| `album.fetchError` | Album laden is niet gelukt. | Loading the album failed. |
| `album.fallbackTitle` | Klas-album | Class album |
| `album.byClass` | Album van {{className}} | Album of {{className}} |
| `album.submissionCount_one` | {{count}} soundscape om te beluisteren | {{count}} soundscape to listen to |
| `album.submissionCount_other` | {{count}} soundscapes om te beluisteren | {{count}} soundscapes to listen to |
| `album.noSubmissions` | Er zijn nog geen ingeleverde soundscapes. | No soundscapes have been handed in yet. |
| `album.shareEmptyHint` | Deel het album zodra leerlingen hun compositie hebben ingeleverd — werk dat alleen is opgeslagen telt nog niet mee. | Share the album once students have handed in their composition — work that is only saved does not count yet. |
| `album.startListening` | Open het album | Open the album |
| `album.notFoundTitle` | Album niet gevonden | Album not found |
| `album.notFoundDescription` | Controleer de code of vraag een nieuwe link aan de docent. | Check the code or ask the teacher for a new link. |
| `album.expiredTitle` | Link verlopen | Link expired |
| `album.expiredDescription` | Deze albumlink is verlopen. De docent kan een nieuwe maken. | This album link has expired. The teacher can create a new one. |
| `album.gestureHint` | Klik op de knop hieronder om het album te openen en de soundscapes te beluisteren. | Click the button below to open the album and listen to the soundscapes. |

## melodie

| Sleutel | NL | EN |
|---|---|---|
| `melodie.tabs.label` | Soort sequence | Sequence type |
| `melodie.tabs.rhythm` | Ritme | Rhythm |
| `melodie.tabs.melody` | Melodie | Melody |
| `melodie.switch.title.rhythm` | Nieuw ritme maken? | Make a new rhythm? |
| `melodie.switch.title.melody` | Nieuwe melodie maken? | Make a new melody? |
| `melodie.switch.body.rhythm` | In "{{name}}" staat al een melodie. Die blijft bewaard.<br>Wil je een nieuwe sequence voor een ritme beginnen? | "{{name}}" already has a melody. It will be kept.<br>Do you want to start a new sequence for a rhythm? |
| `melodie.switch.body.melody` | In "{{name}}" staat al een ritme. Dat blijft bewaard.<br>Wil je een nieuwe sequence voor een melodie beginnen? | "{{name}}" already has a rhythm. It will be kept.<br>Do you want to start a new sequence for a melody? |
| `melodie.switch.confirm.rhythm` | Nieuw ritme | New rhythm |
| `melodie.switch.confirm.melody` | Nieuwe melodie | New melody |
| `melodie.voice.title` | Kies een klank | Choose a sound |
| `melodie.voice.button` | Klank: {{name}} | Sound: {{name}} |
| `melodie.voice.presets.soft` | Warm | Warm |
| `melodie.voice.presets.bright` | Helder | Bright |
| `melodie.voice.presets.pluck` | Tokkel | Pluck |
| `melodie.voice.previewPreset` | Luister naar {{name}} | Listen to {{name}} |
| `melodie.voice.fromLibrary` | Geluid uit je bibliotheek | Sound from your library |
| `melodie.voice.libraryEmpty` | Je bibliotheek is nog leeg. Verzamel eerst geluiden. | Your library is still empty. Collect some sounds first. |
| `melodie.voice.missing` | Kies een klank | Choose a sound |
| `melodie.octaves.label` | Octaven | Octaves |
| `melodie.octaves.count_one` | {{count}} octaaf | {{count}} octave |
| `melodie.octaves.count_other` | {{count}} octaven | {{count}} octaves |
| `melodie.octaves.add` | Octaaf erbij | Add an octave |
| `melodie.octaves.remove` | Octaaf eraf | Remove an octave |
| `melodie.swing.label` | Swing | Swing |
| `melodie.swing.straight` | Recht | Straight |
| `melodie.swing.amount` | {{percent}} procent swing | {{percent}} per cent swing |
| `melodie.velocity.label` | Sterkte | Strength |
| `melodie.velocity.loud` | Hard | Loud |
| `melodie.velocity.medium` | Middel | Medium |
| `melodie.velocity.soft` | Zacht | Soft |
| `melodie.cell` | {{note}}, tel {{step}} | {{note}}, beat {{step}} |
| `melodie.cellActive` | {{note}}, tel {{step}}, {{level}} | {{note}}, beat {{step}}, {{level}} |

## sequencer

| Sleutel | NL | EN |
|---|---|---|
| `sequencer.title` | Sequencer Lab | Sequencer Lab |
| `sequencer.devBadge` | DEV | DEV |
| `sequencer.subtitle` | Bouw een ritmepatroon met je geluiden | Build a rhythm pattern with your sounds |
| `sequencer.play` | Afspelen | Play |
| `sequencer.stop` | Stoppen | Stop |
| `sequencer.addTrack` | Spoor toevoegen | Add track |
| `sequencer.removeTrack` | Spoor verwijderen | Remove track |
| `sequencer.removeTrackConfirm` | Weet je zeker dat je dit spoor wilt verwijderen? De stappen van dit spoor gaan verloren. | Are you sure you want to remove this track? Its steps will be lost. |
| `sequencer.chooseSample` | Kies een geluid | Choose a sound |
| `sequencer.changeSample` | Ander geluid | Change sound |
| `sequencer.noSample` | Nog geen geluid | No sound yet |
| `sequencer.preview` | Luister | Listen |
| `sequencer.select` | Kiezen | Select |
| `sequencer.loading` | Geluiden laden... | Loading sounds... |
| `sequencer.mode.label` | Bij een nieuwe stap | On a new step |
| `sequencer.mode.ring` | Uitklinken | Ring out |
| `sequencer.mode.cut` | Afkappen | Cut off |
| `sequencer.mute` | Dempen | Mute |
| `sequencer.unmute` | Dempen opheffen | Unmute |
| `sequencer.volume` | Volume | Volume |
| `sequencer.trim.title` | Geluid knippen | Trim sound |
| `sequencer.trim.save` | Toepassen | Apply |
| `sequencer.trim.hint` | Sleep de handvatten om het geluid korter te maken. | Drag the handles to shorten the sound. |
| `sequencer.trim.cells` | ±{{cells}} vakjes | ±{{cells}} cells |
| `sequencer.length.bars` | {{beats}} tellen · {{bars}} maten | {{beats}} beats · {{bars}} bars |
| `sequencer.length.add` | +4 tellen | +4 beats |
| `sequencer.length.remove` | −4 tellen | −4 beats |
| `sequencer.steps` | Stap {{step}} | Step {{step}} |
| `sequencer.samplePicker.title` | Kies een geluid | Choose a sound |
| `sequencer.samplePicker.duration` | {{seconds}} sec · ±{{cells}} vakjes | {{seconds}} sec · ±{{cells}} cells |
| `sequencer.sequences.title` | Mijn sequences | My sequences |
| `sequencer.sequences.new` | Nieuwe sequence | New sequence |
| `sequencer.sequences.rename` | Naam wijzigen | Rename |
| `sequencer.sequences.duplicate` | Dupliceren | Duplicate |
| `sequencer.sequences.delete` | Verwijderen | Delete |
| `sequencer.sequences.deleteConfirm` | Weet je zeker dat je "{{name}}" wilt verwijderen? | Are you sure you want to delete "{{name}}"? |
| `sequencer.sequences.untitled` | Sequence {{number}} | Sequence {{number}} |
| `sequencer.sequences.copySuffix` |  (kopie) |  (copy) |
| `sequencer.sequences.namePlaceholder` | Naam van je sequence | Name of your sequence |
| `sequencer.sequences.untitledRhythm` | Ritme {{number}} | Rhythm {{number}} |
| `sequencer.sequences.untitledMelody` | Melodie {{number}} | Melody {{number}} |
| `sequencer.studio.addSequence` | Sequence toevoegen | Add sequence |
| `sequencer.studio.editPattern` | Patroon bewerken | Edit pattern |
| `sequencer.studio.closeTab` | Sequencer sluiten | Close sequencer |
| `sequencer.studio.libraryHeading` | Sequences | Sequences |
| `sequencer.studio.deleteWithClips` | Deze sequence staat nog op de montagelijn. Verwijderen haalt ook die blokken weg. | This sequence is still on the timeline. Deleting it also removes those blocks. |
| `sequencer.studio.playsSequence` | Speelt deze sequence (loopt rond) | Plays this sequence (loops) |
| `sequencer.studio.firstRunHint` | Zo maak je een ritme of een melodie. | This is how you make a rhythm or a melody. |
| `sequencer.studio.done` | Klaar | Done |
| `sequencer.studio.savedToast` | {{name}} staat in je bibliotheek. | {{name}} is in your library. |
| `sequencer.studio.emptyDiscarded` | Er stond nog niets in, dus er is niets bewaard. | It was still empty, so nothing was saved. |
| `sequencer.studio.chooseTitle` | Wat wil je maken? | What do you want to make? |
| `sequencer.studio.chooseRhythmText` | Een beat met geluiden uit je bibliotheek. | A beat with sounds from your library. |
| `sequencer.studio.chooseMelodyText` | Een melodie met tonen die altijd mooi klinken. | A melody with notes that always sound good. |
| `sequencer.studio.chooseHint` | Je kiest één keer. Wil je daarna het andere? Maak dan een nieuwe sequence. | You choose once. Want the other one later? Make a new sequence. |
| `sequencer.studio.emptyHint` | Klik in de vakjes. Een lege sequence wordt niet bewaard. | Click the boxes. An empty sequence is not saved. |

## about

| Sleutel | NL | EN |
|---|---|---|
| `about.hero.title` | Over SoundScout | About SoundScout |
| `about.hero.intro` | Deze pagina vertelt wie het maakt, waarom het bestaat en hoe je iemand bereikt als er iets misgaat. | This page tells you who makes it, why it exists, and how to reach someone when something goes wrong. |
| `about.maker.title` | Wie maakt SoundScout | Who makes SoundScout |
| `about.maker.lead` | Ik train docenten in muziek, technologie en AI, en bouw de tools waarmee ze het in hun eigen klas kunnen doen. SoundScout is daarvan de grootste. | I train teachers in music, technology and AI, and I build the tools that let them do it in their own classroom. SoundScout is the biggest of those. |
| `about.maker.body` | Ik ben Bert van Uffelen. Ik sta zelf voor de klas, ik leid docenten op, en ik onderzoek wat technologie en AI betekenen voor het muziekonderwijs. SoundScout bouw en onderhoud ik zelf — er zit geen bedrijf, geen redactie en geen investeerder tussen. Dat betekent ook dat je bij problemen bij één iemand terechtkomt, en dat ben ik. | I am Bert van Uffelen. I teach, I train teachers, and I research what technology and AI mean for music education. I build and maintain SoundScout myself — there is no company, no editorial team and no investor in between. It also means that when something breaks, you reach one person, and that person is me. |
| `about.why.title` | Waarom SoundScout bestaat | Why SoundScout exists |
| `about.why.body1` | Componeren staat in de kerndoelen, maar valt in de praktijk vaak weg. Niet omdat leerkrachten het onbelangrijk vinden, maar omdat de drempel hoog is: je hebt instrumenten nodig, muzikale voorkennis, of software die voor volwassen muzikanten is gemaakt en waar je een halve les mee kwijt bent voor er één noot klinkt. | Composing is part of the curriculum, but in practice it often falls away. Not because teachers think it does not matter, but because the threshold is high: you need instruments, musical background knowledge, or software built for adult musicians that eats half a lesson before a single note sounds. |
| `about.why.body2` | SoundScout haalt die drempel weg. Leerlingen verzamelen geluiden, slepen ze op een tijdlijn en horen meteen wat ze maken. Geen account, geen installatie, geen muzikale voorkennis. De leerkracht deelt een code en begeleidt het creatieve proces — de app doet het muzikale werk. | SoundScout removes that threshold. Pupils collect sounds, drag them onto a timeline and hear straight away what they are making. No account, no installation, no musical background needed. The teacher shares a code and guides the creative process — the app does the musical work. |
| `about.origin.title` | Hoe het begon | How it started |
| `about.origin.body` | De eerste versie van SoundScout maakte ik jaren geleden in Flash, voor mijn eigen lessen. Toen browsers Flash uitfaseerden verdween hij, terwijl leerlingen er juist enthousiast mee werkten. In 2025 ben ik hem helemaal opnieuw gaan bouwen op moderne webtechniek — dezelfde bedoeling, maar nu op elke Chromebook, iPad en digibord, en met alles wat ik sindsdien over lesgeven heb geleerd erin verwerkt. | I built the first version of SoundScout years ago in Flash, for my own lessons. When browsers phased Flash out it disappeared, just as pupils were getting the most out of it. In 2025 I rebuilt it from scratch on modern web technology — same intention, but now on every Chromebook, iPad and interactive whiteboard, with everything I have learned about teaching since then built in. |
| `about.cost.title` | Wat het kost | What it costs |
| `about.cost.body` | De basis blijft gratis. Een docent maakt kosteloos een account aan, zet klassen en opdrachten klaar en laat leerlingen werken en inleveren — zonder betaalmuur, zonder proefperiode en zonder advertenties. Leerlingen hebben helemaal geen account nodig. Als er later een aanvullende, betaalde vorm bij komt, blijft alles wat je nu gebruikt beschikbaar. | The basics stay free. A teacher creates an account at no cost, sets up classes and assignments and lets pupils work and hand in — no paywall, no trial period and no advertising. Pupils need no account at all. If a paid addition arrives later, everything you use today remains available. |
| `about.contact.title` | Contact | Contact |
| `about.contact.body` | Loopt er iets vast, klopt er iets niet, of wil je meedenken over hoe SoundScout in jouw les past? Laat het weten. Vragen van leerkrachten sturen dit project sterker dan wat ik zelf bedenk. | Something stuck, something wrong, or an idea about how SoundScout could fit your lessons? Let me know. Questions from teachers shape this project more than anything I come up with on my own. |
| `about.contact.emailLabel` | E-mail | Email |
| `about.contact.linkedinLabel` | LinkedIn | LinkedIn |
| `about.contact.siteLabel` | Mijn website | My website |
| `about.contact.formHint` | Liever geen e-mail? Gebruik het formulier — dan komt je bericht met de technische gegevens erbij binnen, wat zoeken bij een storing veel sneller maakt. | Rather not email? Use the form — your message arrives with the technical details attached, which makes tracking down a fault far quicker. |
| `about.contact.formButton` | Bericht sturen | Send a message |
| `about.contact.responseTime` | Ik lees alle berichten zelf. Op schooldagen reageer ik meestal binnen twee werkdagen; loop je met een klas vast, zet dan "spoed" in het onderwerp. | I read every message myself. On school days I usually reply within two working days; if you are stuck with a class, put "urgent" in the subject line. |
| `about.colofon.title` | Colofon | Colophon |
| `about.colofon.responsibleLabel` | Verantwoordelijk voor deze site | Responsible for this site |
| `about.colofon.responsibleValue` | Bert van Uffelen | Bert van Uffelen |
| `about.colofon.companyLabel` | Ingeschreven als | Registered as |
| `about.colofon.kvkLabel` | KvK-nummer | Chamber of Commerce no. |
| `about.colofon.contactLabel` | Contact | Contact |
| `about.colofon.privacyText` | SoundScout is met privacy in het ontwerp gebouwd: geen leerling-accounts, geen tracking en geen advertenties. Lees hoe we met gegevens omgaan in de <privacy>privacyverklaring</privacy>. | SoundScout is built with privacy by design: no pupil accounts, no tracking and no advertising. Read how we handle data in the <privacy>privacy statement</privacy>. |
| `about.credits.title` | Geluiden en bronnen | Sounds and credits |
| `about.credits.intro` | Een deel van de geluiden in SoundScout komt van <freesound>Freesound</freesound> en is gemaakt door anderen. Hun licenties vragen om naamsvermelding, en die staat hieronder. | Some of the sounds in SoundScout come from <freesound>Freesound</freesound> and were made by other people. Their licences require attribution, and that attribution is listed below. |
| `about.credits.themeToggle` | Thema {{theme}} — {{count}} geluiden | Theme {{theme}} — {{count}} sounds |
| `about.footer.app` | Naar de app | Go to the app |
| `about.meta.title` | Over SoundScout — wie het maakt, waarom het bestaat en hoe je contact opneemt | About SoundScout — who makes it, why it exists and how to get in touch |

## members

| Sleutel | NL | EN |
|---|---|---|
| `members.notActive` | Jouw code is niet meer actief. Vraag je docent om een nieuwe. | Your code is no longer active. Ask your teacher for a new one. |
| `members.hello` | Hoi {{name}}! | Hi {{name}}! |
| `members.continueLatest` | Verder met je laatste soundscape | Continue with your latest soundscape |
| `members.errors.generate` | Kon de leerlingcodes niet maken | Could not create the student codes |
| `members.errors.generic` | Dat lukte niet. Probeer het opnieuw. | That didn't work. Please try again. |
| `members.teacher.title` | Leerlingcodes | Student codes |
| `members.teacher.intro` | Elk kind krijgt een eigen code voor dit schooljaar. Daarmee werkt het op elk apparaat verder, altijd met dezelfde schuilnaam. Schrijf de echte naam alleen op het papieren kaartje. | Each child gets their own code for this school year. With it they can keep working on any device, always with the same nickname. Write the real name only on the paper card. |
| `members.teacher.count` | Aantal | Number |
| `members.teacher.make` | Maak codes | Create codes |
| `members.teacher.print` | Print kaartjes | Print cards |
| `members.teacher.extend` | Bewaar voor volgend jaar | Keep for next year |
| `members.teacher.extended` | Alle codes zijn een jaar verlengd. | All codes have been extended by a year. |
| `members.teacher.empty` | Nog geen leerlingcodes. | No student codes yet. |
| `members.teacher.code` | Code | Code |
| `members.teacher.pseudonym` | Schuilnaam | Nickname |
| `members.teacher.activity` | Laatst actief | Last active |
| `members.teacher.submissions` | Ingeleverd | Handed in |
| `members.teacher.never` | nog niet | not yet |
| `members.teacher.replace` | Nieuwe code | New code |
| `members.teacher.replaceConfirm` | Deze leerling krijgt een nieuwe code. De oude werkt dan niet meer; schuilnaam en werk blijven. | This student gets a new code. The old one stops working; nickname and work stay. |
| `members.teacher.deactivate` | Zet uit | Turn off |
| `members.teacher.activate` | Zet aan | Turn on |
| `members.teacher.inactive` | uit | off |
| `members.teacher.expires` | Geldig tot {{date}} | Valid until {{date}} |
| `members.teacher.printTitle` | Leerlingcodes {{className}} | Student codes {{className}} |
| `members.teacher.printHow` | Ga naar soundscout.nl, kies "Ik heb een code" en typ je code. | Go to soundscout.nl, choose "I have a code" and type your code. |
| `members.teacher.printName` | Naam: | Name: |

## luisterspiegel

| Sleutel | NL | EN |
|---|---|---|
| `luisterspiegel.title` | Luisterspiegel | Listening mirror |
| `luisterspiegel.text` | Zo ziet jouw soundscape eruit. | This is what your soundscape looks like. |
| `luisterspiegel.empty` | Je soundscape is nog leeg. | Your soundscape is still empty. |
| `luisterspiegel.done` | Gedaan | Done |
| `luisterspiegel.skipped` | Overgeslagen | Skipped |
| `luisterspiegel.part` | Deel {{n}} | Part {{n}} |
| `luisterspiegel.busiest` | drukst | busiest |
| `luisterspiegel.silent` | stil | silent |
| `luisterspiegel.mapLabel` | Vormkaart: {{count}} geluiden in 4 delen. | Form map: {{count}} sounds in 4 parts. |
| `luisterspiegel.mapLabelBusiest` | Deel {{part}} is het drukst. | Part {{part}} is the busiest. |
| `luisterspiegel.mapLabelSilent` | Deel {{part}} is stil. | Part {{part}} is silent. |
| `luisterspiegel.aSound` | een geluid | a sound |
| `luisterspiegel.answerYes` | Ja, zo wil ik het | Yes, that's how I want it |
| `luisterspiegel.answerChange` | Ik pas het aan | I'll change it |
| `luisterspiegel.otherQuestions` | Andere vragen | Other questions |
| `luisterspiegel.backToStudio` | Terug naar de studio | Back to the studio |
| `luisterspiegel.next` | Verder | Carry on |
| `luisterspiegel.skip` | Sla over | Skip |
| `luisterspiegel.questions.busyPeak1` | Deel {{part}} is het drukst. Is dat ook het spannendste moment? | Part {{part}} is the busiest. Is it the most exciting moment too? |
| `luisterspiegel.questions.busyPeak2` | In deel {{part}} klinkt het meeste tegelijk. Hoor je elk geluid nog? | The most sounds play at once in part {{part}}. Can you still hear each one? |
| `luisterspiegel.questions.silence1` | In deel {{part}} is het stil. Wilde je dat zo? | Part {{part}} is silent. Is that what you wanted? |
| `luisterspiegel.questions.silence2` | Past de stilte in deel {{part}} bij je verhaal? | Does the silence in part {{part}} fit your story? |
| `luisterspiegel.questions.repeat1` | Je gebruikt {{sound}} vaker. Wil je dat dit geluid terugkomt? | You use {{sound}} more than once. Do you want this sound to come back? |
| `luisterspiegel.questions.repeat2` | {{sound}} komt terug. Past dat bij je soundscape? | {{sound}} comes back. Does that suit your soundscape? |
| `luisterspiegel.questions.noRepeat1` | Geen geluid komt terug. Klinkt je soundscape als één geheel? | No sound comes back. Does your soundscape sound like one whole piece? |
| `luisterspiegel.questions.fewSounds1` | Je koos weinig geluiden. Zijn dit de goede geluiden? | You chose only a few sounds. Are these the right ones? |
| `luisterspiegel.questions.manySounds1` | Je gebruikt veel geluiden. Hoor je het belangrijkste geluid goed? | You use lots of sounds. Can you hear the most important one clearly? |
| `luisterspiegel.questions.always1` | Luister naar het begin en het einde. Klinken ze zoals jij wilt? | Listen to the beginning and the end. Do they sound the way you want? |
| `luisterspiegel.questions.always2` | Kan een luisteraar horen waar jouw soundscape over gaat? | Can a listener hear what your soundscape is about? |

## vervormen

| Sleutel | NL | EN |
|---|---|---|
| `vervormen.title` | Vervormen | Transform |
| `vervormen.button` | Vervormen | Transform |
| `vervormen.close` | Sluiten | Close |
| `vervormen.columnSound` | Klank | Sound |
| `vervormen.columnShape` | Vervormen | Transform |
| `vervormen.newBadge` | nieuw | new |
| `vervormen.speed` | Snelheid | Speed |
| `vervormen.speedOption` | Snelheid {{label}} | Speed {{label}} |
| `vervormen.speedHint` | Sneller klinkt hoger en korter. | Faster sounds higher and shorter. |
| `vervormen.reverse` | Achterstevoren | Backwards |
| `vervormen.echo` | Echo | Echo |
| `vervormen.echoMuch` | Veel | Lots |
| `vervormen.off` | Uit | Off |
| `vervormen.filter` | Filter | Filter |
| `vervormen.filterDull` | Dof | Dull |
| `vervormen.filterSharp` | Scherp | Bright |
| `vervormen.filterOff` | Uit | Off |
| `vervormen.filterDullValue` | Dof {{value}} | Dull {{value}} |
| `vervormen.filterSharpValue` | Scherp {{value}} | Bright {{value}} |
| `vervormen.fadeNone` | Geen | None |
| `vervormen.fadeLong` | Lang | Long |
| `vervormen.seconds` | {{value}} s | {{value}} s |
| `vervormen.resetOne` | Terugzetten | Reset |
| `vervormen.resetAll` | Alles terugzetten | Reset everything |
| `vervormen.clipHasEffects` | vervormd | transformed |

## tempo

| Sleutel | NL | EN |
|---|---|---|
| `tempo.title` | Tempo | Tempo |
| `tempo.choose` | Kies het tempo | Choose the tempo |
| `tempo.slow` | Traag | Slow |
| `tempo.calm` | Rustig | Calm |
| `tempo.normal` | Normaal | Normal |
| `tempo.fast` | Snel | Fast |
| `tempo.buttonLabel` | Tempo: {{word}} ({{bpm}}) | Tempo: {{word}} ({{bpm}}) |
| `tempo.locked` | Tempo {{bpm}}: de opdracht bepaalt het tempo | Tempo {{bpm}}: set by the assignment |
| `tempo.overlap` | overlapt een ander geluid | overlaps another sound |

## unsavedWork

| Sleutel | NL | EN |
|---|---|---|
| `unsavedWork.title` | Je soundscape is nog niet bewaard | Your soundscape isn't saved yet |
| `unsavedWork.text` | Bewaar hem eerst in Mijn soundscapes, dan raak je niets kwijt. | Save it in My soundscapes first, so you don't lose anything. |
| `unsavedWork.saveFirst` | Eerst bewaren | Save first |
| `unsavedWork.discard` | Niet bewaren | Don't save |

## pwa

| Sleutel | NL | EN |
|---|---|---|
| `pwa.updateAvailable` | Er is een nieuwe versie van SoundScout. | A new version of SoundScout is ready. |
| `pwa.updateNow` | Vernieuwen | Refresh |
| `pwa.later` | Later | Later |

## admin

| Sleutel | NL | EN |
|---|---|---|
| `admin.title` | Beheer | Admin |
| `admin.brand` | SoundScout · Beheer | SoundScout · Admin |
| `admin.loading` | Laden… | Loading… |
| `admin.nav.label` | Beheer-onderdelen | Admin sections |
| `admin.nav.themes` | Thema's | Themes |
| `admin.nav.editor` | Editor | Editor |
| `admin.nav.import` | Importeren | Import |
| `admin.nav.stats` | Statistieken | Statistics |
| `admin.noAccess.title` | Geen toegang | No access |
| `admin.noAccess.body` | Dit deel van SoundScout is alleen voor beheerders. Je bent ingelogd als {{email}}. | This part of SoundScout is for administrators only. You are signed in as {{email}}. |
| `admin.noAccess.back` | Naar het docentendashboard | To the teacher dashboard |
| `admin.login.title` | Inloggen voor beheer | Sign in to admin |
| `admin.login.body` | Log in met je docentaccount. Alleen beheerders komen verder. | Sign in with your teacher account. Only administrators can continue. |
| `admin.backendMissing` | De beheer-database is nog niet ingericht (migratie 043). Je kunt thema's bekijken, bewerken en importeren, maar alleen in dit venster; download je werk als themapakket. | The admin database has not been set up yet (migration 043). You can view, edit and import themes, but only in this window; download your work as a theme pack. |
| `admin.fallbackNote` | Toegang via de e-maillijst (VITE_ADMIN_EMAILS) omdat migratie 043 nog niet gedraaid is. | Access through the e-mail list (VITE_ADMIN_EMAILS) because migration 043 has not been run yet. |
| `admin.status.draft` | Concept | Draft |
| `admin.status.published` | Gepubliceerd | Published |
| `admin.status.hidden` | Verborgen | Hidden |
| `admin.status.static` | Ingebouwd | Built in |
| `admin.themes.title` | Thema's | Themes |
| `admin.themes.subtitle` | Volgorde = volgorde in de themakiezer van leerlingen. | Order = order in the students' theme picker. |
| `admin.themes.empty` | Nog geen thema's. | No themes yet. |
| `admin.themes.summary` | {{season}} · {{locations}} plekken · {{sounds}} geluiden | {{season}} · {{locations}} places · {{sounds}} sounds |
| `admin.themes.yearRound` | Hele jaar | All year |
| `admin.themes.season` | {{from}} – {{until}} | {{from}} – {{until}} |
| `admin.themes.version` | v{{n}} | v{{n}} |
| `admin.themes.errors` | {{count}} fouten | {{count}} errors |
| `admin.themes.warnings` | {{count}} waarschuwingen | {{count}} warnings |
| `admin.themes.moveUp` | {{name}} omhoog | Move {{name}} up |
| `admin.themes.moveDown` | {{name}} omlaag | Move {{name}} down |
| `admin.themes.visible` | In de leerlingkiezers | In the student pickers |
| `admin.themes.visibleHelp` | Uit = alleen via link, opdracht of bewaarcode. | Off = only through a link, assignment or save code. |
| `admin.themes.hide` | Verbergen | Hide |
| `admin.themes.unhide` | Weer tonen | Show again |
| `admin.themes.openEditor` | Open in editor | Open in editor |
| `admin.themes.preview` | Bekijk als leerling | View as student |
| `admin.themes.publish` | Publiceren | Publish |
| `admin.themes.publishBlocked` | Los eerst {{count}} punten op | Fix {{count}} issues first |
| `admin.themes.noDraft` | Geen nieuw concept om te publiceren | No new draft to publish |
| `admin.themes.rollback` | Vorige versie | Previous version |
| `admin.themes.rollbackTo` | Terug naar v{{n}} | Back to v{{n}} |
| `admin.themes.staticNote` | Ingebouwd in de app (public/themes). Open het in de editor en bewaar een concept om het hier te beheren. | Built into the app (public/themes). Open it in the editor and save a draft to manage it here. |
| `admin.themes.versions` | Versies | Versions |
| `admin.themes.versionLive` | live | live |
| `admin.themes.versionDraft` | concept | draft |
| `admin.themes.versionOld` | eerder gepubliceerd | published earlier |
| `admin.themes.seasonFrom` | Zichtbaar van (MM-DD) | Visible from (MM-DD) |
| `admin.themes.seasonUntil` | tot en met (MM-DD) | until (MM-DD) |
| `admin.themes.seasonSave` | Seizoen bewaren | Save season |
| `admin.themes.seasonClear` | Hele jaar | All year |
| `admin.themes.seasonInvalid` | Vul beide datums in als MM-DD, of laat ze allebei leeg. | Enter both dates as MM-DD, or leave both empty. |
| `admin.themes.checks` | Automatische controles | Automatic checks |
| `admin.themes.allGood` | Alles in orde | All good |
| `admin.themes.refresh` | Vernieuwen | Refresh |
| `admin.themes.loadError` | Thema's niet geladen: {{message}} | Themes not loaded: {{message}} |
| `admin.themes.import` | Themapakket importeren | Import theme pack |
| `admin.confirm.publishTitle` | Publiceren? | Publish? |
| `admin.confirm.publishBody` | Versie {{version}} van {{name}} gaat live voor alle leerlingen. Een gepubliceerde versie verandert nooit meer; een correctie wordt een nieuwe versie. | Version {{version}} of {{name}} goes live for all students. A published version never changes again; a correction becomes a new version. |
| `admin.confirm.publish` | Publiceren | Publish |
| `admin.confirm.rollbackTitle` | Terug naar een vorige versie? | Go back to a previous version? |
| `admin.confirm.rollbackBody` | {{name}} gaat terug naar versie {{version}}. De nieuwere versie blijft bewaard. | {{name}} goes back to version {{version}}. The newer version is kept. |
| `admin.confirm.rollback` | Terugzetten | Roll back |
| `admin.confirm.cancel` | Annuleren | Cancel |
| `admin.errors.rateLimit` | Even wachten: te veel publicaties in korte tijd. | Please wait: too many publications in a short time. |
| `admin.errors.forbidden` | Geweigerd door de database: je account is geen beheerder. | Refused by the database: your account is not an administrator. |
| `admin.errors.invalid` | De database weigert deze versie: {{message}} | The database refuses this version: {{message}} |
| `admin.errors.generic` | Er ging iets mis: {{message}} | Something went wrong: {{message}} |
| `admin.editor.title` | Editor · {{name}} | Editor · {{name}} |
| `admin.editor.chooseTheme` | Kies eerst een thema bij Thema's, of importeer een themapakket. | First choose a theme under Themes, or import a theme pack. |
| `admin.editor.draftNote` | Concept — wijzigingen staan pas live na publiceren. | Draft — changes go live only after publishing. |
| `admin.editor.tabs.label` | Onderdelen van de editor | Editor sections |
| `admin.editor.tabs.hotspots` | Hotspots & geluiden | Hotspots & sounds |
| `admin.editor.tabs.map` | Kaart | Map |
| `admin.editor.tabs.images` | Beelden | Images |
| `admin.editor.tabs.texts` | Teksten | Texts |
| `admin.editor.locations` | Locaties | Locations |
| `admin.editor.save` | Concept bewaren | Save draft |
| `admin.editor.saving` | Bewaren… | Saving… |
| `admin.editor.saved` | Concept bewaard als v{{version}} | Draft saved as v{{version}} |
| `admin.editor.download` | Download als themapakket | Download as theme pack |
| `admin.editor.downloading` | Pakket maken… | Building pack… |
| `admin.editor.localOnly` | Niet verbonden met de beheer-database: dit concept staat alleen in dit venster. Download het als themapakket om het te bewaren. | Not connected to the admin database: this draft exists only in this window. Download it as a theme pack to keep it. |
| `admin.editor.unsaved` | Niet bewaarde wijzigingen | Unsaved changes |
| `admin.editor.publish` | Publiceren | Publish |
| `admin.editor.publishNeedsSave` | Bewaar eerst het concept | Save the draft first |
| `admin.editor.publishBlocked` | Los eerst {{count}} punten op | Fix {{count}} issues first |
| `admin.editor.published` | Versie {{version}} is gepubliceerd | Version {{version}} is published |
| `admin.editor.preview` | Bekijk als leerling | View as student |
| `admin.editor.previewNeedsSave` | Bewaar eerst het concept: nieuwe bestanden staan nog alleen op deze computer. | Save the draft first: new files are still only on this computer. |
| `admin.editor.safeZoneHint` | Sleep een hotspot, of kies hem en gebruik de pijltjestoetsen. Rood = buiten de veilige zone (daar staan knoppen) of te dicht bij een andere. | Drag a hotspot, or select it and use the arrow keys. Red = outside the safe zone (buttons sit there) or too close to another. |
| `admin.editor.hotspotLabel` | Hotspot {{name}}, x {{x}} %, y {{y}} % | Hotspot {{name}}, x {{x}} %, y {{y}} % |
| `admin.editor.sounds` | Geluiden op deze plek | Sounds at this place |
| `admin.editor.addSound` | Geluid toevoegen | Add sound |
| `admin.editor.listen` | Luister naar {{name}} | Listen to {{name}} |
| `admin.editor.removeHotspot` | Hotspot verwijderen | Remove hotspot |
| `admin.editor.removeSound` | Geluid verwijderen | Remove sound |
| `admin.editor.addHotspot` | Extra hotspot voor dit geluid | Extra hotspot for this sound |
| `admin.editor.selectHint` | Kies een hotspot om het geluid aan te passen. | Select a hotspot to edit its sound. |
| `admin.editor.kind` | Soort | Type |
| `admin.editor.icon` | Icoon | Icon |
| `admin.editor.color` | Kleur | Colour |
| `admin.editor.position` | x {{x}} % · y {{y}} % | x {{x}} % · y {{y}} % |
| `admin.editor.mapHint` | Sleep een locatie naar de juiste plek op de plattegrond. | Drag a location to the right spot on the map. |
| `admin.editor.markerLabel` | Locatie {{name}} op de kaart, x {{x}} %, y {{y}} % | Location {{name}} on the map, x {{x}} %, y {{y}} % |
| `admin.editor.issuesTitle` | Controles ({{errors}} fouten, {{warnings}} waarschuwingen) | Checks ({{errors}} errors, {{warnings}} warnings) |
| `admin.editor.noIssues` | Geen fouten of waarschuwingen. | No errors or warnings. |
| `admin.editor.credit` | Bron en licentie | Source and licence |
| `admin.editor.creditRequired` | Verplicht voor nieuwe bestanden, voordat je kunt publiceren. | Required for new files before you can publish. |
| `admin.soundForm.title` | Nieuw geluid | New sound |
| `admin.soundForm.duration` | Gemeten duur: {{seconds}} s | Measured length: {{seconds}} s |
| `admin.soundForm.kind` | Soort | Type |
| `admin.soundForm.kindSfx` | Geluidseffect (2–8 s) | Sound effect (2–8 s) |
| `admin.soundForm.kindLoop` | Muziekloop (exact 8,0 s) | Music loop (exactly 8.0 s) |
| `admin.soundForm.nameNl` | Naam (NL) | Name (NL) |
| `admin.soundForm.nameEn` | Naam (EN) | Name (EN) |
| `admin.soundForm.icon` | Icoon (Lucide-naam, bv. Bird) | Icon (Lucide name, e.g. Bird) |
| `admin.soundForm.color` | Kleur | Colour |
| `admin.soundForm.source` | Bron (bv. freesound, eigen opname, gegenereerd) | Source (e.g. freesound, own recording, generated) |
| `admin.soundForm.author` | Maker | Author |
| `admin.soundForm.licence` | Licentie (bv. CC0, CC BY 4.0) | Licence (e.g. CC0, CC BY 4.0) |
| `admin.soundForm.licenceUrl` | URL van bron of licentie | URL of source or licence |
| `admin.soundForm.prompt` | Prompt of job-id (als gegenereerd) | Prompt or job id (if generated) |
| `admin.soundForm.add` | Toevoegen | Add |
| `admin.soundForm.cancel` | Annuleren | Cancel |
| `admin.soundForm.undecodable` | Dit bestand kan niet als geluid worden gelezen. | This file cannot be read as a sound. |
| `admin.soundForm.tooLarge` | Dit bestand is groter dan 5 MB. | This file is larger than 5 MB. |
| `admin.soundForm.notAudio` | Kies een geluidsbestand (mp3, m4a, ogg of wav). | Choose a sound file (mp3, m4a, ogg or wav). |
| `admin.images.mapImage` | Plattegrond ({{lang}}) | Map ({{lang}}) |
| `admin.images.sizeOk` | Exact 1920×1080 | Exactly 1920×1080 |
| `admin.images.sizeBad` | {{width}}×{{height}} — moet 1920×1080 zijn | {{width}}×{{height}} — must be 1920×1080 |
| `admin.images.sizeUnknown` | Maat nog onbekend | Size not known yet |
| `admin.images.replace` | Beeld vervangen | Replace image |
| `admin.images.newFile` | Nieuw bestand (nog niet bewaard) | New file (not saved yet) |
| `admin.images.notImage` | Kies een beeld (jpg, png, webp of avif). | Choose an image (jpg, png, webp or avif). |
| `admin.images.noReencode` | Het dashboard meldt de maat, het snijdt of comprimeert niets. | The dashboard reports the size; it never crops or compresses. |
| `admin.images.titleImage` | Titelbeeld (zonder letters) | Title image (no lettering) |
| `admin.images.noTitleImage` | Nog geen titelbeeld. Bij het kiezen staat de plattegrond. | No title image yet. The map is shown when choosing a theme. |
| `admin.images.choose` | Beeld kiezen | Choose image |
| `admin.texts.intro` | Nederlands is verplicht; een ontbrekende vertaling valt terug op het Nederlands. | Dutch is required; a missing translation falls back to Dutch. |
| `admin.texts.field` | Tekst | Text |
| `admin.texts.missing` | ontbreekt | missing |
| `admin.texts.themeName` | Themanaam | Theme name |
| `admin.texts.themeDescription` | Themabeschrijving | Theme description |
| `admin.texts.locationName` | {{name}} — naam | {{name}} — name |
| `admin.texts.locationDescription` | {{name}} — beschrijving | {{name}} — description |
| `admin.texts.sampleName` | Geluid {{id}} | Sound {{id}} |
| `admin.import.title` | Themapakket importeren | Import theme pack |
| `admin.import.body` | Een .sspack (zip) of een map met manifest.json, de beelden en geluiden en credits.json. Het dashboard controleert alles zelf opnieuw; het rapport uit het pakket wordt alleen getoond. | A .sspack (zip) or a folder with manifest.json, the images and sounds, and credits.json. The dashboard re-runs every check itself; the pack's own report is only displayed. |
| `admin.import.chooseZip` | Kies een .sspack of .zip | Choose a .sspack or .zip |
| `admin.import.chooseFolder` | Kies een map | Choose a folder |
| `admin.import.reading` | Pakket controleren… | Checking pack… |
| `admin.import.reportTitle` | Controlerapport | Check report |
| `admin.import.packReport` | Rapport uit het pakket (alleen ter info) | Report from the pack (for information only) |
| `admin.import.createDraft` | Maak concept | Create draft |
| `admin.import.createDraftWithErrors` | Maak toch een concept (fouten oplossen in de editor) | Create a draft anyway (fix errors in the editor) |
| `admin.import.created` | Concept {{id}} aangemaakt | Draft {{id}} created |
| `admin.import.summary` | {{files}} bestanden · {{errors}} fouten · {{warnings}} waarschuwingen | {{files}} files · {{errors}} errors · {{warnings}} warnings |
| `admin.import.ok` | Geen fouten | No errors |
| `admin.import.unreadable` | Geen geldig pakket: {{message}} | Not a valid pack: {{message}} |
| `admin.import.exists` | Thema {{id}} bestaat al; het pakket wordt een nieuwe conceptversie. | Theme {{id}} already exists; the pack becomes a new draft version. |
| `admin.preview.banner` | Voorbeeld van een concept — alleen in dit tabblad | Preview of a draft — this tab only |
| `admin.preview.stop` | Voorbeeld stoppen | Stop preview |
| `admin.preview.back` | Terug naar beheer | Back to admin |
| `admin.editorBanner.text` | Deze editor is vervangen door het beheerdashboard. Dit oude gereedschap blijft voorlopig werken. | This editor has been replaced by the admin dashboard. This old tool keeps working for now. |
| `admin.editorBanner.link` | Naar /beheer | To /beheer |
| `admin.rules.duplicate-id` | Dubbele id | Duplicate id |
| `admin.rules.hotspot-unknown-sample` | Hotspot zonder bestaand geluid | Hotspot without an existing sound |
| `admin.rules.hotspot-location-mismatch` | Hotspot op een andere plek dan zijn geluid | Hotspot in a different place than its sound |
| `admin.rules.map-unknown-location` | Kaartpositie voor onbekende locatie | Map position for an unknown location |
| `admin.rules.location-without-position` | Locatie staat niet op de kaart | Location is not on the map |
| `admin.rules.missing-nl-text` | Nederlandse tekst ontbreekt | Dutch text missing |
| `admin.rules.missing-translation` | Vertaling ontbreekt | Translation missing |
| `admin.rules.hotspot-safe-zone` | Hotspot buiten de veilige zone | Hotspot outside the safe zone |
| `admin.rules.hotspot-spacing` | Hotspots te dicht bij elkaar | Hotspots too close together |
| `admin.rules.marker-spacing` | Kaartmarkers te dicht bij elkaar | Map markers too close together |
| `admin.rules.sample-duration` | Verkeerde geluidsduur | Wrong sound length |
| `admin.rules.sample-without-hotspot` | Geluid zonder hotspot | Sound without a hotspot |
| `admin.rules.sample-multiple-hotspots` | Geluid met meerdere hotspots | Sound with several hotspots |
| `admin.rules.pack-no-manifest` | Geen manifest.json in het pakket | No manifest.json in the pack |
| `admin.rules.pack-bad-json` | Bestand is geen geldige JSON | File is not valid JSON |
| `admin.rules.pack-schema` | Manifest voldoet niet aan het schema | Manifest does not match the schema |
| `admin.rules.pack-asset-base` | assetBase hoort niet in een pakket | assetBase does not belong in a pack |
| `admin.rules.pack-external-file` | Bestand buiten het pakket (niet te controleren) | File outside the pack (cannot be checked) |
| `admin.rules.pack-missing-file` | Bestand ontbreekt | File missing |
| `admin.rules.pack-format` | Verkeerd bestandsformaat | Wrong file format |
| `admin.rules.pack-extension` | Extensie past niet bij de inhoud | Extension does not match the content |
| `admin.rules.pack-unused-file` | Geluid in het pakket dat niet gebruikt wordt | Sound in the pack that is not used |
| `admin.rules.file-too-large` | Bestand groter dan 5 MB | File larger than 5 MB |
| `admin.rules.file-large` | Groot bestand | Large file |
| `admin.rules.image-size` | Beeld niet exact 1920×1080 | Image not exactly 1920×1080 |
| `admin.rules.image-size-unknown` | Beeldmaat niet te meten | Image size cannot be measured |
| `admin.rules.audio-undecodable` | Geluid niet te decoderen | Sound cannot be decoded |
| `admin.rules.audio-duration-mismatch` | Opgegeven duur klopt niet (gemeten duur gebruikt) | Declared length is wrong (measured length used) |
| `admin.rules.credit-missing` | Bron of licentie ontbreekt | Source or licence missing |
| `admin.rules.credit-licence` | Licentie niet toegestaan (NC/ND) | Licence not allowed (NC/ND) |
| `admin.rules.credit-attribution` | CC BY vraagt maker en URL | CC BY needs author and URL |
| `admin.severity.error` | fout | error |
| `admin.severity.warning` | waarschuwing | warning |

## mobile

| Sleutel | NL | EN |
|---|---|---|
| `mobile.scene.wholeImage` | Hele plaat | Whole picture |
| `mobile.scene.zoomIn` | Groot | Zoom in |
| `mobile.scene.panHint` | Veeg om rond te kijken | Swipe to look around |
| `mobile.location.tapHint` | Tik op een cirkel in de plaat om een geluid te vangen. | Tap a circle in the picture to catch a sound. |
| `mobile.location.slotHint` | Tik op een vakje om te luisteren. | Tap a slot to listen. |
| `mobile.location.ejectSample` | {{name}} verwijderen | Remove {{name}} |
| `mobile.location.recorderCount` | Recorder {{count}}/{{total}} | Recorder {{count}}/{{total}} |
| `mobile.map.pickLocation` | Kies een locatie | Choose a location |
| `mobile.map.locationsButton` | {{count}} locaties | {{count}} locations |
| `mobile.map.listTitle` | Locaties | Locations |
| `mobile.map.close` | Sluiten | Close |
| `mobile.map.progress` | {{collected}} van {{total}} geluiden | {{collected}} of {{total}} sounds |
| `mobile.praatplaat.instructionShort` | Tik op jouw plek op de plaat | Tap your spot on the picture |
| `mobile.praatplaat.chosen` | Je plek is gekozen. Tik ergens anders om te wisselen. | Your spot is chosen. Tap somewhere else to change it. |
| `mobile.studio.allSounds` | Alle geluiden | All sounds |
| `mobile.studio.sounds` | Geluiden | Sounds |
| `mobile.studio.soundsCount` | {{count}} geluiden | {{count}} sounds |
| `mobile.studio.tapTrackHint` | Tik op een spoor om {{name}} neer te zetten | Tap a track to place {{name}} |
| `mobile.studio.sheetHint` | Tik op een geluid en daarna op een spoor. Slepen kan ook. | Tap a sound, then tap a track. Dragging works too. |
| `mobile.studio.emptyHint` | Tik op een geluid en daarna op een spoor | Tap a sound, then tap a track |
| `mobile.studio.stopPlacing` | Klaar met neerzetten | Done placing |
| `mobile.studio.more` | Meer | More |
| `mobile.studio.menuTitle` | Tijdlijn | Timeline |
| `mobile.studio.longer` | 8 maten erbij | Add 8 bars |
| `mobile.studio.shorter` | 8 maten eraf | Remove 8 bars |
| `mobile.studio.measures` | {{maten}} maten | {{maten}} bars |
| `mobile.studio.collapseSounds` | Geluiden inklappen | Hide sounds |
| `mobile.studio.expandSounds` | Geluiden uitklappen | Show sounds |
| `mobile.studio.collapseImage` | Beeld inklappen | Hide picture |
| `mobile.studio.expandImage` | Beeld uitklappen | Show picture |
| `mobile.studio.enlargeImage` | Beeld groot | Large picture |
| `mobile.studio.editSound` | Aanpassen | Edit |
| `mobile.studio.toStageShort` | Podium | Stage |
| `mobile.studio.clipBar` | Clip bewerken | Edit clip |
| `mobile.studio.trim` | Inkorten | Trim |
| `mobile.studio.effects` | Vervormen | Effects |
| `mobile.studio.volume` | Volume | Volume |
| `mobile.studio.copy` | Kopie | Copy |
| `mobile.studio.copyLong` | Kopie maken | Make a copy |
| `mobile.studio.delete` | Weg | Remove |
| `mobile.studio.deleteLong` | Weghalen | Remove |
| `mobile.studio.label` | Naam geven | Name it |
| `mobile.studio.pattern` | Patroon bewerken | Edit pattern |
| `mobile.studio.closeClip` | Clip loslaten | Deselect clip |
| `mobile.studio.placed` | {{name}} staat op spoor {{track}} | {{name}} is on track {{track}} |
| `mobile.studio.noRoom` | Daar is geen plek. Tik op een ander stukje. | No room there. Tap another spot. |
| `mobile.sequencer.rotateTip` | Draai je telefoon: dan zie je het hele ritme. | Turn your phone to see the whole rhythm. |
| `mobile.sequencer.rotateTipMelody` | Draai je telefoon: dan zie je meer tellen. | Turn your phone to see more beats. |
| `mobile.sequencer.closeTip` | Tip sluiten | Close tip |
| `mobile.sequencer.page` | Tel {{from}}–{{to}} | Beats {{from}}–{{to}} |
| `mobile.sequencer.pages` | Welke tellen zie je | Which beats you see |
| `mobile.sequencer.more` | Meer | More |
| `mobile.sequencer.settings` | Instellingen voor {{name}} | Settings for {{name}} |
| `mobile.sequencer.emptyTrack` | Leeg spoor | Empty track |
| `mobile.sequencer.tapNameHint` | Tik op de naam van een geluid voor inkorten, volume en uitklinken of afkappen. | Tap the name of a sound to trim it, change the volume or choose ring out or cut off. |
| `mobile.sequencer.rename` | Naam wijzigen | Rename |
| `mobile.sequencer.length` | Lengte | Length |
| `mobile.sequencer.muted` | gedempt | muted |
| `mobile.fx.fadeHint` | Sleep de randen van de golf voor fade in en fade out. | Drag the edges of the wave for fade in and fade out. |
| `mobile.presentation.compliment` | Compliment | Compliment |
| `mobile.presentation.previous` | Vorige soundscape | Previous soundscape |
| `mobile.presentation.next` | Volgende soundscape | Next soundscape |
| `mobile.presentation.closePanel` | Paneel sluiten | Close panel |
| `mobile.presentation.feedbackTitle` | Feedback geven | Give feedback |
| `mobile.stage.enlarge` | Beeld vergroten | Enlarge image |
| `mobile.stage.scene` | Scène {{n}} | Scene {{n}} |
| `mobile.stage.swipeHint` | Veeg over het beeld om naar een andere scène te gaan | Swipe across the image to go to another scene |
