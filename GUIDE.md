# How to Build Lessons — Guide

## Project structure

```
website/
├── index.html              ← Home page (greets by name, lists all lessons)
├── dictionary.html         ← My Dictionary (personal word list, see "My Dictionary")
├── GUIDE.md                 ← This file
├── assets/
│   ├── style.css             ← All shared visual styles — don't touch unless redesigning
│   ├── lessons.js             ← All shared exercise logic — don't touch unless changing behaviour
│   └── dictionary.js          ← My Dictionary + the "+ Word" button on every page
└── lessons/
    ├── lesson-template.html   ← Blank class-lesson template — copy this for a new lesson
    ├── lesson-01.html          ← Lesson 1: site tour + placement test + 4 follow-up tabs
    ├── lesson-02.html          ← Lesson 2: reading & pronunciation (phonics: s a c n o p e)
    ├── lesson-03.html          ← Lesson 3: Starter "Welcome!" vocabulary (months, numbers, dates, colours) + phonics i · t
    ├── lesson-04.html          ← Lesson 4: "Colour Spell Race" warm-up game, a / an, the day + reading i · t
    ├── lesson-05.html          ← Lesson 5: "Remember Quiz Show" warm-up, s · a (from Lesson 2), Student's Book p. 8 (classroom)
    ├── lesson-06.html          ← Lesson 6: classroom language, numbers 20–100 + messages (Student's Book pp. 9–10), c · n (from Lesson 2)
    ├── lesson-07.html          ← Lesson 7: Welcome review (Student's Book p. 11)
    ├── lesson-08.html          ← Lesson 8: Unit 1 countries, nationalities, music website (Student's Book pp. 12–14)
    ├── lesson-09.html          ← Lesson 9: numbers & flags warm-up, question words, to be (Student's Book pp. 14–15), o · p (from Lesson 2), homework Workbook pp. 10–11
    ├── lesson-10.html          ← Lesson 10: Lesson 9 quiz show, football stars, Student's Book p. 16 (getting to know someone), e (from Lesson 2), homework Workbook p. 14, teacher-only notes
    ├── lesson-11.html          ← Lesson 11: adjectives + opposites, questionnaire (Student's Book p. 17); extras hidden until opened: memory game, Workbook pp. 12, 13, 15, Vocabulary Worksheet Unit 1, homework
    ├── lesson-12.html          ← Lesson 12: warm-up = Vocabulary Worksheet Unit 1 Tasks 5–7; Student’s Book p. 18 (dialogue 1.09, phrases for fluency, Who’s that?); extras hidden until opened: TB Warmer, Workbook p. 16 Ex. 4–6, record your dialogue
    ├── lesson-13.html          ← Lesson 13: warm-up = questions about the teacher’s photo + his picture; Student’s Book p. 19 (Becky’s vlog, being patient); Unit 1 Standard Test tab; extras hidden until opened: Worksheet Life Lessons (Being patient), Practice Extra Master it! (site version); Homework tab: patience diary
    ├── lesson-14.html          ← Lesson 14: End-of-term test 1 (Standard). Warm-up before the start (mood check + emoji quiz, `WARMUP` list in the page script), exit ticket under the results. Russian instructions → “Начать тест” starts a 40-min timer (`TEST_MINUTES` in the page script); no Check buttons, score badge or dictionary; results + “Show correct answers” only after everything is filled in and he presses “Завершить тест”, or when the teacher opens the extra `x-results` (extra `x-time` = no time limit)
    ├── lesson-15.html          ← Lesson 15: Starter review. Digraph tabs sh → ch (order from the teacher’s presentation «Диграфы часть 1», adapted for a 12-year-old; Russian line under every instruction; sentence clips slower, Kokoro speed 0.72), Student’s Book p. 4 tab (sections are extras hidden until opened), Homework = Workbook p. 4 (Ex. 1–5) + /ʃ/–/tʃ/ practice (story clips `l15-hw-story-N`)
    ├── lesson-16.html          ← Lesson 16: digraph tabs ph and ck — moved from Lesson 15; Homework = sh/ch/ph/ck practice (steps 1–6) + ordinal numbers (steps 7–12), easy → hard, existing clips only; each half ends with a celebration card (`assets/celebrate.js` + `.css`)
    ├── lesson-17.html          ← Lesson 17: digraph tabs th /θ/ (thumb), th /ð/ (father) and “All together” (gap-fill, dictation) + “Grammar: be & pronouns” (Student’s Book p. 6, always visible; from Lesson 16) + “Whose? & imperatives” (Own it! 1 Teacher’s Book p. 25 = Student’s Book p. 9; hidden extras: class rules, Grammar tutor p. 124, Workbook p. 6 Ex. 4–6) — moved from Lesson 15; Homework tab = tongue twisters `l15-twister-N` (moved from “All together”), this/that/these/those + my/mine with emoji picture scenes (👉 near / far, owner tag), imperative signs, months pronunciation (stress + record)
    ├── lesson-18.html          ← Lesson 1.1 (file stays lesson-18): Unit 1 “Friends and family” · Family members (Own it! 1 Teacher’s Book pp. 26–27 = Student’s Book pp. 10–11): tabs “Start it!” (Video 1.1) and “Family members” (Beth’s family tree, 1.01/1.02, sort male/female, Use it!, Explore it!); hidden extras: video questions, Vocabulary bank, Workbook p. 8
    ├── lesson-19.html          ← Lesson 1.2 “Meet the Kanneh-Masons family” (Own it! 1 Teacher’s Book p. 28 = Student’s Book p. 12): tabs “Warm-up” (Family & Music Quiz Show — family riddles, instrument names, real instrument sounds `audio/l19-inst-*.m4a` from Wikimedia Commons; TB Warmer music talk) and “Meet the Kanneh-Masons” (webpage + 1.03, Ex 1–6); hidden extras: ★★★ false sentences, Workbook p. 9, Flipped class Video 1.2 (`video/unit1-have-got.mp4`)
    ├── lesson-20.html          ← Lesson 1.3 “Have got and possessive ’s” (Own it! 1 Teacher’s Book p. 29 = Student’s Book p. 13): tabs “Warm-up” (Kanneh-Mason Memory Quiz + TB two-minute facts challenge with a timer), “have got” (Video 1.2, table with sentence clips `l20-t1…4`, Ex 1–3, 1.04) and “Possessive ’s” (table `l20-t5/6`, Ex 4–7); hidden extras per tab: Grammar tutor p. 125 (Ex 1 / Ex 3), Workbook p. 10 (Ex 1–3 / Ex 4–5), Finished? Unit 1 (Ex 2 / Ex 1), TB Grammar game (Beth’s family). Typed answers accept ’ and ' (small script at the top of the page scripts)
    ├── lesson-21.html          ← Lesson 1.4 “Possessive ’s and describing people” (Own it! 1 TB pp. 29–30 = SB pp. 13–14)
    ├── lesson-22.html          ← Lesson 1.5 “Have got: questions” (Own it! 1 Teacher’s Book p. 31 = Student’s Book p. 15): tabs “Warm-up” (Lesson 1.4 review + two truths one lie), “have got: questions” (table with clips `l22-t1…9`, Ex 1, Video 1.3, /h/ pronunciation made for the site — SB p. 118 not available), “This week’s quiz” (Ex 2 · 1.10 → `audio/lesson-22-1-10.m4a`; Ex 3), “Use it!” (Ex 4–6), Homework tab (site practice + Workbook p. 12 in the book); hidden extras: word order (x-l22-wo), Extend it! (x-l22-extend), Grammar game (x-l22-game). Typed answers accept ’ / ' and a missing final ?
    ├── lesson-23.html          ← Lesson 1.6 “Speaking: phoning a friend” (Own it! 1 Teacher’s Book p. 32 = Student’s Book p. 16): tabs “Warm-up” (Lesson 1.5 celebrity faces, TB Warmer ways to talk to friends, Class challenge), “Phoning a friend” (1.11 → `audio/lesson-23-1-11.m4a`, Ex 1–4, Video 1.4 → `video/unit1-video-1-4.mp4`, matching reactions), “Your phone call” (Plan / Speak / Check, Ex 5–7), Homework (TB: write a conversation + site practice); hidden extra: Speaking frames (x-l23-frames)
    ├── lesson-24.html          ← Lesson 1.7 “Writing: an informal email” (Own it! 1 Teacher’s Book p. 33 = Student’s Book p. 17): tabs “Warm-up” (act out the 1.6 homework conversation, start/end sort), “Javi’s email” (Ex 1–4), “Write your email” (Plan / Write / Check, Ex 5–7), Homework = Workbook p. 13 + Writing tutor p. 80 on the site; hidden extras: Writing frames (x-l24-frames), Flipped class twins facts (x-l24-twins). Pictures cropped from SB p. 17 / WB pp. 13, 80 in `images/unit1/`
    ├── images/                 ← Put lesson images here
    ├── audio/                  ← Put lesson audio files here
    │   └── words/               ← One short clip per sound button (see "Sound buttons")
    └── homework/
        ├── homework-template.html   ← Blank homework template — copy this for new homework
```

Each lesson has its own homework page, kept in a separate `homework/`
subfolder rather than being a section inside the lesson itself. The lesson
page links out to its homework page (and back), and the home page lists both.

There is no lesson number to set by hand anywhere in the JavaScript — every
page automatically saves its answers under its own file name, so lessons and
homework pages never mix up their saved answers.

---

## The student's name

The first time the site is opened (any page), a small window asks the student
to type his name (`assets/name.js`). Until he does, headers show neutral text.
To show the name somewhere, give the element the class `name-slot`:

```html
<h1 class="name-slot" data-with="Lesson 2: Hi, {name}!" data-without="Lesson 2">Lesson 2</h1>
```

He can change it later in the "Your name" box on the home page.

---

## Adding a new lesson (with its homework)

1. **Copy the lesson template.** Duplicate `lessons/lesson-template.html` and
   rename it `lessons/lesson-02.html` (always two digits: `02`, `03`, …).
2. **Copy the homework template.** Duplicate
   `lessons/homework/homework-template.html` and rename it
   `lessons/homework/homework-02.html`.
3. **Replace every `★` placeholder** in both files — title, headings,
   instructions, badges, answers. Update the `NUMBER` in file paths too:
   the lesson's "Go to homework" link and the homework's "Back to Lesson"
   link both need the real lesson number.
4. **Add a card on the home page.** Lessons sit in folders (`<details class="folder">`,
   one per unit: *Starter* = Lessons 1–17, *1. Friends and family* = from Lesson 18). From Unit 1 on, lessons are numbered by unit on the site (1.1, 1.2 …) while the files keep counting (lesson-18, lesson-19 …), so saved answers are not lost.
   Open `index.html`, find the comment `ADD NEW LESSON CARDS HERE` (in the newest
   folder; update its `folder-count`), and paste a copy of the `.lesson-card` block
   right below it (at the top of the list), updating the number, topic, tags,
   date, and both `href`s (lesson and homework). Newest lesson goes first —
   each new card pushes the earlier ones down, so the list always reads
   newest-to-oldest.
5. **Delete anything you don't need** — exercise blocks, embed slots, whole
   `<section class="step">` blocks. Copy a block to add more of the same type.

Card colours on the home page and step-number badges inside a page cycle
automatically — you never set a colour yourself. Homework pages use a violet
header instead of the navy-blue one, so it's visually obvious which mode you're in.

Timofey's site has its own look ("language explorer": navy/blue, rounded
cards, a floating score bar). It uses exactly the same class names as the
original site, so every exercise snippet below works unchanged.

Each lesson card shows small topic tags under its title (`.lesson-tags` >
`.lesson-tag` spans) — one per vocabulary/grammar focus of that lesson, e.g.
`comparatives`, `phrasal verbs`, `past simple`. Keep them short (1-3 words),
lowercase, and specific to what's actually taught.

---

## Exercise types

### Fill in the blanks

```html
<input class="blank" id="f1" data-answer="cat">
```

- `data-answer` is checked case-insensitively.
- More than one accepted answer: separate with `|` → `data-answer="cat|kitten"`
- Wrap the exercise in a card with a unique `id` and pass it to the buttons:
  `onclick="checkBlanks('ex-fill')"` / `onclick="resetBlanks('ex-fill')"`
- Every `<input>` needs its own unique `id` across the whole page.
- To highlight the word the student has to change (the adjective in brackets,
  the base form before an arrow), wrap it in `<span class="cue">happy</span>` —
  a yellow pill. Use it only for words that get transformed, not for emphasis.
- Inside a long sentence, don't put the word in brackets after the blank — it
  wraps to the next line and is hard to follow. Use the label form instead: the
  word sits on a small yellow label directly above the input box.

```html
<span class="cue-input">
  <span class="cue-lab">long</span>
  <input class="blank" id="qz1" data-answer="longer" placeholder="?">
</span>
```

  For the worked example, swap the `<input>` for `<span class="given">longer</span>`
  (a dashed green box, not editable).

### Two-speaker dialogue

```html
<div class="dialogue">
  <span class="dl-name">Daniel</span>
  <p class="dl-text ask">Which match is … ?</p>
  <span class="dl-name two">Andrea</span>
  <p class="dl-text">I don't know.</p>
</div>
```

Names become colour chips in their own column (`.two` = the second speaker, a
different colour). Add `ask` to the lines that contain the blanks — they get a
soft yellow background, so it's obvious at a glance which lines need answers.

### Multiple choice

```html
<div class="mc-options" data-correct="b">
  <label class="mc-option"><input type="radio" name="mc1" value="a"><span class="mc-bullet">A</span> dog</label>
  <label class="mc-option"><input type="radio" name="mc1" value="b"><span class="mc-bullet">B</span> cat</label>
</div>
```

- `data-correct` = the `value` of the right option.
- Use a different `name="mcX"` for every question on the page.
- `onclick="checkMC('ex-mc')"` / `onclick="resetMC('ex-mc')"`

### Matching

```html
<div class="match-item" data-pair="1" onclick="selectMatch(this,'ex-match-01')">word</div>
```

- Wrap each matching exercise in a container with a unique `id` starting with
  `ex-match` (e.g. `ex-match-01`, `ex-match-02`).
- Items on both sides with the same `data-pair` number are a correct pair.
- Shuffle the right-hand column order so pairs don't line up visually.
- The string inside `selectMatch(this,'…')` must match the container's `id`.
- When a pair is matched correctly, the right-hand item moves level with its
  partner so the pair sits side by side (`assets/matching.js`, loaded after
  `lessons.js` — the templates already include it).

### Word order (put the words in order)

```html
<div class="card" id="ex-wo-01">
  <div class="wo-line"><span class="num">1.</span><div class="wo-q" id="wo-01-1" data-answer="What’s your name ?"><span class="wo-tile">your</span><span class="wo-tile">name</span><span class="wo-tile">What’s</span><span class="wo-tile">?</span></div></div>
  <div class="btn-row">
    <button class="btn-primary" onclick="checkWordOrder('ex-wo-01')">Check ✓</button>
    <button class="btn-ghost" onclick="resetWordOrder('ex-wo-01')">Try again</button>
  </div>
</div>
```

- Write the tiles in jumbled order; `data-answer` is the correct sentence,
  words separated by single spaces (punctuation like `?` is its own tile).
- The student drags a word to move it, or taps a word and then taps where it goes.
- Needs `assets/wordorder.js` loaded after `lessons.js`. It saves the order
  and counts in the score badge. Example: Lesson 3, Homework Task 7.

### Sort into columns (drag words into a table)

```html
<div class="card" id="ex-sort">
  <div class="sc-bank" id="sc-01">
    <span class="sc-tile" data-col="an">actor</span><span class="sc-tile" data-col="a">hotel</span>
  </div>
  <div class="sc-cols">
    <div class="sc-col" data-col="a"><div class="sc-head">a</div>
      <div class="sc-drop"><span class="sc-tile given">city</span></div></div>
    <div class="sc-col" data-col="an"><div class="sc-head">an</div><div class="sc-drop"></div></div>
  </div>
  <button class="btn-primary" onclick="checkSort('ex-sort')">Check ✓</button>
  <button class="btn-ghost" onclick="resetSort('ex-sort')">Try again</button>
</div>
```

- Each word's `data-col` is the column it belongs in; `.given` = the example word.
- He drags a word into a column (or taps the word, then the column). Places save.
- Needs `assets/sortcols.js` loaded after `lessons.js`. Example: Lesson 4, Homework Task 1.

### Two columns (rule from Lesson 17 on)

Any list longer than 6 lines goes into two columns: wrap the items in
`<div class="two-col" style="--rows:6">` (rows = half the items, rounded up) and
add `col-top` to the first item of the right column. One column on phones.

### Word choice (inline buttons, e.g. take/give)

```html
<span class="word-choice" id="wc1" data-answer="take">
  <button class="word-choice-btn" onclick="selectWord(this)">take</button>
  <button class="word-choice-btn" onclick="selectWord(this)">give</button>
</span>
```

### Crossword (advanced)

A vocabulary-review crossword (see Lesson 1's "Remember the words?" step) uses
its own cell class, `.xw-blank`, instead of `.blank` — so its many single-letter
cells don't flood the main lesson score bar. Each cell is placed on a CSS grid
by coordinates:

```html
<div class="xw-grid" style="grid-template-columns:repeat(12,38px);grid-template-rows:repeat(16,38px)">
  <div class="xw-cell" style="grid-column:2;grid-row:8">
    <span class="xw-num">2</span>
    <input type="text" class="xw-blank" maxlength="1" id="xw-c1-r7" data-answer="O">
  </div>
  ...
</div>
```

- Cell ids must follow `xw-c{col}-r{row}` (0-indexed) — typing a letter
  auto-advances to the next cell below in that column.
- Add `xw-grey` to a cell's classes to highlight a "mystery word" row.
- Add `xw-given` (and swap the `<input>` for a plain `<span class="xw-letter">`)
  for a pre-filled example word.
- Check/reset with `checkBlanks('containerId','xw-blank')` /
  `resetBlanks('containerId','xw-blank')` — the extra second argument is what
  keeps crossword cells out of `checkAll()` and the sticky score bar.

Building the grid coordinates by hand is tedious and error-prone — this was
generated from a pixel analysis of the original workbook puzzle. Ask Claude
to build a new one from a photo or PDF of the puzzle rather than hand-placing
cells.

### Parts inside a lesson (tabs)

A long lesson can be split into named parts (e.g. *Let's remember* /
*Say it*). Big tabs under the header switch between them; only one part
is shown at a time, and each part has its own sticky chip nav and its own
step numbering starting from 1. The open tab is remembered per lesson.

```html
<nav class="parts">
  <div class="wrap">
    <button class="part-tab" data-part="part-remember" onclick="showPart('part-remember')">Let's remember</button>
    <button class="part-tab" data-part="part-say-it" onclick="showPart('part-say-it')">Say it</button>
  </div>
</nav>

<div class="lesson-part" id="part-remember">
  <nav class="chips"> …one chip per step in this part… </nav>
  <div class="wrap"> …<section class="step">…</section>… </div>
</div>
<div class="lesson-part" id="part-say-it"> …same again… </div>
```

- `data-part` and the `showPart('…')` argument must equal the part's `id`.
- Step / input ids still have to be unique across the whole page — use a
  different prefix per part (e.g. `s1…` in the first, `t1…` in the second).
- The score bar counts every part together.
- Homework can be a part too (Lesson 4 does this): give its tab the extra
  class `hw` so it turns lilac when open, and link to it from the home page
  with `lessons/lesson-NN.html#part-homework` instead of a separate
  `homework/homework-NN.html` file.

### Tap to underline (find the phrases in a text)

```html
<div class="card" id="ex-find">
  <p><span class="tap" data-key onclick="toggleTap(this)">Look!</span>
     <span class="tap" onclick="toggleTap(this)">Our team is playing.</span></p>
  <button onclick="checkTap('ex-find')">Check</button>
  <button onclick="resetTap('ex-find')">Try again</button>
</div>
```

- Every chunk the student can tap is a `.tap` span; the ones they should
  find carry `data-key`. Tapping underlines; checking marks green/red.
- Selections autosave; the container needs a unique `id`.

### Sound buttons (tap a word to hear it)

```html
<button class="say" data-say="sit">sit</button>
<button class="say say-big" data-say="sheep" aria-label="Listen"></button>
<button class="say sentence" data-say="Is it a cat?">Is it a cat?</button>
```

- Plays `lessons/audio/words/<name>.m4a`. The file name is the `data-say`
  text in lowercase, spaces and punctuation → `-`: *Is it a cat?* →
  `is-it-a-cat.m4a`. For long texts give the file a short name with
  `data-file="l02-stan-1"`.
- `say-big` is a round ▶ button with no text: use it when the word must stay
  hidden (listen-and-choose, dictation).
- **No file yet?** The button still works: the browser's own English voice
  reads the text (quality depends on the device). The clips in Lesson 2 were
  made with the Kokoro voice *af_bella* (American English); ask Claude to make clips for
  new words so they sound the same.
- Clips are shared, so a word recorded for one lesson works on every page.

### Record yourself

```html
<div class="rec"></div>
```

Turns into Record / Stop / ▶ My voice. The student reads aloud, then listens
to himself and compares with the sound buttons. Nothing is saved or sent
anywhere; the recording disappears when the page is closed. The browser asks
for microphone permission the first time.

### Pronunciation blocks (Lesson 2)

- `.sound-card` — big letter, IPA symbol, how to say it, words to repeat.
- `.trap` — orange "German trap" box (`<span class="trap-title">…</span>` + text).
- `.pairs` > `.pair` — minimal pairs (*ship* or *sheep*) with two sound buttons.
- `.blend` — letter tiles `s + a + t → sat` (`.tile`, `.tile.v` = vowel,
  `.tile.silent` = silent e).
- `.listen-q` — one row of a listen-and-choose or dictation exercise: a
  `say-big` button + `.mc-options` (or a `.blank`). Checked like normal
  multiple choice / fill-in.
- `.sort-row` — a word + word-choice buttons, e.g. `/s/` or `/z/`.
  Word-choice selections now save and come back on the next visit;
  reset with `resetWords('exercise-id')`.
- `.ipa` — use it around phonetic symbols so they show in a font that has them.

### Teacher-only notes

```html
<div class="teacher-only"><div class="to-label">👩‍🏫 Teacher only · Exercise 4</div>…</div>
```

Hidden on the student's page; shown only when the page is open inside
`teacher.html` (`sync.js` adds `html.watching`). Used in Lesson 10 for the
Teacher's Book notes, answers and the lesson plan. The CSS is in the page's
own `<style>` block. The text is still in the page source, so don't put
anything there the student must never see.

### Moving a task to another lesson (teacher view)

Every task in `teacher.html` has **➡ To another lesson…** next to **📚 Move to homework**.
The task disappears from its lesson and is copied into the chosen lesson (end of the
last normal tab, before Итог, with a "↪ from Lesson N" badge). **↩ Bring back** / **↩ Send back**
undoes it. Ids inside the copy get the prefix `lesson-NN__`, so answers are saved in the new
lesson; answers already given in the old lesson stay there. Tasks with their own page code
(e.g. the Lesson 11 memory game) may not work after moving. Stored in Firebase at
`students/<id>/sent/<page>/<task>`.


### Extras the teacher opens (hidden until needed)

```html
<a href="#a4" data-extra="x-memory">+ · Memory game</a>              <!-- chip -->
<section class="step" id="a4" data-extra="x-memory">…</section>     <!-- the block -->
<button class="part-tab" data-part="part-ws" data-extra="x-ws" …>   <!-- a whole tab: -->
<div class="lesson-part" id="part-ws" data-extra="x-ws">…</div>      <!-- same id on tab + part -->
```

- Everything with `data-extra` is **hidden from the student**. In
  `teacher.html` (live view) extras are shown with a violet dashed outline and
  a bar **Open for the student / Hide again**. Opening one shows it on the
  student's open page at once (with a "🔓 New task" toast); hiding it again
  takes it away. Stored in Firebase at `students/<id>/extras/<page>`.
- Every element with the same `data-extra` id opens together (chip + step,
  or tab + part).
- Locked extras don't count in the score badge or the dashboard progress.
- Use `<div class="step-num plus">+</div>` and `<span class="extra-badge">extra</span>`
  for extra steps instead of a number. Example: Lesson 11.
- `?extras=all` at the end of a lesson address shows every extra (your own
  browser, e.g. for screen sharing).

### Note boxes

```html
<div class="tip"><span class="tip-title">Big letter, please!</span>Months start with a capital: <span class="key">January</span>.</div>
<div class="tip rule">…</div>        <!-- 📌 blue: a rule to remember -->
<div class="tip class-note">…</div>  <!-- 🗣️ green: something to do in class -->
```

- `.tip` 💡 yellow for hints. Start with a short, catchy `.tip-title`.
- `.key` turns the form to remember into a sticker: `<span class="key">24th July</span>`.
- For "we write / we say" comparisons, use
  `<div class="rule-grid"><div><small>We write</small>…</div><div><small>We say</small>…</div></div>`.
- `.get-right` is the coursebook's "Get it right!" box (Lesson 3).

### Reflection checklist (Finish step)

```html
<label class="reflect-item">
  <input type="checkbox" id="r1">
  <span class="check-box"></span>
  <span class="reflect-text">know about boccia</span>
</label>
```

Used in the "Finish" step instead of a summary paragraph — he ticks off what he
now knows or can do, rather than reading back what happened in class. Each
checkbox needs a unique `id`; ticks autosave and there's no correct/wrong
state. Add or remove items to match what the lesson actually covered.

### Free writing

```html
<textarea class="free-write" id="fw-unique" placeholder="Write here…" rows="4"></textarea>
<div class="char-count" id="cc-fw-unique">0 characters</div>
```

Saves on every keystroke. There's no automatic checking for writing — that's
something to go over separately.

### Embeds

- **Wordwall** — Wordwall blocks embedding in local files, so use the link
  button (`.wordwall-btn`) instead of an iframe.
- **YouTube** — paste the video's embed URL into the iframe `src`.
- **Audio** — put the file in `lessons/audio/` and point `<source src="...">`
  at it, inside `<div class="audio-wrap"><audio controls>…</audio></div>`.
  `lessons.js` automatically swaps the browser's plain player for the styled
  one (play/pause, back 5 s, seek bar, 0.75× slow-down) — nothing to add.
  If the file isn't there yet, the player shows "🎧 Audio coming soon"
  instead, so you can build the page first and add the recording later.
- **Images** — put the file in `lessons/images/` and point `<img src="...">`
  at it.

---

## The score badge

Every lesson and homework page has a small round badge in the bottom-left
corner: a progress ring and "answered / total". It counts every
fill-in-the-blank and multiple-choice exercise on that page automatically,
with nothing to configure, and stays hidden until the page has at least one
of those exercises. Tapping it opens the full score and the **Check my
answers** button, which checks everything on the page at once. Tapping
anywhere else folds it away again. A lesson page and its homework page score
separately, since they're separate pages.

---

## Answers and saving

- Everything (typed answers, selected choices, matched pairs, writing) saves
  automatically to the browser as it's typed — no save button, and no
  teacher involvement needed for it to work.
- Answers persist between visits as long as the same browser and device are
  used.
- Switching device or clearing browser data loses saved answers — the lesson
  content itself is not affected.
- You cannot see the answers remotely. This is designed for independent,
  self-paced use — he opens a lesson or homework page on his own and works
  through it.

---

## Picture credits

The class-English pictures in `lessons/images/class-english/` and the phonics
pictures in `lessons/images/phonics/` (bee for *i*, tiger for *t*) are Microsoft
Fluent Emoji (MIT licence, see the licence file in each folder).

The athlete photos in `lessons/images/sport/` are from Wikimedia Commons
(CC BY / CC BY-SA / GFDL). Authors and licences are in
`lessons/images/sport/CREDITS.md` and in a small caption under each photo.

---

## My Dictionary

`dictionary.html` is Timofey's personal word list: English word or phrase,
Russian translation, an optional note, and a 🔊 button. Every page that loads
`assets/dictionary.js` lets him add words in two ways:

- **Select a word or phrase** in any text: an **📖 Add to dictionary** button
  appears right next to it. Tapping it opens the "New word" window with the
  word filled in and a Russian translation already suggested.
- The violet **+ Word** button in the corner opens the same window empty.

- **Where the words are stored:** in a Google Sheet ("Timofey Dictionary")
  in your Google Drive. Columns: `id | word | translation | note | added`. You
  can open it any time to see, fix or delete words. A copy is also kept in
  the browser, so the list opens instantly and words added offline are sent
  later.
- **Adding words yourself in the sheet:** type the word and translation
  in a new row, and put anything unique in `id` (e.g. `t1`, `t2`). Rows with
  an empty `id` show up on the site but can't be deleted there.
- **Translation:** the **Suggest** button asks Google Translate (free web
  address, no key) for Russian options: the main translation first, then
  others labelled by part of speech (*noun*, *verb*, *adj.*). If Google
  doesn't answer, MyMemory (also free) is asked instead. He can also type his own.
- **Pronunciation:** the 🔊 button plays `lessons/audio/words/<word>.m4a` if it
  exists, else a real recording from dictionaryapi.dev (single words only),
  else the browser's English voice.
- **Settings** are at the top of `assets/dictionary.js`: `API` (the web app
  URL of the Apps Script), `KEY` (must equal `SECRET` in the Apps Script) and
  `LANG` (translation language).
- **New lesson / homework pages:** the templates already load
  `dictionary.js`. Keep the `<script src="…/assets/dictionary.js">` line.

---

## Publishing to GitHub Pages

1. Upload the whole `website` folder to a GitHub repository.
2. In the repository: **Settings → Pages → Source → Deploy from branch →
   main / root**.
3. GitHub gives you a URL like `https://yourusername.github.io/reponame/`.
4. Share that URL with Timofey — he can bookmark it and open it from any
   browser.

If you already use GitHub Desktop for `polina_classes`, the same four-click
workflow applies here: **edit → open GitHub Desktop → write a summary →
Commit to main → Push origin**.

---

## Checklist when adding a new lesson

- [ ] Copied `lesson-template.html` → renamed to `lesson-NN.html`
- [ ] Copied `homework/homework-template.html` → renamed to `homework/homework-NN.html`
- [ ] Replaced every `★` placeholder in both files
- [ ] Updated the lesson number in both files' cross-links (lesson → homework, homework → lesson)
- [ ] Added a `.lesson-card` block in `index.html` with both the lesson and homework `href`s
- [ ] Placed any images in `lessons/images/`, audio in `lessons/audio/`
- [ ] Every sound button has its clip in `lessons/audio/words/` (or is fine with the browser voice)
- [ ] Every exercise container has a unique `id`
- [ ] Every input/textarea has a unique `id`
- [ ] Every MC question group has a unique `name="mcX"`
- [ ] Every matching container's `id` starts with `ex-match`

---

## Live answers (Firebase)

Every lesson page loads `assets/sync.js` **before** `lessons.js`. It copies
the student's saved answers to Firebase (project `english-classes-37405`,
Realtime Database in Belgium) about half a second after each change, and
reports which page and tab is open.

- **Teacher page:** `teacher.html` (not linked from the home page). Open it
  online, e.g. `https://khurodza.github.io/Timofey_classes/teacher.html`, and
  sign in with nkomlyakova15@gmail.com. Choose a student: the lesson they
  have open appears in a frame and updates while they work. *Follow the
  student* jumps to whatever page/tab they open; *Show right / wrong* colours
  the answers. Nothing you click there changes the student's work.
- **Several devices:** answers are also pulled from Firebase when a page
  opens, so the newest version follows the student between devices.
- **Only online:** it works from the GitHub Pages address, not from files
  opened on the computer. Offline changes are uploaded next time the page
  opens.
- **Security rules** are in `firebase-rules.json` (next to the `website`
  folder, not published). Paste them into Firebase → Realtime Database →
  Rules → Publish whenever they change.
- **New student site:** copy `assets/sync.js`, change the settings block at the top (`STUDENT`, `IS_ANSWERS`, `NAME_KEY`),
  add the `<script src="../assets/sync.js">` line before `lessons.js` on
  every lesson page, and add the student to `STUDENTS` in `teacher.html` and
  to the name list in `firebase-rules.json`.
- New lesson pages made from the templates already include `sync.js`.

### Teacher desk (teacher.html)

- **All students** (home): who is online, what they work on, "N new" badges.
- **Dashboard** per student — four coloured cards on top: **Last active** (online now, or when + which page),
  **Time on site since class** (active minutes after the last class in the schedule, bars for the last 7 days;
  counted by `sync.js` in 15-second steps while the page is open and the student tapped/typed/scrolled in the
  last minute, saved at `students/<id>/time/<YYYY-MM-DD>` in seconds; counting starts once the new sync.js is
  online, earlier time is unknown), **Estimated level** (you pick it, saved at `teacher/levels/<id>`) and
  **Next class** (from the Schedule, with Join Zoom). Below: every lesson / homework page with a progress bar
  (green = right, yellow = answered but not right), last activity, NEW badge
  for changes since you last looked, 💬 count, Open and Reset.
- **Live view:** the page exactly as the student sees it; updates smoothly;
  the answer that changed last glows orange (✨ *Latest answer* scrolls to
  it). *Follow* jumps to whatever the student opens.
- **Mark / comment:** point at any answer → ✎ → ✓ / ✗ / comment. The student
  sees it under the answer on their own page at once.
- **Move to homework:** in the live view every task has a **📚 Move to homework**
  button (top right). The student's page moves the task into the Homework
  tab at once (a Homework tab is made if the lesson has none); **↩ Back to the
  lesson** puts it back in its place. Answers stay. Works on all four sites
  (the layout is detected in `sync.js`: Timofey/Matvey → Homework tab,
  Polina → `#tab-hw`, Ksyusha and tab-less lessons → a "🏠 Homework" block at the
  end of the lesson page). Stored at `students/<id>/moved/<page>`.
- **Flashcards for homework:** the pink bar at the top of the live view has a
  **🃏 Flashcards for homework…** menu (decks from `decks.js`, by unit). Pick a deck →
  a "Learn the new words" task appears first in that page's Homework (a Homework tab
  is made if needed), one button per deck → `flashcards.html?deck=<id>`, with the
  student's ✓ known / total and a progress bar. Pick it again (✓ in the menu) or ✕ on the
  deck to take it off. Stored at `students/<id>/hwcards/<page>` (code: `sync.js` + `teacher.js`).
- **Reset:** the whole page (dashboard or live view) or one task (hover a
  task in the live view → ↺ Reset task). The student's open page updates.
- **Progress report** (Russian, printable): topics and skills per lesson
  come from `assets/curriculum.js`; edit any text on the report screen —
  edits are saved in Firebase. ✕ removes a lesson from the report.
  When you add a lesson, add its Russian summary to `assets/curriculum.js`.
- The ‹ button at the top of the sidebar folds the student list away.
- Code: `teacher.html`, `assets/teacher.css`, `assets/teacher.js`, `assets/schedule.js`, `assets/notes.js`.
- **Schedule** (side menu): week calendar of lessons, your time + Moscow
  time, weekly repeats ("Skip this week" for holidays), Join Zoom / student
  site / lesson page / plan buttons. Each student's default Zoom link is set
  under *Student links*. The home screen shows **Up next**.
  Code: `assets/schedule.js`.
- **Notes** (side menu): one notebook per student — strong points, things
  to work on, a "Next class" to-do checklist and free notes. Open to-dos also
  show as a sticky note on the student's dashboard and on their lessons in
  the schedule. Code: `assets/notes.js`.

## New Year special lessons (December 2026)

Three 60-minute story lessons on one engine; the teacher picks one:
`lessons/lesson-25-mystery.html` (Who’s got the star?), `lesson-25-tree.html` (Wake up the Old Tree!),
`lesson-25-gifts.html` (Father Frost’s lost presents). The teacher chose the **mystery** one for 26 December 2026 (home-page card 🎄); the other two are **not linked** anywhere on the site.
The comparison page `new-year-choose.html` is next to the `website` folder (not published).

**The Winter Cup** (`lessons/lesson-25-cup.html`, home-page card 🏀): the last lesson before the winter break, 29 December 2026. A basketball detective story on the same engine.
Its people, arena, camera picture and new word pictures are in `assets/newyear-cup-art.js` (load it after `newyear-art.js`). New blocks: `B.files` (suspect files from `cast[k].file`),
`B.call` (phone call: one picture, one button for all the lines), `B.vocab` (word list with pictures and sound at the start of scene 1), `B.picture` (evidence), `B.hoops` (listen and shoot; `need` points, `clock` seconds per shot). Side panel `court` = a real 60-minute clock (starts with the first tap in the story, tap it = pause) + suspects with `cast[k].facts`. Instructions are in English only (the teacher asked for no Russian doubles): leave out `ru` next to `h` and in `NY.start`; `clue.tip` = the line under a clue.
Every character has his or her own Kokoro voice (coach am_michael, Leo am_puck, Maya af_heart, Mr Bell bm_george, Mr Grant bm_lewis).

- Each page is only its story: `NY.start({ … scenes: [ { blocks: [ … ] } ] })`. Texts, words and answers are edited there.
- In sentences: `{has*|have}` = buttons (`*` = right), `[[star]]` = typed answer. Every instruction has `h` (English) and `ru`.
- Engine `assets/newyear.js` (block types `B.story`, `B.words`, `B.lines`, `B.snowballs` …, side panels, snow, fireworks),
  look `assets/newyear.css`, drawings and the word list `assets/newyear-art.js`, pictures `images/newyear/` (Fluent Emoji, MIT).
- `bonus: [ … ]` = extra tasks at the end of the path. Each is a normal site extra (`x-ny-<plot>-N`): only the teacher sees it until
  “Open for the student” is pressed in the live view.
- `?teacher` at the end of the address shows the notes and opens every scene. Scenes are `.lesson-part`s, so Live view and Follow work.
- Mayor Owl’s lines are in the Kokoro voice af_heart (more natural), everything else in af_bella.
- Sound: texts of up to 34 letters use the normal clip name; longer ones `ny-…` (`NY.fileOf('text')` in the console tells the name).

## Flashcards and the unit word lists

- **`decks.js`** (site root) holds every deck: Own it! 1 Starter + Units 1–9 (target vocabulary of both
  vocabulary pages + the Useful language / Everyday English phrases of each unit) and the topics of
  Lessons 1–14. Card = `w` English, `t` Russian, `e` example, `p` word / phrase, `l` level.
  Deck fields: `course` ('own' or 'early'), `unit` ('Starter', 1–9), `lesson` (where it is taught).
- **`flashcards.html`** = the flashcard page (engine `flashcards.js`, copied from Polina's site):
  Flashcards / Learn / Match / Test, one folder per unit, the current unit open (`CURRENT_UNIT` in the
  page script: change it when a new unit starts). `flashcards.html?deck=u1-family` opens one deck.
  Progress is saved on the device and sent to the teacher's dashboard (🃏 Flashcards) by `sync.js`.
- **My Dictionary** shows the same decks under "Words from my lessons" (a folder per unit, 🔊, Hide
  Russian test, link to the flashcards). His own words (+ Word) stay separate, in the Google Sheet.
- **Sound:** `lessons/audio/words/<word>.m4a` (Kokoro af_bella); the browser voice only if a clip is missing.
- **Automatic level** on the teacher dashboard: `COURSES` at the top of `assets/teacher.js`
  (book, CEFR from → to, number of units, `unitStarts` = first lesson of each unit). Estimate = position
  in the book, half a level up at ≥ 90 % right, down half a level at 60–75 %, a whole level under 60 %
  (only after 30 answers). Add a `unitStarts` line when a new unit begins.

## Live view: staying in place

- A new answer is drawn on the open page without a reload (`applyKey` / `applyTask` in `sync.js`, the same code on all four sites):
  gaps, writing, choices, matching, underlining, word order, sorting, crossing out, word search, faces.
- A task type it doesn't know still reloads the page in the background, but `viewOf` / `restoreView` in `teacher.js`
  bring back your tab and the task you were looking at. New task type → add it to `applyTask`.
- With **Follow** on, the view changes tab only when the student opens another tab.
