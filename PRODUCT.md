# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: the child, groep 5–8 (ages 8–12).**
  - Works in class on a school Chromebook, iPad or laptop, often without headphones.
  - Usually starts with a 4-digit class code from the teacher.
  - Job: find sounds that fit a picture or a story, arrange them into a soundscape, and present it.
  - Lower groups can use SoundScout with help; nothing is designed for them.
- **Secondary: the teacher.**
  - Either a class teacher without musical training, or a music specialist (vakleerkracht) who teaches many groups.
  - Job: pick a lesson, hand out a class code, then listen to, present and give feedback on the work, mostly on the classroom board.
- **When the two conflict, the child wins.** The teacher's flow must be quick, but the child's experience sets the bar.
- **Parents** only see shared listen links and the privacy promise.

## Product Purpose

SoundScout teaches children to compose. They:
- explore illustrated locations;
- collect curated sounds;
- build a soundscape on a beat-based timeline;
- present it to the class.

Teachers run it as a lesson through class codes and lesson cards.

Success means a class actually composes in a lesson and presents its work, and the teacher comes back for a second lesson.

SoundScout is free. It launched in the Netherlands on 27-10-2026 at soundscout.nl. It is made by one person, Bert van Uffelen: music teacher and pabo lecturer.

## Positioning

Children compose to a picture. They start from curated sounds chosen to fit a place or a story, not from recording, notes or generated music. The creative work is choosing and combining: which sounds belong to this place or this moment in the story.

Three things back this up:
- **A deliberate limit.** The six-sound bag is pedagogical: choosing is part of composing.
- **Class formats around the picture:**
  - the praatplaat (sound map): every child places a soundscape on one shared image;
  - the storyboard: music for a sequence of pictures;
  - presenting on the classroom board;
  - feedback from the teacher and from classmates.
- **Its own category.** It is not a simplified digital audio workstation (DAW) like GarageBand. Ideas that would push it that way were rejected: no microphone recording, no generative AI.

## Operating Context

- **The class flow:**
  1. The teacher picks a lesson card, or builds an assignment.
  2. A 4-digit class code goes up on the board.
  3. The children explore, collect sounds and compose.
  4. They hand in.
  5. The teacher presents the work on the board and gives feedback.
- **Classmate feedback:** each child can give anonymous stars to up to three classmates' soundscapes, on the teacher's feedback-card criteria.
- **Assignment types:** template, praatplaat (sound map), storyboard, free composing within a theme.
- **Codes:**
  - 4 digits: class code;
  - 6 characters: save code, to continue on another device;
  - 8 characters: listen and share links, and class albums.
- **Devices:**
  - Tablets, Chromebooks, laptops and classroom boards are the main student devices.
  - On a phone held upright, the studio shows a rotate prompt.
  - The landing page, the teacher pages and shared playback must work fully on a phone held upright.
- **Classroom reality:** school content filters, shared device trolleys, often no headphones.
- **What teachers check it against:**
  - Dutch kerndoelen;
  - in English: England's national curriculum and the US National Core Arts Standards.
- **Seasons:** themes follow the school year.

## Capabilities and Constraints

- **What the live product does:**
  - map and locations to explore;
  - a six-sound bag;
  - a studio with a timeline of up to 12 tracks;
  - clip trim, loop, volume, pitch, reverb and fades;
  - sections and a step sequencer;
  - a stage (podium) with MP3 and video export;
  - praatplaat, storyboard and class albums;
  - teacher dashboard with classes, lesson cards, assignment cards and feedback cards;
  - classmate feedback.
- **Languages:** Dutch (default) and English only. English is British English (decided).
- **Privacy by default:**
  - no student accounts;
  - no cookies, tracking, ads or third-party scripts;
  - a strict content security policy (CSP);
  - all data stays in the EU;
  - children's work is never indexed by search engines.
- **Names:**
  - Hand-ins through a class code use a generated alias.
  - The save and share dialogs have an optional name field, so a child *can* enter a name. No copy may claim full anonymity.
  - Decided for V2, not yet built: typed names are hidden by default on public share pages; names on class showcases are off by default.
- **Retention:**
  - class work: deleted one year (365 days) after the last activity;
  - loose save codes: deleted after 60 days.
- **Hosting:**
  - static files on Strato;
  - Supabase in the EU region;
  - V2 adds rich share previews from `deel.soundscout.nl`.
- **Not in the product (decided):**
  - microphone recording;
  - generative AI;
  - a blog;
  - learning-platform (LMS) or rostering integrations;
  - a public gallery;
  - leaderboards;
  - pupil profiles.
- **Business:**
  - free for individual teachers through 2027;
  - paid school licences come later;
  - pricing is not decided.
- **Markets (decided):**
  - Netherlands first, then the UK;
  - the US only through teachers who find it themselves, with no promotion and no district agreements.
- **Terminology:**
  - In children's copy the child's work is always "soundscape". No Dutch diminutives, minimal text, and the correct words even when they are hard for young children.
  - Teacher copy may say "compositie".
  - "Sequencer" for everyone.
  - "Praatplaat" in Dutch, "sound map" in English.
  - Fixed terms follow `docs/WOORDENLIJST.md`.

## Brand Commitments

- **Name and logo:** SoundScout. Logo files are in `public/images/overige/` (`logo-soundscout.svg`, `logo-soundscout-white.svg`).
- **Illustration world:**
  - every character is a robot;
  - no text inside images;
  - six fixed mascot robots: Finn, Bolt, Pip, Nova, Ziggy and Mossy;
  - the rules live in the `soundscout-afbeeldingen-generator` skill.
- **Explainer animations:** follow `docs/ANIMATIE-RICHTLIJNEN.md`.
- **Public face:** Bert, by name and photo, with his background as music teacher and pabo lecturer.

## Evidence on Hand

- **Real assets:**
  - three themes in code: `basis`, `winterspelen`, `piraten` (pirates is hidden);
  - four built-in lesson cards with static pages under `public/les/`;
  - three screen-recorded teacher videos, Dutch spoken;
  - explainer animations in `public/animaties/`;
  - the robot cast portraits.
- **Data:** anonymous daily usage counts in the `usage_stats` table.
- **Absent, and never to be invented:**
  - teacher testimonials or quotes;
  - school logos;
  - user numbers;
  - awards;
  - press coverage;
  - consented example class work.

  Until real items exist, proof slots stay empty or carry a clearly marked placeholder.

## Product Principles

1. **Sound first.** A child hears something within one tap; explanation comes after doing, not before.
2. **The limit is the lesson.** Six sounds, curated sets and a picture to compose for are pedagogy, not limitations to remove.
3. **The child decides, the teacher enables.** Teacher screens exist to get a class composing quickly and to make the work heard.
4. **Privacy is not a setting.** Every public surface starts without names, trackers or indexing, and copy only claims what the product does.
5. **One person must be able to run it.** Choose what keeps working without daily attention.

## Accessibility & Inclusion

- **Standard:** WCAG 2.2 AA.
- **Touch:** touch-first, with a minimum target size of 44px.
- **Motion:** respect `prefers-reduced-motion`; explainer animations then show a still final frame.
- **Classroom board:** readable from the back of the room.
- **Weak readers:** children's screens use minimal text, icons with labels, and sound as feedback.
- **No headphones:** a lesson must work without them.
