# Questions and conversation science: notes for a conversation-card app

*Compiled 30 Dec 2026. Verification tags: **[FT]** = numbers read from the paper's full text; **[S]** = from an abstract, search summary, university press release or other secondary page (check before quoting publicly). "Implication" bullets are design inferences, not tested findings. No study here tested a card app.*

## 1. Question-asking and liking (question types, follow-ups, speed dating, boomerasking, TALK)

### Takeaway
Asking more questions, especially follow-ups, makes a partner like you modestly more (experimental d ≈ .27–.35, text chat). The speed-dating result is correlational, weaker than usually retold, and was formally disputed. Asking and then answering your own question ("boomerasking") backfires compared with simply sharing.

### Cited Findings
**Huang, Yeomans, Brooks, Minson & Gino (2017), *JPSP* 113(3), 430–452, doi:10.1037/pspi0000097** **[FT]**
- Study 1: text chat, strangers, 15 min "get to know each other"; 199 dyads analysed (398 people). One partner was told to ask ≥9 or ≤4 questions. Manipulation worked (10.23 vs 4.34 questions). Partners liked high askers more: M 5.79 vs 5.31, d = .35, p = .014. — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- The askers themselves did not predict any liking benefit (predicted liking 5.27 vs 5.19, p = .54). — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- Study 2A: 169 dyads (MTurk), both partners independently randomised. Liking 6.02 vs 5.79, d = .27. The effect did not depend on how many questions the liker had asked. Coder-rated responsiveness mediated it (small: standardised indirect .07, CI [.00, .14]). — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- Study 2B: third-party readers did **not** like high askers more; they tended to like the people *being asked* more. — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- Question types (share of all coded questions): follow-up 40.5%, full switch (new topic) 27.6%, mirror ("how about you?") 19.0%, introductory ("how are you?") 5.5%, partial switch 5.5% (low reliability, α = .47), rhetorical 1.9%. Only follow-ups predicted partner liking; full switches predicted *lower* rated responsiveness. — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- People told to ask many questions shifted toward follow-ups without being told to (41.5% vs 28.0% of their questions), and this share partly mediated the liking effect. Follow-ups were also more common later in conversations. — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- Study 3, speed dating: 110 daters, 4-minute dates, 1,961 observations; machine classifier for question type (87% accuracy on follow-ups). Average 9.8 questions per person per date, 4.5 of them follow-ups. Follow-up rate predicted a partner's "yes" (logit coefficient ≈ .24, SE .10, gender-controlled; ≈ .31, SE .13, with partner fixed effects). **With asker fixed effects it shrank to ≈ .11, SE .20 (not significant)**, so it mostly reflects stable differences between people. The authors estimate an 8% difference in follow-up rate ≈ one extra "yes" per 20 dates, and say it cannot be read causally. — [Paper](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- Contested: Kluger & Malloy (2019, *JPSP*) reanalysed Study 3 with a social relations model, splitting question-asking into person, partner and dyad variance, and reported that asking was inversely related to second-date offers, at least for men. Read only via search summary; get the article before quoting. — [Record of the exchange](https://pubmed.ncbi.nlm.nih.gov/31714109/) **[S]**
- Reply: Yeomans, Huang, Brooks, Minson & Gino (2019), "It helps to ask," *JPSP*, argue the critique tested the wrong variables and used unsuitable analyses, and that the conclusion holds across all studies. I found no independent adjudication or independent direct replication. — [Reply](https://www.hbs.edu/ris/Publication%20Files/yeomans_huang_brooks_minson___gino_2019_.___6cf7b840-7ad0-4459-8931-81768f821854.pdf) **[S]**

**Boomerasking: Brooks & Yeomans (2025), *JEP: General* 154(3), 864–893, doi:10.1037/xge0001693**
- Definition: ask, let the partner answer, then answer your own question. Three kinds: ask-bragging, ask-complaining, ask-sharing. Eight studies; Studies 1–5 are mostly hypothetical vignettes. Preregistrations and data are on OSF. — [Paper](https://www.hbs.edu/ris/Publication%20Files/Boomerasking_3ff8197e-bc22-4934-8e21-24a094a3df44.pdf) **[FT]**
- Compared with people who just disclosed, boomeraskers were liked less (Study 3, d ≈ .27, p = .034) and seen as less sincere and caring (d ≈ .47). In one analysis the liking penalty held for bragging but not complaining. The extracted text prints identical test statistics for Studies 3A and 3B, so check the published version before quoting. — [Paper](https://www.hbs.edu/ris/Publication%20Files/Boomerasking_3ff8197e-bc22-4934-8e21-24a094a3df44.pdf) **[FT]**
- Side study (N = 105, ten questions): narrow, loaded questions ("Is your boss ever just a huge jerk to you?") were rated less genuine than broad ones ("How is work going?"), d = .60; the raters read specificity as a sign the asker wanted to talk about themselves. — [Paper](https://www.hbs.edu/ris/Publication%20Files/Boomerasking_3ff8197e-bc22-4934-8e21-24a094a3df44.pdf) **[FT]**

**TALK framework (Brooks, *Talk*, 2025, popular book)**
- TALK = Topics, Asking, Levity, Kindness: prepare topics and climb a "topic pyramid" from small talk to deeper talk; ask more, especially follow-ups; seek playfulness (not necessarily jokes); listen and show it. It is a synthesis, not itself a tested intervention. — [Publisher](https://www.penguinrandomhouse.com/books/708473/talk-by-alison-wood-brooks/); [Book excerpt](https://nextbigideaclub.com/magazine/end-awkward-small-talk-using-5-conversation-hacks-bookbite/54197/) **[S]**

### Inferences
- Implication: give each card one or two follow-up nudges aimed at the answer ("What made that stick with you?"), and prompt "ask one more before moving on" ahead of the Next button.
- Implication: don't default to "your turn, same question" (a mirror question). If both partners answer every card, sequence it as answer → listener asks a follow-up → listener then answers. This reduces the boomerang pattern. Untested.
- Implication: word cards broadly and neutrally so they don't look like a setup for the asker's own story.
- Implication: the evidence is for *self-generated* follow-ups. Card-supplied questions are functionally "switch" questions, so the app should create room for follow-ups rather than rapid-fire cards.
- Follow-ups' benefit may run through felt responsiveness. A canned follow-up read mechanically may not carry that signal.

### Gaps
- No preregistered independent replication of the 2017 experiments found.
- The live experiments are text chat; no spoken-conversation causal test found.

## 2. Deep vs shallow talk, strangers, and mispredictions

### Takeaway
People reliably over-predict awkwardness and under-predict connection, enjoyment and others' interest, especially for deeper topics. The misprediction is large in the lab, but the *experienced* advantage of deep over shallow talk is much smaller than the gap in expectations.

### Cited Findings
**Kardas, Kumar & Epley (2022), "Overly shallow?", *JPSP* 122** — 12 experiments, >1,800 people **[FT]** — [Paper](https://www.apa.org/pubs/journals/releases/psp-pspa0000281.pdf)
- Exp 1a (N = 50, conference attendees, four "fast friends" questions): awkwardness over-predicted (d = 1.74); connection (d = 2.26) and happiness (d = 1.92) under-predicted; partner interest badly under-predicted. Replicated within the paper in Exps 1b (50 pairs) and 1c (56 small groups).
- Exp 2 (N = 178, deep vs shallow): over-prediction of awkwardness was far larger for deep talk (d = 2.23 vs .55). Deep talk did feel more awkward than shallow, but the expected difference was about four times the experienced one. Connection was under-predicted in both.
- Unexpected, against the grain: in Exp 2 the deep group reported feeling *lonelier* afterwards (d = .48).
- Exp 3 (N = 200): pairs wrote their own deep questions; the pattern held, so it is not specific to the researchers' list.
- Exps 4a (N = 206) and 4b (101 pairs): "shallow" conversations often drifted deeper than assigned; both conditions ended up feeling quite connected.
- Exp 5 (N = 400): people predicted better with friends, family and partners than with strangers, but still over-predicted awkwardness.
- Exp 6b: each person had both a shallow and a deep talk. Beforehand they expected to prefer the shallow one (d = .48); afterwards they preferred the deep one.
- People said they wanted more deep talk with strangers than they get (d = 1.35 in Exp 1a; .70 in Exp 4a).
- Exps 7a–b: imagining a caring partner, or being told people underestimate others' interest, made people choose deeper questions.
- Example deep items: "For what in your life do you feel most grateful?", "Is there something you've dreamed of doing for a long time? Why haven't you done it?", "Can you describe a time you cried in front of another person?" In their pretest these ranged in rated intimacy.
- Authors' limitation: everyone knew they were in an experiment; raising such questions unprompted in daily life may land differently.
- Replication status: many internal replications, one lab; I found no independent or registered replication.

**Talking to strangers**
- Epley & Schroeder (2014), *JEP: General* 143(5): train and bus commuters assigned to talk with a stranger had a more positive commute than those assigned to solitude or their usual routine, contrary to forecasts. — [Search record](https://ggia.berkeley.edu/index.php/practice/small_talk) **[S]**
- Schroeder, Lyons & Epley (2022), *JEP: General* 151(5): London commuters predicted trying to start a conversation would be less pleasant than it was, expecting others to be uninterested. Same lab. — [PubMed](https://pubmed.ncbi.nlm.nih.gov/34618536/) **[S]**
- Atir, Wald & Epley (2022), *PNAS* 119(34): seven experiments; people underestimate how much they will *learn* from talking with a stranger; less so with acquaintances. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC9407669) **[S]**
- Sandstrom, Boothby & Cooney (2022), *JESP* 102, 104356: N = 286 students, week-long talk-to-strangers scavenger hunt vs control; fear of rejection fell and confidence rose, partly persisting one week later. — [Paper page](https://www.researchgate.net/publication/361006208_Talking_to_strangers_A_week-long_intervention_reduces_psychological_barriers_to_social_connection) **[S]**

**Substantive conversation and well-being (correlational)**
- Original: Mehl et al. (2010), *Psychological Science*, N = 79: happier people had more substantive talk and less small talk.
- Replication: Milek et al. (2018), *Psychological Science* 29(9), 1451–1462, doi:10.1177/0956797618774252, pooled N = 486. Substantive talk **replicated** (moderate; frequentist pooled r ≈ .25, CI [.15, .34]; detected in two of three new samples). The **small-talk penalty did not replicate**. Personality did not materially moderate. Not causal. — [Press release](https://www.psychologicalscience.org/news/releases/small-talk-well-being.html); [Record](https://www.semanticscholar.org/paper/%E2%80%9CEavesdropping-on-Happiness%E2%80%9D-Revisited:-A-Pooled,-Milek-Butler/731c9ed22f81cb4f625ca2d862958129d17d21b4) **[S]**

### Inferences
- Implication: add short reassurance before deeper sets, e.g. "Most people expect this to be more awkward than it is, and underestimate how much the other person wants to hear it." Exp 7b supports this kind of message for *choosing* deeper questions.
- Implication: don't frame light cards as bad. The data do not show small talk harms well-being, and light starts often deepened by themselves.
- Implication: always allow skip, and end deep runs with a lighter or affirming card (a hedge against the lone loneliness result; untested).

### Gaps
- No independent replication of the deep-talk paradigm; little evidence on long-term couples beyond Exp 5's mixed close-other sample; no dose-response on how deep is too deep.

## 3. Sensitive questions

### Takeaway
Askers over-estimate the social cost of sensitive questions. This licenses more courage, not pressure: it says nothing about whether answers are honest or whether every relationship or group setting is safe.

### Cited Findings
- Hart, VanEpps & Schweitzer (2021), *OBHDP* 162, 136–154: five experiments, N = 1,427. People avoided sensitive questions expecting discomfort and poor impressions; askers systematically over-estimated those costs, and sensitive askers were rated about as favourably as others. — [Record](https://ideas.repec.org/a/eee/jobhdp/v162y2021icp136-154.html) **[S]**
- The authors caution that tolerance of a question does not guarantee a truthful answer. — [Wharton summary](https://knowledge.wharton.upenn.edu/article/why-you-shouldnt-be-afraid-to-ask-sensitive-questions/) **[S]**
- Group size matters: people disclose less, particularly intimate material, as the audience grows (narrative review; authors say the supporting studies are underpowered). — Cooney, Mastroianni, Abi-Esber & Brooks (2020), [*Current Opinion in Psychology* 31, 22–27](https://doi.org/10.1016/j.copsyc.2019.06.032) **[FT]**

### Inferences
- Implication: in couple mode, direct sensitive questions are defensible. In first-date and group modes, use opt-in depth levels and a no-explanation pass, because a card removes some of the asker's choice about whether the moment is right.

### Gaps
- No replication, effect sizes, or study of sensitive questions within established couples retrieved.

## 4. Meta-perception gaps (liking gap, thought gap)

### Takeaway
People think partners like them, enjoy them and think about them less than they actually do. The liking gap is one of the better-replicated findings here, though it varies a lot between individuals.

### Cited Findings
- Boothby, Cooney, Sandstrom & Clark (2018), *Psychological Science* 29(11), 1742–1756, doi:10.1177/0956797618783714: five studies (lab strangers, first-year roommates, workshop). Study 2 (free-topic 5-minute talk) gap b = −.57; Study 3 (talks of 2–45 min) liking gap b = −.38 and enjoyment gap b = −.52. Longer talks raised liking and enjoyment but did not close the gap. Shyer people had bigger gaps; low-shyness people showed none. Self-critical thoughts helped explain it. — [Paper](https://faculty.wharton.upenn.edu/wp-content/uploads/2020/05/The-Liking-Gap-in-Conversations.pdf) **[FT]**
- Mastroianni, Cooney, Boothby & Reece (2021), *OBHDP* 162, 109–122: **groups**. Triads (N = 159) showed the gap, and members thought others liked them less than those others liked each other (b = −.36). Engineering teams (N = 140): b = −.47; lower perceived liking predicted less willingness to ask for help, give honest feedback and work together again, controlling for own liking. A further survey of working adults found related links; the gap was largest among peers. — [Paper](https://static1.squarespace.com/static/53dd6293e4b0d1d6aa7a2e72/t/60172efb98eb617ad7c50b25/1612132099239/Liking%20Gap%20Groups%20%26%20Teams.pdf?stream=top) **[FT]**
- CANDOR replication (large, video chat): perceived liking 5.31 vs actual 6.00 (b = −.64); the gap shrank with age but remained. — [Preprint](https://arxiv.org/pdf/2203.00674) **[FT]**
- Sprecher (2025), *J. Social Psychology*: compiled sample >1,800 young adults; gap robust across studies and conditions, with some individuals showing no gap or the reverse. — [Article](https://www.tandfonline.com/doi/full/10.1080/00224545.2025.2576765) **[S]**
- Tissera et al. (2025), *JPSP*, doi:10.1037/pspp0000548: "actual" and "perceived" gaps are distinct; bigger perceived gaps went with insecurity; neither reliably tracked interaction quality (a complication for claims that the gap damages conversations). — [Record](https://psycnet.apa.org/doiLanding?doi=10.1037%2Fpspp0000548) **[S]**
- Thought gap: Cooney, Boothby & Lee (2022), *JEP: General*, eight studies: after conversations people think about partners more than they believe partners think about them; grows with time and with more memorable conversations, shrinks when the other's thoughts are made available. — [Summary](https://www.psypost.org/people-remain-in-their-conversation-partners-minds-more-than-they-think) **[S]**

### Inferences
- Implication: end-of-session prompt where each person names something they enjoyed or will remember about the other. This supplies the information both gaps lack. Untested as an intervention in an app.
- Implication: a next-day "something from last night that stayed with me" card follows directly from the thought gap.

### Gaps
- No meta-analysis of the liking gap found; little on established couples (the gap is mainly a new-acquaintance and peer phenomenon).

## 5. Conversation mechanics (timing, endings, topics, receptiveness, listening, interruptions)

### Takeaway
Fast back-and-forth accompanies connection, but long pauses between friends are not a bad sign. People are poor at judging when a partner wants to stop or whether they are listening. Verbal proof of listening matters.

### Cited Findings
**Timing**
- Templeton et al. (2022), *PNAS* 119(4): faster responses predicted felt connection, for strangers and friends; outside listeners also read fast responses as connection; replies under ~250 ms are too quick to control consciously. One component used 66 students in 10-minute talks. — [Paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC8794835); [Summary](https://www.psypost.org/how-fast-you-respond-to-someone-during-conversation-is-a-signal-of-how-connected-you-are-study-finds/) **[S]**
- Templeton et al. (2023), *Phil. Trans. R. Soc. B*: long gaps are awkward for strangers, but among friends they marked moments of *increased* connection and were more frequent. — [Article](https://pmc.ncbi.nlm.nih.gov/articles/PMC9985966) **[S]**
- CANDOR: median gap between speakers +80 ms. Longer gaps predicted lower partner enjoyment (b = −1.00); amount of overlap did not (n.s.). Correlational. — [Preprint](https://arxiv.org/pdf/2203.00674) **[FT]**

**Endings** — Mastroianni, Gilbert, Cooney & Wilson (2021), *PNAS*, doi:10.1073/pnas.2011809118
- Only ~2% of conversations ended when both wanted; ~30% when at least one did. In the survey of familiar pairs (~800) about two-thirds had felt ready to stop at some point; in the stranger lab study (N = 252) ~69% had. Partner's desired length was misjudged by ~64%. In the lab, people on average wanted slightly *longer*. — [Harvard Gazette](https://news.harvard.edu/gazette/story/2021/03/researchers-find-conversations-dont-end-when-people-want-them-to/) **[S]**

**Topics**
- Yeomans & Brooks, "Topic preference detection" (**working paper**, not peer-reviewed as far as found): people's cues about whether a partner wants to stay on a topic are partly readable; segues suggest a topic is done, but explicitly closing one often masked a partner's wish to continue. — [HBS WP 20-077](https://www.hbs.edu/ris/Publication%20Files/20-077_e05e135c-b30d-4531-916e-c920460e9e40.pdf) **[S]**
- Switching topics more often is reported to raise enjoyment, but it traces to unpublished work (cited as "Yeomans and Brooks, working"). — [Cooney et al. 2020](https://doi.org/10.1016/j.copsyc.2019.06.032) **[FT]**
- Preparing topics briefly beforehand (reported as ~30 seconds; friends and roommates) improved enjoyment and flow. Abi-Esber, Brooks, Yeomans & Berger; I could not retrieve the paper. — [Poster](https://dlab.sauder.ubc.ca/sjdm/presentations/2020-Poster-Abi-Esber-Nicole-Topic-Preparation-Conversations~.pdf) **[S]**
- Brooks reports that which topics will go well is very hard to predict in advance. — [Greater Good](https://greatergood.berkeley.edu/article/item/10_scientific_tips_to_make_you_better_at_conversation) **[S]**

**Conversational receptiveness** — Yeomans, Minson, Collins, Chen & Gino (2020), *OBHDP* 160, 131–148
- Language-based measure; more receptive people were judged better teammates and advisers; receptive openings predicted fewer personal attacks on Wikipedia; training in a "receptiveness recipe" made writers more desirable collaborators. — [HKS](https://www.hks.harvard.edu/publications/conversational-receptiveness-improving-engagement-opposing-views) **[S]**
- Recipe "HEAR": Hedge claims, Emphasise agreement, Acknowledge the other view, Reframe positively. — [Northwestern handout](https://www.northwestern.edu/community-enrichment/docs/mcr-docs/mcr-conversationalreceptiveness.pdf) **[S]**
- A 2024 *JPSP* follow-up reports receptiveness spreads to the disagreeing partner. — [Record](https://spiral.imperial.ac.uk/handle/10044/1/114128) **[S]**

**Listening**
- Kluger et al. (2024), *J. Business and Psychology* 39, 295–344: meta-analysis, 144 samples; perceived listening r = .39 overall, r = .51 with relationship quality, r = .36 with performance (.21 without self-report-only studies). Correlational, with possible measure overlap. — [Article](https://link.springer.com/content/pdf/10.1007/s10869-023-09897-5.pdf) **[S]**
- Collins, Minson, Kristal & Brooks (2024), *JEP: General* 153(2), 473–494: listeners can successfully fake attention; speakers over-estimate how attentive partners are. Verbal responses (follow-ups, paraphrase, callbacks) are harder to fake. — [HKS](https://www.hks.harvard.edu/publications/conveying-and-detecting-listening-during-live-conversation) **[S]**

### Inferences
- Implication: no countdown timers on answers; say that pauses are fine, particularly for couples and friends.
- Implication: give an easy, face-saving "another card / we're done" control, and offer a natural stopping point after a few cards ("One more, or end here?").
- Implication: let users browse or preview a topic for a few seconds before the session.
- Implication: "stay on this" should be as easy as "next".
- Implication: for disagreement-prone cards, add a listener instruction: "First say back what you heard and one thing you agree with."

### Gaps
- **Interruptions:** no solid study linking interruption (cooperative vs competitive) to liking or closeness retrieved.
- No retrievable experimental estimate for topic-switching frequency. Itzchakov's experimental listening work was not reviewed.

## 6. Humour, levity, self-disclosure and advice-seeking

### Takeaway
Shared laughter tracks closeness and may raise perceived similarity. Humour that falls flat or offends costs status. Asking for advice raises, not lowers, perceived competence.

### Cited Findings
- Kurtz & Algoe (2015), *Personal Relationships*: 71 heterosexual couples describing how they met; proportion of time laughing *together* was uniquely associated with relationship quality. Correlational, small. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC4779443) **[S]**
- Kurtz & Algoe, experimental follow-up ("When sharing a laugh means sharing more"): shared laughter among strangers raised affiliation, most consistently via perceived similarity. Small laboratory literature; no replication found. — [Record](https://www.springerprofessional.de/en/when-sharing-a-laugh-means-sharing-more-testing-the-role-of-shar/11733488); [Summary](https://greatergood.berkeley.edu/article/item/how_laughter_brings_us_together) **[S]**
- Bitterly, Brooks & Schweitzer (2017), *JPSP* 112(3), 431–455, doi:10.1037/pspi0000079: eight experiments (samples ~120–500, several scripted). Successful humour raised status via confidence and competence; inappropriate jokes lowered it. Outcome is *status*, not closeness. — [Paper](https://faculty.wharton.upenn.edu/wp-content/uploads/2017/03/2016-54537-001.pdf) **[FT]**
- Brooks, Gino & Schweitzer (2015), *Management Science* 61(6), 1421–1435: advice-seekers were seen as more competent, especially on hard tasks, when asking the person directly and when that person was expert; no effect either way on easy tasks. — [Article](https://pubsonline.informs.org/doi/full/10.1287/mnsc.2014.2054) **[S]**
- Sprecher, Treger, Wondra, Hilaire & Wallpe (2013), *JESP* 49, 860–866: tested turn-taking disclosure vs one partner disclosing while the other listens, then swapping; predicted more liking, closeness, similarity and enjoyment with turn-taking. A 2015 follow-up reports turn-taking pairs experienced more of the processes linked to attraction. Sample sizes and effect sizes not retrieved. — [2013](https://www.sciencedirect.com/science/article/abs/pii/S002210311300070X); [2015, *Personal Relationships*](https://onlinelibrary.wiley.com/doi/abs/10.1111/pere.12090) **[S]**
- Related: receiving disclosure produced more liking and closeness than giving it. — [Sprecher, Treger & Wondra 2013 record](https://www.semanticscholar.org/paper/Effects-of-self-disclosure-role-on-liking,-and-in-Sprecher-Treger/e20657ff9adc02df4b39e2cb17258e144ede050f) **[S]**
- Collins & Miller (1994), *Psychological Bulletin* 116(3), 457–475: meta-analysis supporting three disclosure–liking links (disclosers are liked; we disclose to those we like; we like those we disclose to). Effect sizes not retrieved. — [PDF](https://labs.psych.ucsb.edu/collins/nancy/UCSB_Close_Relationships_Lab/Publications_files/Collins%20and%20Miller,%201994.pdf) **[S]**

### Inferences
- Implication: alternate turns card by card (or answer by answer), not long one-sided blocks.
- Implication: interleave playful cards that produce laughter *together* (shared memories, silly predictions) rather than asking someone to perform a joke. Avoid prompts that invite teasing at another's expense, especially on first dates.
- Implication: advice cards ("What would you do about X in my life?") are a low-risk way to show respect.

### Gaps
- No causal evidence on levity cards specifically; advice-seeking evidence concerns competence, not closeness.

## 7. Which question properties predict good answers and good follow-on talk?

### Takeaway
Evidence is strong-ish for *follow-up > new topic* and for *depth being better than feared*. I found **no controlled comparison** of open vs closed, concrete vs abstract, past vs hypothetical, self- vs other-focused, or positive vs negative questions on connection. Treat card-writing rules on these as hypotheses to test.

### Cited Findings
- Follow-ups outperform switches, mirrors and openers for liking and responsiveness (see §1). — [Huang et al.](https://gwern.net/doc/psychology/novelty/2017-huang.pdf)
- Broad questions were judged more sincere than very specific, loaded ones (d = .60; small side study). — [Brooks & Yeomans](https://www.hbs.edu/ris/Publication%20Files/Boomerasking_3ff8197e-bc22-4934-8e21-24a094a3df44.pdf)
- Self-written deep questions produced the same misprediction pattern as researcher-written ones. — [Kardas et al.](https://www.apa.org/pubs/journals/releases/psp-pspa0000281.pdf)
- Brockbank et al. (2026), *Proceedings of the Cognitive Science Society*: after 10-minute online chats, free conversation improved accuracy about a stranger's personality, and supplying more vs less "informative" questions made little difference: "deep questions may only be as good as the disclosures they elicit." Outcome is accuracy, not liking. Conference paper. — [Abstract](https://cicl.stanford.edu/publication/brockbank2026asking/) **[S]**
- Kleinert et al. (2026), *Communications Psychology*, doi:10.1038/s44271-025-00391-7: N = 492, text "fast friends". Greater disclosure *by the partner* drove closeness (AI partners exceeded humans in emotional talk when believed human; labelling them AI reduced closeness and effort). — [University release](https://uni-freiburg.de/en/artificial-intelligence-can-generate-a-feeling-of-intimacy/) **[S]**
- Novelty: speakers choose uncommon experiences and new stories, while listeners often prefer familiar ones because they are easier to follow. — reviewed in [Cooney et al. 2020](https://doi.org/10.1016/j.copsyc.2019.06.032) **[FT]**
- Aron et al. (1997) "36 questions" (escalating, reciprocal) is the obvious ordering template, and Kardas et al. drew deep items from it. I did not retrieve the original paper's effect size (see Gaps). — [Kardas et al.](https://www.apa.org/pubs/journals/releases/psp-pspa0000281.pdf) **[FT]**

### Inferences
- Working wording rules (hypotheses): open rather than yes/no; anchored enough to answer from memory ("a time when…") but not presuming an experience or opinion; invite shared ground, not only rare peak stories; escalate gradually; alternate who answers first.
- The app could A/B these itself (e.g., past-experience vs hypothetical wording), measured by time spent, "stay on this card", or a one-tap rating.

### Gaps
- Concrete/abstract, hypothetical/experiential, self/other focus, valence: no experimental evidence retrieved. A targeted database search is the next step.
- Aron et al. (1997): effect size and replication record not verified here.

## 8. Large corpora and group dynamics

### Takeaway
In CANDOR, conversations with strangers lifted mood; people rated as good conversationalists were more lively and visibly engaged listeners. In groups, airtime gets scarce and unequal and disclosure drops, so two-person card rules don't transfer directly.

### Cited Findings
**CANDOR** — Reece, Cooney, et al. (2023), *Science Advances* 9(13): eadf3197. 1,656 English video conversations between strangers, 1,456 people. Numbers below are from the [preprint](https://arxiv.org/pdf/2203.00674) **[FT]**; check against the [published version](https://pmc.ncbi.nlm.nih.gov/articles/PMC10065445).
- Mood rose from 6.12 to 7.32 (b = 1.20) after talking (no control group).
- Top- vs bottom-quartile conversationalists (partner-rated): slightly faster speech (+0.1 words/s), more variation in loudness, more vocal intensity, more semantically novel turns mixed with on-topic ones, more nodding *and* head-shaking and happier faces while listening. Small effects, algorithmically measured, correlational; some differ by gender.
- Longer turns went with enjoyment only under one of two turn-segmentation methods, so turn-length claims are analysis-dependent.

**Group conversation** — [Cooney et al. 2020](https://doi.org/10.1016/j.copsyc.2019.06.032), narrative review **[FT]**
- More people means less airtime each, shared out increasingly unequally; harder turn-taking; less and more ambiguous listener feedback; larger conversations often become two people with an audience.
- Likely (under-tested) result: more self-presentation, more silence, less intimate disclosure.

**Recap: how much to trust what**
| Finding | Status |
|---|---|
| Liking gap | Replicated widely (CANDOR, Sprecher 2025); individual variation |
| Substantive talk ↔ well-being | Replicated, correlational; small-talk penalty **failed** to replicate |
| Under-predicting connection with strangers/deep talk | Many studies, mostly one research network |
| Follow-up questions → liking | Experimental for question *count*; follow-up specificity partly correlational; speed-dating analysis disputed |
| Sensitive questions; boomerasking; humour and status | Multi-study single papers; no independent replication found |
| Topic switching; topic preference | Working papers |
| Question wording properties | Essentially untested |

### Inferences
- Implication for group mode: have the app choose who answers (rotate, including quieter people), keep groups to short answers plus one follow-up from a named listener, suggest splitting into pairs for the deepest cards, and set a lower default depth than couple mode.
- Implication for all modes: the strongest-supported product behaviours are (1) prompt follow-ups, (2) reciprocal turns, (3) reassure before depth, (4) close with something that tells each person they were enjoyed.

### Gaps
- No corpus of couples or friend groups comparable to CANDOR was reviewed; little causal evidence on turn-allocation in casual groups.
- Books named in the brief (*Mindwise*, *Supercommunicators*) were not consulted directly.
