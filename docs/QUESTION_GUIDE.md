# Question writing guide

Open this when writing or generating cards, and follow it. It turns the research in `reports/Closeness and conversation research.md` (sources are there) into rules, patterns and sequences for this deck.

Each principle and pattern carries one confidence word:

- **Solid**: several studies point the same way.
- **Suggestive**: one or a few studies, or correlation only.
- **Hunch**: our extrapolation. Sensible, untested.

None of it has been tested in a card app. Cards are informed by research, not proven by it.

## 1. The short version

1. **A card starts an exchange.** Closeness comes from saying something personal, getting a reply that shows you were heard, and swapping. Judge a card by the talk it leaves behind. *(Solid)*
2. **Both people answer.** Taking turns beats one person being interviewed. *(Suggestive)*
3. **Ask for stories and feelings, not facts.** *(Suggestive)*
4. **Start light and deepen by stages.** Never open on a heavy card. *(Suggestive)*
5. **Be braver than feels comfortable.** People expect deeper questions to go worse than they do. *(Solid)*
6. **Leave room to follow up.** Follow-up questions do more than a new topic. *(Suggestive)*
7. **Include good news and appreciation.** Not every meaningful card is a hard one. *(Solid)*
8. **Passing is free.** No reason, no timer, no forced next. *(Hunch)*

## 2. What makes a good card

| Rule | Weaker | Better | Confidence |
|---|---|---|---|
| Story over résumé fact | Where did you grow up? | What did a normal evening sound like in the house you grew up in? | Suggestive |
| Feeling over information | What's your job like? | What part of your week do you secretly enjoy being good at? | Suggestive |
| Broad and sincere over narrow and loaded | Do you hate it when people cancel on you? | What's something people do that lands harder with you than they'd guess? | Suggestive |
| No presupposed wound | What did you sacrifice for us? | What's changed for you since we teamed up, for better or worse? | Hunch |
| Open over yes/no | Are you a nostalgic person? | What sends you straight back to being fifteen? | Hunch |
| Answerable from memory | What's the single best day of your life? | What's a day you'd happily have again? | Hunch |
| Answerable by everyone present | What's the most amazing place you've travelled to? | What's somewhere ordinary you have a soft spot for? | Suggestive |
| Good news has a way in | How was your week? | What went right this week, even if it's tiny? | Solid |
| Appreciation is specific | What do you love about me? | What did I do lately that you noticed and didn't mention? | Suggestive |
| Invites a follow-up | What's your favourite film? | What film do you defend harder than it deserves? | Hunch |

Also:

- **Don't build "ask, then tell".** A card that reads like a setup for the reader's own story ("What's your biggest achievement?") comes across worse than just sharing. Keep it broad, and let the listener ask something before they take their own turn. *(Suggestive)*
- **One question per card.** A second half is fine only if it pulls for the story ("…and how did you find out?"). *(Hunch)*
- **Don't inflate.** Asking for gushing praise can backfire. Small and true is the target. *(Suggestive)*
- **Offer a low-stakes way in** on hard cards ("big or small", "even a silly one"), so the speaker chooses how far to go. *(Hunch)*

### Checklist for a draft card

1. Will the answer be a story, a feeling or a reason, rather than one word?
2. Can every person it will be dealt to answer it, without assuming age, job, home, children, money or shared history?
3. Would the listener naturally want to ask more?
4. Could the reader ask it without sounding like they're fishing?
5. Would it be all right to pass on it in front of these people?
6. Is the depth number honest (1 anyone would answer, 2 personal, 3 takes some courage)?
7. Is the audience right (`a` anyone, `c` couple only)?
8. If it's negative, is there a kind or small version of the answer?

### Where a card goes in the code

- **Couple mode deals only from `BASE_Q`** (plus AI, community and own cards). Add the card there and give it a `CARD_TAGS` entry such as `'2c'`.
- **Dating and Haven't decided** use `EXTRA_Q` `set:'date'` first, then base `a` cards. **Friends** use `set:'social'` first, then base `a` cards. **A few of us** use `set:'group'`, then `social`, then base `a` cards; a card that only works if they already know each other also goes in `NEEDS_HISTORY`, so a table that has just met is not dealt it.
- **A Spicy night for people who are dating** deals only `set:'flirt'` cards (`cat:'spicy'`): flirting and attraction, with a depth-1 way in. Nothing about sex, exes or the past; section 6 still applies. A couple's Spicy night deals the base Spicy cards.
- **A good first card:** `open: true` on an extra card; base cards go in the `OPENERS` lists. Depth 1, or depth 2 for a "Deep" night.
- **A closing card:** `role: 'close'`, depth 1 or 2, never also an opener.
- **Ids** are letters then digits, unique, continuing the prefix (`s`, `d`, `fd`, `so`, `gr`…). After adding, run `node tools/review-refresh.js`.

## 3. Card patterns

Depth is the `depth` or tag number. Examples are written for this guide.

### Story prompt · Suggestive
Why: stories told with energy go with better dates, where fact questions go with stalled ones. All modes, depth 1–2.

- What's the most trouble a small decision has ever got you into?
- Tell the story of something you own that should have been thrown out years ago.
- When did a plan go completely wrong and turn out better for it?
- What's a day at school or work that still gets retold?

### Good-news share · Solid
Why: sharing something good, and having it met with real interest, goes with closer relationships. All modes, depth 1. A strong opener.

- What's gone right lately that nobody's made a fuss about yet?
- What are you looking forward to? Everyone else: ask one thing about it.
- What did you get better at this month, however slightly?
- What small win deserves a proper reaction right now?

### Appreciation · Solid
Why: feeling appreciated is one of the strongest markers of a good relationship. Couple and friends at depth 1–3; date and group best as a closer at depth 1–2.

- What's something I do that makes an ordinary day easier?
- When were you quietly glad it was me in the room with you?
- What's a quality of mine you've borrowed?
- Whose answer tonight stayed with you, and why?
- What did someone at this table do that they probably think went unnoticed?

### Guess, then reveal · Hunch (that asking beats imagining is Solid)
Why: people assume others are more like themselves than they are, and only asking corrects it. Couple and friends, depth 1–2. No score, and a miss is "something new". On a date, guess only harmless tastes.

- Guess what I'd do first with a surprise day off. Then I'll tell you.
- What do you think I was like at twelve? Guess before I answer.
- Guess which everyday thing I find strangely stressful. Were you close?
- Each of you guess my comfort film before I say it.

### Shared quirk and rare taste · Suggestive
Why: an unusual thing in common bonds more than a common one, and feeling similar matters early. Date, friends, group, depth 1.

- What do you love that you've stopped trying to explain to people?
- What's a harmless thing you can't stand that everyone else seems fine with?
- What oddly specific thing improves your day?
- What habit did you assume everyone had, until they didn't?

Keep dislikes on things and habits, never on named people.

### Nostalgia and shared memory · Suggestive
Why: remembering warmly raises the sense of connection. Couple and friends for shared memories; date and group for individual ones. Depth 1–2.

- What's a completely unremarkable moment of ours you'd like to keep?
- What did we laugh at that nobody else would get? Each tell it your way.
- What did Saturday mornings smell or sound like when you were small?
- What's the first thing you remember thinking about me? (couple, friends)

In mixed groups, add "and fill in anyone who wasn't there".

### "We" card · Suggestive
Why: talking as "we" goes with better functioning. Couple mostly; established friends or groups. Depth 1–3.

- What's something we're surprisingly good at as a team?
- What have we got through that we don't give ourselves credit for?
- What should become a tradition of ours?
- If this group had a house rule, what would it be?

### On the same side (outside stress) · Suggestive
Why: coping with stress together goes strongly with satisfaction. Couple and close friends, depth 2–3.

- What's weighing on you that has nothing to do with us? Do you want ideas or just company?
- Where could you use backup this week?
- What's something you're handling alone that doesn't need to be?

### Advice ask · Suggestive (shows respect; effect on closeness is a Hunch)
All modes, depth 1–2.

- What would you do with a free evening you keep wasting, if it were yours?
- I want to get better at resting. What would you tell me to try first?
- What's a decision you're chewing on that this company could help with?

### Shared-moment task (not a question) · Hunch
Why: reacting to something at the same moment surfaces coincidences and solves who goes first. All modes, depth 1.

- On three, everyone point to whoever would survive longest in a flat-pack emergency.
- Both name a smell you love on the count of three. Defend it.
- Each pick one song for right now, play ten seconds, and say why.
- Show the last photo you took that you actually like, and tell us about it.

Keep any pointing or voting affectionate or absurd. Note that the app's turn line still says who starts.

### Listener-job card · Suggestive (the scripted form is a Hunch)
Why: feeling understood is a main route from sharing to closeness, and follow-ups prove listening. Couple and friends at depth 2–3; lighter versions anywhere.

- What's been on your mind? Listener: say back what you heard before adding anything.
- Tell me about something that mattered this week. Listener: find out the best or hardest part.
- What are you proud of? Listener: ask what it took.
- When did you last feel looked after? Listener: say what you learned from that.

### Off-screen next step · Hunch (shared new activities for couples: Solid)
Why: novel shared activity helps couples; a card can only start it. Couple and friends, depth 1–2. Offer cosy as well as adventurous, since not everyone wants novelty.

- What's something neither of us can do that we could be bad at together? Pick a day.
- Which comfortable old favourite should we do again this month?
- Who have we been meaning to see? Send the message before the next card.
- What could we cook, fix or visit that neither of us has tried?

## 4. Building question groups

### Sequencing rules

1. **Open with an easy, warm card** that anyone can answer in under a minute: good news, a quirk, a small story. *(Suggestive)*
2. **Climb in stages**, depth 1 → 2 → 3. Don't shuffle a heavy card forward. *(Suggestive)*
3. **Cap the heavy cards.** In 6–8 cards: two at depth 3 for couples and friends, one or two on a date, one in a group. *(Hunch: no research gives a dose)*
4. **Never put two heavy negative cards together**, and don't repeat a category back to back. *(Hunch)*
5. **Put levity after weight**, and midway through long sets. Laughing together goes with closeness. *(Suggestive)*
6. **Don't end on the heaviest card.** Close on appreciation or "what did you enjoy?", because people underestimate how much they were liked. *(Hunch for the ritual; the liking gap is Solid)*
7. **Say the reassuring thing before going deeper:** "This one usually goes better than you'd expect." *(Solid for helping people choose depth)*
8. **Stay as long as you like on a card.** Leaving the deck to keep talking is success. *(Hunch)*

Follow-ups to use between cards: "What made that stick?" · "What happened next?" · "How did that feel at the time?" · "Is that still true?" · "What would you want me to do with that?"

### Worked sequences

The app deals six cards (eight for Dating and A few of us) and then adds one closer; "Keep going" adds three and another closer. Take what fits. `c` marks couple-only cards.

**Couple A: an ordinary evening**
1. surface 1: What's one good thing from today that you nearly didn't mention?
2. faves 1: What's your favourite completely boring thing we do? (c)
3. hypo 1: Guess how I'd spend a surprise free afternoon. Then I'll correct you. (c)
4. surface 2: When did you last catch yourself glad to be on my team? (c)
5. wild 2: What would we be insufferably smug about if we took it up? (c)
6. deep 3: What's been heavier than you've let on? Listener: just find out more.
7. deep 2: What could I take off your plate this week? (c)
8. spicy 2: What did I do recently that made you want to be closer? (c)

**Couple B: remembering and planning**
1. surface 1: What's a tiny moment from our early days you'd replay? (c)
2. wyr 1: Would you rather redo our worst holiday or live our quietest weekend twice? (c)
3. surface 2: What did we get better at without noticing? (c)
4. thought 2: What do you think couples are wrongly told they should want?
5. deep 3: What have you changed your mind about wanting from the next few years?
6. hypo 2: What should we try that we'd both be hopeless at? Pick a day. (c)
7. deep 3: What do you need more of that feels awkward to ask for? (c)
8. spicy 2: What's something about me you're still a fan of? (c)

**Date A: easy to curious**
1. surface 1: What's been the unexpected highlight of your week?
2. faves 1: What do you defend far more fiercely than it deserves?
3. wild 1: What's a small disaster you can now tell as comedy?
4. surface 2: What would a friend say you get carried away about?
5. hypo 2: If you had a month to learn one thing properly, what would pull you in?
6. deep 2: Who makes you feel most relaxed, and what do they do?
7. deep 3: What are you quietly glad you stuck with?
8. surface 1: What have I said so far that you'd like to hear more about?

**Date B: taste, then values**
1. wyr 1: Would you rather have a great view and bad coffee, or the reverse?
2. surface 1: On three, both name a food you'd never give up.
3. faves 1: What's a place you keep going back to, and what's it like there?
4. surface 2: What did you believe as a child that took you too long to drop?
5. thought 2: What small kindness do you rate more highly than most people do?
6. wild 1: What's your most committed overreaction to something trivial?
7. deep 2: What does a week that feels like your own look like?
8. deep 3: What are you hoping to have more of a year from now?
9. surface 1: What from the last hour will you probably tell someone about?

**Friends A: catch-up**
1. surface 1: What's new that hasn't made it into any group chat?
2. faves 1: What small thing is currently carrying you?
3. hypo 1: Guess what I've been putting off. Then I'll confess.
4. surface 2: What's taking more of your energy than people realise?
5. wild 1: Which of our stories are we no longer allowed to tell at dinner?
6. deep 3: Where are you finding things hard, and do you want advice or company?
7. deep 3: When did a friend show up for you in a way you still think about?
8. surface 2: What should we do before the month's out? Put a date on it.

**Friends B: old friends, new information**
1. surface 1: What did you think of me the first time, honestly but kindly?
2. wyr 1: Guess first: would I rather move to the sea or a big city?
3. surface 2: What's an opinion of yours that's quietly flipped?
4. hypo 2: What would the you from five years ago not believe about now?
5. faves 1: What's our most repeated story? Each tell it your way.
6. deep 2: What do you wish we talked about more?
7. deep 3: What are you trying hard at that nobody's clocked?
8. surface 2: What's something you've learned from me without saying so?

**Group A: a meal with a mix of people**
1. surface 1: One word for your week, then one sentence on why.
2. faves 1: What food would you fight this table over?
3. wild 1: On three, point to who'd be first to befriend a stranger's dog.
4. surface 1: What's a skill of yours that has never once been useful?
5. hypo 2: If this table ran a shop, what would each of us be in charge of?
6. surface 2: What's something good that happened that deserves a cheer?
7. deep 2: Who taught you something you use every week?
8. surface 1: What did someone else say tonight that you enjoyed?

**Group B: people who know each other**
1. surface 1: What's the last thing that made you properly laugh?
2. wyr 1: Everyone show hands: early train or late night? Defend your side.
3. surface 1: What's our unofficial motto?
4. faves 1: What's a memory of us you'd retell? Fill in anyone who wasn't there.
5. thought 2: What should adults be allowed to be openly enthusiastic about?
6. deep 2: What's something you're figuring out that others here might have tips for?
7. deep 3: What do you value about people more than you used to?
8. surface 2: Name one thing you're glad the person on your left brought to this group.

For **Haven't decided**, use the date sequences.

## 5. Mode by mode

| Mode | Lean on | Avoid | Depth ceiling |
|---|---|---|---|
| `couple` | Appreciation, good news, guess-then-reveal, "we", outside stress, novelty and cosy next steps | Scores, sacrifice and grievance cards with no repair, conflict early | 3 |
| `date` | Stories, quirks, reactions, harmless opinions, light values | Exes, trauma, grief, sex, money trouble, ideal-partner checklists, five-year plans | 3, but only the hopeful kind |
| `friends` | Catch-up, play, memory, checking assumptions, support, the next plan | Assuming you already know each other; roasts by default | 3 |
| `group` | Equal turns, short answers, shared moments, group memories | Monologues, rankings, cards only insiders can answer | Mostly 2, one gentle 3 |
| `unsure` | As date, with nothing assumed about the relationship | Anything that reads as romantic or as a label | 2–3 |

**Couple.** Direct questions are defensible here. *(Suggestive)* Sex and conflict cards should be opted into by both, and phrased around what works ("I like it when…"), with no obligation to act. Quality of sexual talk matters more than amount. *(Solid)* Hard subjects come after warm cards, and a difficult card pairs well with a repair: "What would help next time?" *(Hunch)* Keep re-asking: "Is that still true?" *(Hunch)* A two-couples evening is promising. *(Suggestive)*

**Date.** The goal is an interaction where liking can happen, not a compatibility test. *(Solid)* Cards should make both people tell stories and stay on them. Offer chances to be funny without asking anyone to tell a joke. *(Hunch)* Don't repeat profile facts. Let people show specific interest ("what I want to hear more about"). *(Suggestive)*

**Friends.** Depth isn't required: catching up, joking, listening and complimenting all count. *(Suggestive)* Close friends overestimate how well they're understood, so ask about change and current inner life. *(Suggestive)* Familiar stories are welcome too. *(Suggestive)* End with a plan or a message to send. *(Hunch)*

**Group.** Past about four people, talk splits or turns into two people with an audience. *(Suggestive)* So:

- Name who starts, then go round. Rotate the starter so the loudest doesn't set the tone.
- Keep answers short; one follow-up from one named person (say, the person opposite).
- At five or more, offer "tell the person next to you first" or pairs for the deepest card.
- Disclosure falls as the audience grows, so go shallower than for two. *(Suggestive)*
- Everyone gets picked or heard before anyone repeats. Passing is a normal move.
- With a newcomer, use cards answerable without shared history.

## 6. What to avoid

| Avoid | Why | Confidence |
|---|---|---|
| Compatibility scores, match percentages, "certain questions predict a match" | Questionnaires can't predict who two particular people will click with | Solid |
| "These questions make you fall in love" | The well-known 36-question study measured short-term closeness between strangers, not love | Solid |
| Quoting 86%/33% or 5:1 ratios, or predicting break-up | Unverified, weak or disputed | Solid |
| "Equal turns make groups smarter" | Contested. Share turns for inclusion instead | Solid |
| Rankings that single someone out negatively | Exclusion hurts, strongly and reliably | Solid for exclusion, Hunch for cards |
| Trauma, exes, sexual history or money trouble on a date | Very personal revelations too early can cost liking | Suggestive |
| Interview runs of job, hometown, siblings | Fact questions often fill a dead conversation | Suggestive |
| One person answering several in a row | Less liking than taking turns | Suggestive |
| Forced disclosure, timers, auto-advance, explaining a pass | Company that isn't chosen feels worse | Hunch |
| Dares or scares "to create attraction" | The famous bridge finding is contested | Suggestive |
| Diagnosing attachment styles, or "more disclosure is always better" | People differ in what feels safe | Suggestive |
| Claims to prevent divorce or cure loneliness; use as help for abusive or high-conflict relationships | Not what a card deck does | Solid |

## 7. How the current deck measures up

Counts come from the built-in cards (AI, community and own cards excluded), after the 92 cards added on 30 December 2026. None of those has been reviewed or read aloud. Pattern counts for older cards are from keyword searches and reading the hits, so treat small ones as approximate.

### Size and shape

| | Depth 1 | Depth 2 | Depth 3 | Total | Closers |
|---|---|---|---|---|---|
| Whole deck | 231 | 197 | 98 | 526 | 31 |
| `couple` pool | 174 | 152 | 69 | 395 | 20 |
| `date` / `unsure` pool | 149 | 113 | 41 | 303 | 14 |
| `friends` pool | 147 | 115 | 41 | 303 | 10 |
| `group` pool | 159 | 121 | 41 | 321 | 15 |

526 is 395 `BASE_Q`, 49 `date`, 49 `social`, 18 `group` and 15 `know15`. The 24 `flirt` cards added later that day are not in these counts. By category: surface 130, deep 100, thought 75, faves 55, hypo 52, spicy 40, wyr 39, wild 35.

### Well covered

- **Story and play prompts** in the newer sets: "What's the most ridiculous way you've ever hurt yourself?", "What's the worst haircut or outfit you ever wore with total confidence?"
- **Quirks and rare tastes, and nostalgia:** "What tiny thing annoys you far more than it should?", "What were you completely obsessed with as a child?"
- **Deep, open questions**, and the `know15` climb.
- **Warm closers:** 31, in every mode Home leads to. A sitting now ends on one.
- **Date and social sets** avoid "us" and sex, and are tagged by depth.
- **Passing** needs no reason, and sittings run light to deep with alternating or rotating starters.

### What was thin, and where it stands

| Pattern | Added on 30 December 2026 | Still thin |
|---|---|---|
| Warm closer | 26 new, 5 older cards promoted | Few in the `friends` pool (10) and only one in the `social` set |
| Guess, then reveal | 10 base cards (6 couple-only) | None in the `date`, `social` or `group` sets |
| Appreciation said to someone present | 9, plus many of the closers | |
| Listener job | 7 base cards | No follow-up nudge on the turn line |
| Good news | 8 | |
| Group formats (point, show hands, pairs, group memory) | The `group` set: 18 cards, 5 of them closers | No depth 3, and one card for a newcomer |
| Off-screen next step | 4 | |

### Conflicts with this guide

**Heavy or grievance cards** are no longer how a dealt sitting ends, but "Keep going" reaches them before its own closer, and Surprise us has no closer.

**Heavy cards open to dates.** 29 depth-3 base cards are tagged `a` and so fit a date, friends or group, including "What does a good death look like to you?", "Would you rather know the date of your death or the cause?" and "Is there a relationship in your life you wish you'd handled differently?" (an easy route to exes). Date sittings use the `date` set first, so these arrive only after repeat play, but Browse and Surprise can show them at once.

**Debate cards in social and date pools.** `thought` holds 75 cards, many of them arguments about politics or philosophy: "What does the left get consistently wrong? What does the right occasionally get right?" is depth 2, audience anyone. They invite positions more than stories. Consider keeping them for Browse or an opt-in set.

**Presupposing wording.** "What's something you gave up for us that you haven't fully processed?", "Is there a version of the life we didn't choose that you still quietly mourn?", "What do you think I secretly judge you for, and do you think you're right?"

**Yes/no openings.** About 44 cards start "Is", "Are", "Do" and the like ("Do you think free will is real in any meaningful sense?"). Many recover with a second clause.

**Superlatives.** About 100 cards use "most", "best", "favourite", "worst" or "ever". Some stall people while they rank; "a" instead of "the most" often fixes it.

**Assumed circumstances.** "What's something about being in your 30s/40s that surprised you?" (age), "If you could add one room to our house…" (shared home).

**Sex cards are dealt without opt-in.** Spicy cards arrive in ordinary couple sittings; the only control is passing. (Choosing a Spicy night on Home is an opt-in, but the ordinary sittings still deal them.)

### Best places to add

1. Follow-up nudges on the turn line.
2. Guess-then-reveal cards for dates, friends and groups.
3. Closers for friends.
4. One gentle depth-3 card for groups.

### Folding this into AI generation

Built into `aiPrompt()`: it describes whoever is here, quotes what they loved and what did not land, and asks for the rules and mix in this guide. Each card comes back with its depth and audience. If this guide changes, change the prompt with it. It has not been run against the real API.

## 8. Open questions worth testing in the app

The research couldn't answer these. Keep any measurement opt-in and anonymous. Kept, passed and lingered-on cards show what people do, not whether relationships improve. The app would need to record passes and time on card to run most of these.

| Question | Experiment |
|---|---|
| Past versus hypothetical wording | Pairs of cards on one topic; compare keeps, passes, time on card |
| Open versus "a time when…" versus superlative | Same method |
| Does a follow-up nudge help, or feel scripted? | Nudge on half of sittings; compare time on card and keep rate |
| How fast to climb | Gentle versus quick arc; compare passes and unfinished sittings |
| How many depth-3 cards is too many | Vary one, two, three; watch drop-off and "Keep going" |
| Does a warm closer matter? | With and without; compare return for a second sitting |
| Does a reassurance line reduce passes? | One line before the first depth-3 card, on or off |
| Visible pass versus quiet skip in groups | Ask a few tables which felt safer |
| Best group size for whole-table play | Record player count; compare finishing rates by size |
| Do favourites bear re-asking? | Bring back a kept card months later with "Has this changed?" |
