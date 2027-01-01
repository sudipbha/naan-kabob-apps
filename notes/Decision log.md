# Decision log

Dated entries, newest first. Each one is a decision or feature that shaped
the project. (The full technical detail always lives in [[GUIDE]] — this log
is the *why*, in plain language.)

---

## 2027-01-01 — RING-0: films for the memory checks

The owner reached the memory check at the end of week 3 and asked where its
film was. Those had been left out.

- **Weeks 1 to 5 now have one,** before and after the answer. The numbers in
  the film are the numbers in the question, so it always matches.
- The check that returns three days later stays without a film on purpose. It's
  there to see what stuck.

## 2027-01-01 — RING-0: films for weeks 3 and 5

Every question in weeks 3, 4 and 5 now has its own film, 16 films in all.

- **Week 3:** the list that finds the real memory, two programs with the same
  address, how far an arrow moves, counting from zero, and a read that lands
  on two pages.
- **Week 5:** what wakes a program, what Clang builds, the verifier, where the
  answer goes, and the five steps to a first run.
- The older small moving pictures are gone. The films took their place.
- **Also fixed:** the confetti sometimes didn't show after a right answer.

## 2027-01-01 — RING-0: livelier sounds, and films for week 4

The owner said the sounds were boring and asked for fun and exciting ones.
He also wants a film on every question.

- **Arcade-style sounds.** A right answer now gets a drum, a quick tune and
  sparkles, and it changes every time. It grows with a streak. A wrong answer
  goes *boing*, so a miss feels light.
- **Five new films for week 4:** the receive ring, picking up in groups, the
  packet's sheet, the 0800 code, and the eight processors. They replace that
  week's small moving pictures.
- **Week 3 comes next.** He was in week 3, not week 4, so that week should have
  been made first.

## 2027-01-01 — RING-0: laptop and iPhone feel like one device

The owner plays on the laptop, then picks up the phone. Progress already
travelled, but the phone opened on Home and he had to find his place again.

- **The game now opens on the exact question** he had on the other device,
  answered or not. Put the phone down and the laptop moves on too.
- **The newest place wins,** and a device that's just sitting there never
  overrules the one being used.
- **It stays quiet when it arrives,** so a laptop in the next room doesn't
  start talking while he plays on the phone.

## 2027-01-01 — RING-0: a refresh keeps the question

The owner refreshed the page and the question he was on went away. Refreshing
always opened Home, and a question already answered counted as done, so
Continue moved on to a different one.

- **Now a refresh comes back to the same question,** with the answer and the
  second part of the film still there if he had answered. Labs, cases and
  memory checks reopen too.
- **Also fixed:** the film file could load twice when a question was answered
  before it had finished loading.

## 2027-01-01 — RING-0: the first film

The owner wants to see what's happening, not just read about it: where, what,
when, how and why. The city picture on the cards was nice but had nothing to do
with the question.

- **One question first:** *The stream went silent* (a program gets zero bytes).
  If he likes it, more questions get films in the same style.
- **Two parts.** Before the answer, a curtain hides the other computer, so the film
  sets up the question without giving it away. After it, the curtain opens.
- **Films can be watched again from Explore,** without redoing the question.
- **A cartoon drawn by the game, not a video file.** It loads fast, stays sharp,
  and every part can be paused or stepped through.

## 2027-01-01 — RING-0: brighter, bell-like sounds

The owner remembers how Duolingo's little sounds kept him going and wanted that
feeling here. Those recordings belong to Duolingo, so we wrote our own.

- **Right answer:** three bright bells going up, a bit higher with each one in a row.
- **Miss:** two soft wooden notes going down, never harsh.
- **Lab win and finished round:** a short chime, and a small fanfare.
- **To judge by:** does he enjoy it more, and remember more? Not just minutes in the app.

## 2027-01-01 — RING-0: the voice waits for you to think

The voice read the warehouse line, the question and the choices as one long
sentence. The owner couldn't take it in or think about the question.

- **It now pauses:** 4 seconds after the warehouse line, 4 after the question,
  and 2 after each choice.
- **A Pause button,** so he can stop on a hard part, digest it and resume.
  Resume backs up one second. It replaces Stop.
- **Voice speed in small steps:** 10, 20 or 30% slower or faster. He didn't want
  big jumps like 1.5x. The pitch stays natural and the thinking time stays the same.
- **"Go on ▸" skips a pause** when he's ready sooner. Answering early still works.

## 2027-01-01 — RING-0: cards you got right come back

The owner shared a set of slides about learning faster and asked for the ideas to go
into the game without changing the game. Most of them were already there: answer
instead of read, short rounds, pictures, stop when done.

- **The one gap:** a card answered right never showed up again. The game had been
  saving the day each card should return. Nothing used it.
- **Now one earlier card opens each round.** It returns after a day, then three days,
  then a week, and then it's done. It's marked "From earlier".
- **Rounds with cards are the same length.** The earlier card is one of the three right
  answers. Before a lab, a case or a memory check it is one extra quick card.
- **Nothing else moved.** Same questions, same sounds, same look, same saved progress.
- **Why this one first:** recalling something again days later, mixed in with new
  material, has the strongest evidence of anything in the slides.
- **Waiting for the owner:** two more small ideas. Think of the answer before the
  choices show, and say what you learned before the summary shows. He plays this first.

## 2026-12-28 — RING-0: a better picture for Lab 04, and Play it again

- **The owner caught a wrong picture.** Part 2 said an extra sticker pushed the
  code along. He pointed out that a sticker covers things, it doesn't push them.
  Now the printer adds an extra line and everything after it moves down, which
  is what really happens in a packet.
- **Finished labs have a "Play it again" button.** He couldn't find a way back.

## 2026-12-28 — RING-0: Lab 04 in warehouse words

The owner asked how the sorter could know a cut-off label was IPv4. It couldn't,
and the lab never said so. It also showed two green buttons that looked like
the answers but were really the broken settings.

- **Both parts are rewritten** around a half-scanned label and an extra sticker.
- **The starting settings are now amber and marked "now",** with a few words
  under each button saying what it does.
- **It now answers his question:** half a code isn't enough, because 08 00 and
  08 06 mean different things.

## 2026-12-28 — RING-0: a real Linux inside the game

The owner asked for a place to try things for himself. The labs only had a
pretend terminal that knows a few commands.

- **It's a real Linux,** a small separate computer running inside the page.
  Nothing done there can hurt the laptop or phone.
- **Three short experiments first,** on ideas he already knows: doors and
  sockets, pages and frames, and TCP against UDP. Then a free mode.
- **We built it ourselves from official Alpine Linux packages** instead of using
  someone's ready-made copy, so we know what's inside.
- **Not yet:** running his own eBPF programs. That needs more tools added.
- **A lesson:** it worked in Chrome but never started in Safari's engine, which
  iPhones use. Testing there first caught it.

## 2026-12-27 — RING-0: week 5 in warehouse words

The owner says warehouse examples make the ideas easy to get. Weeks 1 to 4 had
them, and week 5, the first real eBPF week, didn't.

- **One picture runs through the whole week:** a guard at the gate with an
  instruction card. The hook is where the card hangs, the verifier is the safety
  inspector, and R0 is the answer tray.
- **Everything in week 5 is rewritten:** the five cards, both lab challenges, the
  case and the memory check. The new lines are recorded in the same voice.
- **The answers didn't change.** The technical version is still one tap away on the cards.

## 2026-12-27 — RING-0: it reads the question to you

The owner wants to listen instead of read, and he doesn't like phone voices.

- **A recorded, natural voice.** *Read it to me* reads the question and each
  choice, then the reason after the answer. One tap turns it on for every question.
- **Same voice on the laptop and iPhone,** because the recordings come with the game.
- **Free.** The voice is an open one that was recorded once. No key, no monthly cost.
- **The old phone-voice option is gone.**

## 2026-12-27 — RING-0: the lab button you couldn't see

The owner picked 4094 in Lab 03. That was the right answer, and nothing
happened. The lab was waiting for another button, "Read 4 bytes", but it
looked just like the answers, and the text only said "test it".

- **The test button now looks different.** It has a ▶, a green outline, and
  it glows once you've picked something. This applies in every lab that has one.
- **Lab 03 says it in plain words** and names the button to press.
- **Winning a lab now has the chime and burst** that cards already had.

## 2026-12-27 — RING-0: a short code to link the phone

The owner opened the game on his iPhone and saw no progress. Nothing was
broken: the phone had never been linked. But linking meant getting a secret
22-character code from the laptop onto the phone, and nobody does that.

- **Now it's 8 characters** you can read off one screen and type on the other.
  It works once and expires after ten minutes.
- **The empty game asks.** A device with almost no progress shows "I already
  play on another device" on Home.
- **No account or password.** The game still can't know that two devices are
  yours until you link them once.

## 2026-12-27 — RING-0: moving pictures and a Refresh button

- **Eight cards now move.** A forklift drives three slots to show why p + 3 is
  12 bytes. Boxes line up on a ring. The picture waits before the answer, so it
  never gives it away, and plays the rest afterwards.
- **Only the next eight cards** (13 to 20), so the owner can say if they help
  before more are drawn.
- **Refresh on Home.** The owner asked for it because the installed iPhone
  version has no reload button.
- **Next, already agreed:** a button that reads the question aloud in a
  natural voice, not the robotic one built into the computer.

## 2026-12-27 — RING-0: a right answer you can feel

The owner played the simpler version, said it was much better and that he was
learning. What he had wanted all along was feel, not more content.

- **A real chime and burst** when an answer is right. The old sound was about
  four times quieter and easy to miss.
- **Answers in a row climb** in pitch, so a streak sounds like one.
- **A miss stays gentle:** one soft low sound, no punishment.

Only this changed. Labs still have their old sounds. The owner tries it before
the next step.

## 2026-12-27 — RING-0: right or wrong, plain words and short rounds

Four small additions to last night's version, all asked for by the owner.

- **Right or wrong, every time**, with the answer and one plain reason.
- **Warehouse pictures** before the question on the first 20 cards. The
  technical wording is still there for anyone who taps for it.
- **A small reward:** stars, XP and a list of what you now know.
- **Short rounds:** three right answers and the game says stop.

It still gets harder, but step by step. Topics 5 and up get plain words only
after the owner has played these and says they help.

## 2026-12-27 — RING-0 goes back to the version from last night

Overnight, the game was rebuilt around daily shifts, long reviews and a
20-question check. The owner played it and learned nothing from it.

- **What was wrong:** too complicated, too long, full of technical words, no
  clear "right" or "wrong" after an answer, and no reward.
- **What we did:** put back the version from 3:31 a.m. on December 27, before
  any of those changes. All progress is kept.
- **Automatic changes are off.** The game changes only when the owner asks.
- **The lesson:** the overnight version passed hundreds of automatic tests and
  still failed the only one that counts. Robots can check that a game works,
  not that a person learns from it. From now on, one small change at a time,
  and the owner plays it before the next one.

## 2026-12-26 — Voie 10, a French app built around ten minutes a day

The owner wants to be bilingual in thirty months, starting from almost zero,
with ten minutes a day. So there's a new app, **Voie 10** ("Platform 10",
which sounds just like "voix", French for voice). Each day is a ten-minute
train ride that ends with punching a ticket.

- **Ten minutes alone won't reach the goal**, and the app says so. It adds up
  to about 150 hours, and working in French takes about 600. That's why the
  app has Radio: hands-free episodes for the commute and chores.
- **Built first:** the whole engine plus Season 1, about two to three months
  of rides. Later seasons will be shaped by what the app learns.
- **It lives in this repo** because this one already publishes itself. It
  shares nothing with the restaurant apps.
- **Voices are computer-generated**, then checked by a speech recogniser so
  bad clips are caught before they teach a wrong sound.

## 2026-12-09 — The Champion plate card now matches the box that came

The first Champion case of 9-inch plates arrived. It's **RiteEarth P090**:
9-inch bagasse round plates, 500 per case, natural colour (barcode
10806494042024). Champion lists it as model **REBP090**. The card added on
Dec 3 had carried **BPR09**, a number taken from Champion's website for a
*different* 9-inch bagasse plate (a white one). That's the day-label lesson
again: a real number, but for the wrong thing.

The Champion card now reads "REBP090 · RiteEarth 9 in bagasse round plate ·
500/cs · P090". The "verify" and the TBC badge are gone, because the number
is confirmed by the box in hand and Champion's listing.

A Sysco case of the old Earth Plus plate (#7183992) arrived the same week.
Its sticker confirms 2 packs × 225 and an 8.7-inch plate, so the Sysco
backup card no longer asks to check its pack size.

## 2026-12-03 — 9-inch plates now come from Champion

The owner looked for the 9-inch plates in the Champion app and couldn't
find them. Only the Sysco app had them: Sysco Earth Plus paper plate
#7183992, from the July 10 invoice. Champion's catalogue has three 9-inch
plates. The owner chose to **buy them from Champion** from now on.

- **Champion app:** new "Plates 9 in (compostable)" card. It's Champion's
  9-inch white round bagasse plate (sugarcane fibre, compostable), 500 per
  case, counted in cases with a Max of 2. It's the closest match to the
  Sysco plate among Champion's three. The uncoated paper one isn't
  grease-proof, and the foam one isn't compostable.
- **Champion's number, BPR09, comes from its website**, which couldn't be
  opened here to double-check. So the card says "verify" and shows a TBC
  badge until the first invoice confirms it.
- **Sysco app:** the Earth Plus plate card is now a **backup**. It never
  goes on an order unless switched on.

## 2026-12-03 — Plastic teaspoons are ordered from Champion

A case of white plastic teaspoons on the shelf turned out to be from
**Champion**: RiteWare C2103, 1,000 per case. Champion lists it as
RWC2103, and its barcode (8 06494 05040 4) matches the box. Neither app
was tracking it. The Champion app had only the wrapped wooden cutlery
kits, and the Sysco app had a "Plastic spoons" card for Sysco's own brand
whose item number was never confirmed.

The owner chose Champion as the supplier:
- **Champion app:** new "Plastic teaspoons (white)" card. It's counted in
  cases with a Max of 2, and the order line reads "RWC2103 · RiteWare
  medium-weight teaspoon · 1000/cs · C2103".
- **Sysco app:** the "Plastic spoons" card is now a **backup**. It stays
  listed but never goes on an order unless switched on, in case Champion
  can't supply. Its Sysco number is still unknown, so get it from the rep
  before using it.

## 2026-11-14 — Earmark's Trending feed now goes live every day

Every morning a robot collects the newest AI articles for Earmark's
Trending tab and saves the list in the project. That part always worked.
But the website never updated after it, because GitHub won't let one
robot's save start another robot. The live Trending tab only got a new
list when some app change went out. The last one was on 4 November, so
the live tab was showing a list about ten days old (see
[[Incidents and lessons]]).

Now the feed robot starts the website update itself, right after it saves
a new list. GitHub allows this one kind of "please run" request from a
robot.

Decisions made along the way:
- **Publish only when something was saved.** If the feed didn't change,
  nothing is published. The feed rules didn't change either: only the feed
  file is saved, and a bad day still keeps the last good list.
- **Failures show.** If the website update can't be started, that
  morning's feed run shows as failed in GitHub instead of quietly
  succeeding.
- **One way in.** The website workflow had an old setting that was meant
  to follow the feed robot but never fired. It's removed, so a feed refresh
  started by hand doesn't publish twice. App changes still go live the same
  way as before.

## 2026-11-04 — Small film wrap now carries Sysco's number (#7435266)

Sysco sent the 24-inch film twice when we asked for the 18-inch one,
because our order line for it had no Sysco item number (see
[[Incidents and lessons]]). The Small film wrap card now reads "Sysco
Classic PVC film · 18 in wide, not 24 in · 2000 ft · #7435266", so every
order names the exact item. The number comes from Sysco's own listings.
The card shows a TBC badge until the first correct box confirms it. The
Big film wrap card (24 in, #0257790) is unchanged. Its number matches the
sticker on the box that came.

## 2026-10-25 — Rice clamshells: one case from Sysco every month

Our agreement with Sysco says we order the CLX200 rice clamshell from them
**once a month**. Champion still supplies the rest. The Sysco app now has a
"Rice clamshell" card that **puts 1 case on the first Sysco order of every
month by itself**. Once an order with it is marked as ordered, it stays off
until the next month starts, then comes back on its own.

It is **not counted in the Sysco app**. The clamshells all sit on one shelf,
and that shelf is already counted in the Champion app. Counting it in both
would count every box twice. So the Sysco card has no count box. It sits in
its own "Monthly" group at the end of the count walk, and it shows when this
month's case went out.

Decisions made along the way:
- **1 case a month** (150 containers, 2 sleeves × 75) as the starting
  amount. If the agreement says more, it's a one-number change. To change it
  for just one order, type in the card's "to order" box; 0 leaves it off
  that one order.
- **Sysco's own item number isn't known yet.** An online search found no
  Sysco listing for this Genpak container. The order shows the maker's
  number, "Genpak CLX200-CL", marked "SUPC pending", until the rep or the
  first invoice confirms Sysco's number. Champion's number (2353099) is
  never put on the Sysco order — the burger-bag lesson.
- The Champion clamshell card now has a note: when Sysco's monthly case
  arrives, type its 2 sleeves into Champion's Receive too. That keeps
  Champion's count and usage right, and Champion's order then only tops up
  the rest.

## 2026-10-24 — Smoothie lids: the order now asks Champion for the batch that fits

The 98 mm flat lids for the 16 oz smoothie cup (Champion KP-98-FL) all
arrive with the **same Krystalite label and barcode** (KGTKP98FL), but they
come from different factories underneath. The small factory label inside
each box tells them apart:
- Carton CIP02-00000423235, Cristal Plastic, UAE, made 20 Jan 2026 — the
  lids **don't snap** onto our cups.
- Carton KIP01-00000195286, made 27 Jul 2025 — they **click on** (a little
  looser than the original lids, but they hold).

Because ordering by code alone can bring either batch, the owner asked for
the warning to travel with every order. The lid card's order text now
reads "KP-98-FL · Krystalite KGTKP98FL · please send batch KIP01, made
Jul 2025 — batch CIP02 from Cristal Plastic, made Jan 2026, does not snap
on our cups", so the Champion rep sees it on each order. The card's
details also tell whoever checks in the truck to read the inner label and
test one lid on a cup before shelving the box. The Krystalite barcode,
seen on both boxes, is no longer marked "pending".

## 2026-10-15 — 4-cup drink carriers join Champion

The owner sent the item page from Champion's ordering app: "M510032 4 CUP
CARRIER TRAY PACTIV 300/CS", Champion item **550210**, $32.50 a case on
that day. It wasn't in either app.

It is Pactiv's EarthChoice 4-cup carrier (maker number M510032): molded
fiber from 100% recycled paper, PFAS-free, holding four 8–32 oz cups plus
a centre food tray — so it takes both smoothie cups. 300 per case.

The card sits in Champion's **Drinks** section after the milkshake straws,
counted in cases (part cases are fine, e.g. 0.5). The order line reads
"4-cup drink carrier (550210 · 300/cs · Pactiv M510032)": Champion's own
number first, the maker's number labelled with the maker's name, as the
burger-bag lesson requires. Max is one case; with no usage history yet it
reorders at half a case until two counts show the real pace.

## 2026-10-15 — "Did the orders arrive in full?": a supplier report in Receive

First of the new features from the trends plan. The owner's worst supply
problems this year were things that never came, or came wrong: a case of
burger bags that never arrived, a full case of sriracha instead of one
bottle. The app already knew what was ordered and what was received; it
just never put the two side by side.

Now the Receive tab does. Under "Recent deliveries" it shows, for the last
six orders, whether every line arrived in full, which lines came short
("got 1 of 2") or not at all ("none came"), an overall percentage, and any
item that has been short **more than once** — the pattern worth raising
with the rep.

Two rules keep it fair to the supplier:
- If nothing at all was logged for an order, it says "no delivery logged —
  not counted" instead of marking every line missing. Forgetting to check a
  truck in shouldn't look like the supplier failing.
- The newest order says "waiting for the truck" for a week.

To give the report a year of history, the app now keeps the last 104
deliveries and 52 orders (it used to keep 50 and 20). Phones should be
refreshed after this update; an old version trims the history back when it
saves.

## 2026-10-15 — Dinner napkins get a Sysco backup

Napkins come from **Champion** (RiteTissue dinner napkin, 2-ply, 2,400 per
case); the Sysco app never had a napkin card. The owner asked for a Sysco
backup in case Champion can't supply.

Sysco's closest match is its own-brand **Sysco Classic dinner napkin,
#5758271**: white, 2-ply, 1/8 fold, 15.8 × 16.8 in, 12 packs of 200 — the
same 2,400 per case, a slightly smaller sheet than Champion's 17 × 16.5 in.
Two others were passed over: a "cloth-like" Sysco napkin sold only 500 to a
case at a much higher price, and several from Sysco's US site whose numbers
aren't confirmed for Canada.

How it's set up, so the burger-bag mistake can't repeat:
- The Sysco napkin is a **Backup card in the Sysco app** (Packaging, after
  the spoons). It is listed but never ordered unless switched on in Levels,
  and if it ever is, it lands on the *Sysco* order where its number belongs.
- Champion's own napkin card only gets a **note** naming the Sysco backup.
  The note shows in the card's details, never in the order text, so the
  Champion rep never sees a Sysco number.
- The number came from Sysco's own-brand listing at a Canadian reseller (the
  same kind of source that gave the right day-label numbers), so the card
  says "verify" until a Sysco invoice shows it.

## 2026-10-01 — Sriracha gets its Sysco Shop code: 7236015

A message from the Sysco side — "anyone needs sriracha sauce? Sysco shop
code: 7236015, just code and sriracha sauce" — gave the number the card
had been waiting for, so it is on the card and the order line now reads
"Sriracha (Sriracha hot chili sauce · ONE bottle, not a case ·
#7236015) — 1 btl".

What the message did *not* say: the brand, or whether 7236015 is a
single bottle or the case of 12. The card therefore keeps its "TBC"
badge and no longer claims the brand in the order line (it used to say
Huy Fong); the note asks the owner to tell me if the first delivery is a
case or a different bottle. Same rule as the day labels: a number is
confirmed when the thing arrives and matches, not when it is quoted.

## 2026-09-20 — Sriracha for the burger sauce: one bottle, not a case

The owner wants plain sriracha (the Huy Fong "rooster" bottle) to mix
into mayo for the burgers — and only **one bottle**, not Sysco's usual
case of 12 × 740 mL. Two things came out of that.

**The card.** A Sysco card under Food, counted in bottles, Max 1. It
says plainly on the order line "ONE 740 mL bottle, not the 12-case", and
the note tells the rep it is a split-case single. The item number is
still "SUPC pending": Sysco's US catalogue lists this bottle as #2451417,
but the Canadian number may differ and the rule from the burger-bag
incident is that a look-alike number is worse than none. The rep
confirms it, the invoice proves it, then it goes on the card.

**The engine.** Until now every order line ended in "cs" (case), or
"bg"/"bx"/"bn" for a few items. A single bottle printed as "1 cs" would
have been read by the rep as one *case* — twelve bottles. So both apps
now understand a `btl` purchase unit: the Count card says "counted in
btl" and the order line says "— 1 btl". Tiny change, but it is the
difference between one bottle and a shelf of them.

Sysco Canada's ready-made spicy mayos were looked at as well
(Hellmann's Spicy Mayonnaise 2 × 3.78 L #5462896; Sysco Classic Chipotle
Mayo 2 × 3.78 L #5345323) and left off the list: the owner chose to mix
their own.

## 2026-09-17 — Day-label numbers confirmed off the dispenser; "verify" removed

The LabeLocker dispenser on the prep line turned out to carry Sysco's
own replacement-label sticker: "Removable replacement labels — Monday /
Lundi 6069821, Tuesday / Mardi 6069858, Wednesday / Mercredi 6069879,
Thursday / Jeudi 6069924, Friday / Vendredi 6069965, Saturday / Samedi
6070060, Sunday / Dimanche 6069799", prepared for Sysco Corporation,
Toronto. Every number matches the card it sits on, so the "verify" flag
came off all seven and each note now says where the number was read
from. The labels in the same photo are the small trilingual squares
(THURSDAY · Jeudi · Jueves, "Removable" on the face) — the product
is confirmed as well as the number. The dispenser itself is already on
the prep line, so the 7-day starter kit (#6069787) the Monday card used
to suggest is not needed — that suggestion is gone; only the single-day
rolls get ordered.

## 2026-09-16 — Day labels, second look: the small 1-inch ones, with the right numbers

The morning's seven label cards pointed at the wrong Sysco line. The
numbers on them (79738xx, "Food Safety Labels", 500 to a roll) were real
Sysco item numbers, but nothing ever confirmed what those labels *looked
like* — and 500 to a roll is the count of Sysco's bigger write-on labels
and of its dissolvable dots, not of the little square in the photo. The
owner's ask was specific: no big labels crowded with fields to fill in,
just a small label with the day's name in English, French and Spanish.

That is Sysco's **"Sysco Classic Label Daily [Day] Removable"** line: a
1-inch square, semi-gloss, removable, colour-coded by day, sold as 3
rolls of 1,000 per case — the same style as the rolls in the photo. All
seven days were traced to their own Sysco item numbers (Monday #6069821,
Tuesday #6069858, Wednesday #6069879, Thursday #6069924, Friday #6069965,
Saturday #6070060, Sunday #6069799), and the 7-day starter kit with wall
dispensers is #6069787.

The seven cards were re-pointed in place — same internal ids, so nothing
counted is lost. Because a case is now 3 rolls, **Max is one case (3
rolls)** and the app reorders when a day is down to its last roll. The
numbers were read from Sysco's own-brand listings at a reseller, not from
a Sysco invoice, so every card says "verify" until the first delivery
slip confirms them.

The lesson, folded into [[Incidents and lessons]]: a real item number is
not the same as the right product. Size, count and design have to be
confirmed before a card goes live — the number alone can be right and
still order the wrong thing.

## 2026-09-16 — The prep-tray day labels are now on the Sysco list

*(Superseded later the same day — the numbers below pointed at the wrong
Sysco label line; see the entry above.)*

The Monday/Tuesday/Wednesday labels on the prep trays were never in
either app. They come from **Sysco** — Champion has nothing like them
(their label range is retail price stickers: "SPECIAL OF THE WEEK",
"GROUND TODAY AT"). A photo of the rolls confirmed the type: trilingual
English/French/Spanish, colour-coded, with "Removable" printed on the
face.

The thing that shaped how this got built: **Sysco sells the days one at
a time.** There is no single "week of labels" item in their catalogue —
Monday is its own item number, Tuesday is another, and so on. So the app
now has **seven cards**, one per day, each with its real Sysco number,
counted in rolls (one roll of 500 per case), Max 2 rolls, reordering at
1. One card for "labels" would have been tidier to count but useless to
order from: it could never tell the rep *which* day ran out — the same
trap that lost a case of burger bags last month.

A 7-day starter kit does exist — one roll per day plus wall-mount
dispensers — but it is not in Sysco's online catalogue, only on reseller
sites, so the Monday card carries a note to ask the rep for it on the
first order and reorder single days here afterwards. Also noted on every
card: these are **removable, not dissolvable**, so they must be peeled
before the tray is washed.

## 2026-09-15 — A second bowl size: 24 oz joins Champion

The 32 oz bagasse bowl is a big portion, and the owner wanted a smaller
one. The honest constraint turned out to be the **lid**: RiteEarth's
low-dome lid (BL85LD) fits only the "8500 series" bowls, which is the
24, 32 and 40 oz. The 8 oz and 12/16 oz bowls Champion also sells are a
different mould in a different series — no lid listed for them at all —
so the 8 oz was out on two counts: too small, and it would have meant
serving open or hunting for a second lid.

So Champion now tracks **Bagasse bowl 24oz** (BC8524) next to the 32 oz,
under Bowls. Counted in sleeves, 4 sleeves of 75 to a case — that split
is confirmed on Champion's own listing this time, so no "verify /case"
guess. Max starts at 4 sleeves (one case) because it is an unproven
size; raise it in Levels once the real pace is clear. One deliberate
gap: the card carries **no usage baseline**, because nobody knows yet
how the two sizes will split. Until two counts exist the app won't
guess a run-out date — it simply puts the bowl on the order when the
count hits the reorder point, then learns the real rate from the
counts. The 32 oz card is untouched, and the existing lid covers both.

## 2026-09-06 — Earmark's queue shows the newest article on top

The owner's ask, verbatim: "the new articles should be in the top, not
the other way around." Until now a freshly pasted article landed at the
bottom of "Up next", under everything older — with a dozen articles that
meant scrolling to find what you just added.

The list now shows newest first. Under the hood nothing about the data
changed — articles are still stored oldest-first, which the cross-device
sync and the Claude/ChatGPT feed ("last one is the newest") depend on —
only the display is flipped. Three things follow the list so it all
stays consistent: **Move up** moves an article toward the top (newest),
the big play button with nothing selected starts at the top, and when an
article finishes, autoplay continues to the next unplayed one *below* it,
the way you'd read the list. The AI voice warm-up now pre-fetches the
top article too.

One bug fixed on the way: "Move up" used to swap only the list slots,
so the sync (which orders by creation time) would silently put things
back the next time it ran. Moving an article now swaps the two creation
times as well, so a manual order sticks and travels to your other
devices. Covered by a new test (display order, move-up surviving a
re-sort, next-article direction); the full Earmark suite passes.

## 2026-09-05 — Burger bags move to Champion; Sysco becomes the backup

A Sysco order for the McNairn foil burger bags (item 321701) was never
filled — and the research explains why: **Sysco doesn't sell that bag,
or any foil hamburger bag.** The "#321701" on the Sysco card was
McNairn's own catalogue number, not a Sysco item number, so the rep had
nothing to match it to. McNairn still makes the bag, and **Champion**
stocks the McNairn foil-bag line (their listed size is the 321601,
6 × 0.75 × 6.75 in; the large 321701 is the one to ask for).

So the cards swap roles. Champion now carries **Burger bags** as a
regular item under Packing / Expo — counted in packs, Max 8, reorder at
2, Champion SKU pending until it shows on an invoice. The Sysco card
stays as a **Backup** with an honest identity: Sysco's nearest product
is a 6.75-inch *square* fold-over foil sandwich bag (#5990955, verify),
not a gusseted burger bag — good enough in a pinch, and the card says
so. Counts already logged under the Sysco card carry over untouched.
See [[Incidents and lessons]] for the rule this leaves behind.

## 2026-09-01 — Security pass on Earmark: a poisoned sync row can't brick the app

A security review of Earmark turned up one real weakness worth fixing.
The cloud copy that lets your library follow you between devices lives in
a row anyone can write to (that's the price of no login — the key is
public, as we've always known). The app trusted the *shape* of whatever
came back: it took the article's sentences and paragraphs exactly as
given. A paragraph says "read sentences 1, 2, 3"; if a bad or garbled row
said "read sentence 999" when only three existed, the app would reach for
a sentence that isn't there and throw an error — and because that happens
while drawing the screen, every device that synced would show a **blank
page**. It didn't need an attacker either; a half-finished write or a
bug on one device could do it by accident.

The fix: before Earmark trusts any article — from the cloud, or even from
this device's own saved copy — it now checks the body is well-formed,
keeps only paragraph references that point at a real sentence, quietly
repairs or drops the rest, and skips anything with nothing left to show.
Titles were already shown as plain text (so a title can't smuggle in
code) and web links were already restricted to http/https; those held up.
Net effect: bad data can no longer crash the app, and no normal article
looks any different. Covered by a new test that feeds the app a
deliberately hostile sync row and confirms it stays up; the full Earmark
test suite still passes.

## 2026-08-30 — The leftover box's Sysco card gets a real identity

The Sysco app's "FOH / leftover box" backup card used to just say
"Same as Champion PP-188" — with a link to Champion's website, which is
no use at all to a Sysco rep. The real Sysco equivalent is now on the
card: **Sysco Earth Plus MFPP hinged container, 9 × 6, white** — same
mineral-filled polypropylene, same microwave-safe hinged design as the
Champion Leftovers box, sold as 2 packs of 135 (270 a case instead of
Champion's 200). The Sysco item number **#7064473** comes from a Sysco
reseller listing that has matched real SUPCs before, so the card says
"verify" until an invoice confirms it. Still a Backup card — Champion
stays the main source for this box.

## 2026-08-30 — Sysco gets a backup for the jumbo toilet roll

The washroom's jumbo toilet roll comes from Champion (Snow Soft
SUNJ700). Sysco sells a near-identical house-brand twin — Sysco Classic
jumbo jr. bathroom tissue, 2-ply, 8 rolls × 1,000 ft to a case, same
big-roll dispenser format — so the Sysco app now carries it as a
**Backup** card: full identity ready to order from if Champion ever
shorts the roll, but parked at the bottom of the count (backups don't
join the daily walk). The Sysco item number is pending from an invoice;
the Sysco To Go listing doesn't show numbers without a login. Champion
stays the main source — this is insurance, not a switch.

## 2026-08-24 — Earmark becomes a richer AI reading desk

Three changes now work as one. First, a saved web article can keep useful
diagrams and pictures in their original places instead of becoming text only.
Earmark stores safe links to those pictures, not copies: the publisher still
hosts them, they need the internet, and they may disappear if the source moves
or blocks outside viewing. Tiny trackers and unsafe links are rejected.

Second, summaries and explanations now offer an exact choice of OpenAI's Sol,
Terra or Luna API model. This is bring-your-own-key: the key stays on that
device, API use is billed separately from a ChatGPT subscription, and Earmark
never quietly swaps a chosen premium model for a cheaper one. Each generated
version says which model made it and can be regenerated.

Third, **Trending AI** is a daily shortlist of technically useful AI research,
engineering posts and expert newsletters. The automatic scan rejects market
gossip, funding stories and thin promotion. Its published JSON contains only
titles, source links, short feed excerpts and selection notes—not copied
articles. If too few feeds work or too few strong items survive, the refresh
fails and the last good list stays in place.

The release gate now opens Earmark in an isolated browser with made-up article,
image, AI and Trending responses. It checks rich import and reload, exact model
provenance and regeneration, adding a Trending item to the queue, and the
metadata-only feed rule before an eligible pull request can auto-merge. Pages
also checks the live Earmark marker after deployment.

## 2026-08-20 — Earmark asks about sync itself (one tap, once per device)

Fair question from the owner: "why do I have to click on sync?" The
answer is that Earmark is a public web page and the cloud library is
one shared pot — if sync switched itself on for everyone who opened the
link, any stranger visiting the app would silently merge their pasted
articles into the owner's library, and read the owner's. The one tap
per device is what says "this device is mine."

So instead of hiding the switch in settings, the app now asks up front:
a small card on the home screen — "Sync this device?" — with a one-tap
**Turn on sync** button, shown until the device either says yes or "Not
now" (which is remembered; the switch stays under the gear for later).
One tap, once per device, and after that everything is automatic.

## 2026-08-20 — Earmark articles now follow you across devices

Until today each browser kept its own separate Earmark library — an
article pasted on the desktop stayed on the desktop, and the cloud copy
Claude reads just mirrored whichever device pushed last. Discovered the
hard way: a desktop paste that Claude simply couldn't see.

Now the sync toggle (gear → "Sync my articles across devices") does the
full job. Turn it on on each device and they all show **one library**:
articles added anywhere appear everywhere (reopen the app or tap ↻),
your place in each article and the played checkmarks carry over, and
Claude reads the combined set. Under the hood every article carries a
content fingerprint — so the same article saved on two devices counts
as once, never twice — and every device merges the cloud copy into its
own before writing back, so two devices can never overwrite each other;
if they disagree about progress, the most recent change wins. The safety
rule stays: article text only — keys, settings and stats never leave the
device, and anyone with the link can read the shared articles.

Tested with a simulated phone and desktop sharing a mock cloud: both
directions sync, no duplicates, played marks carry, the reading format
Claude depends on is unchanged, and the full 12-test regression suite
still passes.

## 2026-08-20 — Claude learns Earmark by itself (a "skill")

The Share-with-Claude link from earlier today works, but you had to
paste the link and re-explain it in every new chat. The fix is a
**skill** — a small instruction card saved to your Claude profile that
tells Claude what Earmark is, where the shared library copy lives, and
how to read it (last article in the list = newest; "played" = already
listened). With it installed, "summarize the latest earmark article"
just works in Claude or Cowork, no pasting.

Before shipping it we tested three real questions two ways. With the
skill, Claude got all three right against the live library: it
summarized the actual newest article, listed exactly the 7 unplayed
ones, and found the right saved article even when the question never
said "Earmark". Without the skill it went 0 for 3 — one run decided
Earmark was an accounting website, one gave up, and one confidently
summarized the *wrong* document it found elsewhere.

The install file was sent in the chat (tap "Save skill"). A copy of
the skill lives in the repo at `.claude/skills/earmark-library/` so
coding sessions here know about it too. It only sees what the app
shares, so "Share with Claude" (gear → toggle) has to stay on.

## 2026-08-20 — Order lines are numbered, and the whole message shows

Two small quality-of-life fixes to the order text, both apps. First:
every item line now starts with its number ("1. Water bottles … 2.
Apple slices …"), so the rep can tick items off and nobody loses their
place reading a 12-item order aloud — emergency orders count their
lines the same way. Second: the text box used to size itself by
counting line breaks only, so on a phone — where long lines wrap — the
box came up short and the top of the message quietly hid behind an
inner scroll. It now accounts for wrapped lines and shows the whole
message, top to bottom.

## 2026-08-20 — The Sysco app gets a white Sides box twin

The 28 oz sides container the restaurant packs from the Champion app
(RitePak, 8×6 combo) has a near-identical Pactiv twin — VERSAtainer
NC868, white base with a clear lid, same 150 to a case, microwaveable
polypropylene — and Sysco carries the Pactiv line. So the Sysco app
now has its own **Sides box** card: counted in sleeves like the
Champion one, Max 12, verified against Pactiv's official product page.
The Sysco item number is still pending from an invoice (the card says
so); the order line carries "NC868" so the rep knows the exact product
— and the card notes that the same container comes with a black base
(NC868B) if white is ever out of stock. Both apps track a Sides box
for now, same as the mop heads: once a main supplier settles, flip the
other one to Backup in Levels so it drops out of the daily count.

## 2026-08-17 — Full free articles, always with the source named

If a story is free to read, The Ledger now pulls the whole piece — not
just the two-line RSS teaser — and still names the publisher at the top
with a link back to the original. Anything that looks gated (a subscribe
wall, a login) is left as a summary plus “Read the original”. The FT,
WSJ, Bloomberg and The Economist are never fetched.

## 2026-08-17 — The Ledger now loads real stories, not just samples

The first version looked right but stayed on the bundled sample briefings.
Phones cannot read most RSS sites directly, and the public CORS proxies
were failing, so nothing live arrived. The Ledger now ships a
`headlines.json` file of real public stories (CNBC, BBC, NPR, the Fed,
free blogs) next to the app, so the phone always has journalism on first
open. It still tries to refresh live, a few feeds at a time, and keeps
the last good set on the device.

## 2026-08-17 — The Ledger: a free finance reader next to Earmark

A new app lives at `ledger/` and on the home page: **The Ledger**. It is a
quiet, newspaper-style reader for finance, markets and economics that only
uses public RSS feeds (Reuters, official banks, free blogs — never the FT,
WSJ, Bloomberg or The Economist, and never a paywall). If the live feeds
cannot load, a small set of sample briefings still fills the page.

Listen works the same way as Earmark: paste your own OpenAI key once, it
stays on the phone, and the article is read aloud. No key? The phone’s own
voice still works. Saved stories stay on the device. This is not part of
the inventory apps; Sysco and Champion are unchanged.

## 2026-08-15 — Milkshake straws join the Champion app

The Stone straws box on the shelf turned out to be a Champion catalog
item (ST027000: 8-inch wrapped milkshake straws, 400 to a box, 6 boxes
to a case), so Champion now tracks it — counted in boxes, Max 6 (one
full case), reorder at 2, under Drinks. One honesty note baked into
its "What's in it" panel: the product is sold as "bio-degradable", but
the maker's own spec sheet lists the material as plastic — a
biodegradable plastic, not paper — and the card says so plainly, the
same way the glove cards lead with what's physically true. (Champion
does sell a paper version, ST400140, if that ever matters.) The Sysco
app keeps its own separate straw item (the thinner 6 mm paper straws);
the two are different products, not a backup pair.

## 2026-08-14 — Ketchup packets: the real case is 1000, not 504

A photo of the case on the shelf settled it: the ketchup packets are
Heinz single-serve, **1000 × 8 mL to a case** (8 L total, Heinz code
00331) — not the "504/8 mL" the card claimed. The card, its product
link (now the official Heinz Canada foodservice page for this exact
case) and the order text are updated to match. The old Sysco item
number was removed the way the spoons number was: it may belong to the
smaller case, and a number that might point the rep at the wrong
product is worse than none. The real SUPC gets baked in when it shows
on an invoice — until then the card says "SUPC pending" and the order
line carries the Heinz code. Counts are in cases either way, so
nothing else changes: Max 2, same recipe, same allergen all-clear.

## 2026-08-13 — The order text is always live; notes get their own box

The freeze-on-edit design (and yesterday's red warning that patched over
its worst symptom) is gone. The owner called it: ordering is back and
forth — change a count, tweak a number, change it again — and a text
that stops updating the moment you touch it fights that. "I should be
able to change it whenever I want."

New shape, both apps: the order text is **read-only and always matches
the order** — every recount and every "to order" change shows up in it
instantly, right up to the moment it's sent. The reason people edited
the text — adding a line for the rep — has its own **"Note for the
rep"** box underneath: whatever is typed there is added to the end of
the message and *stays*, through every change and even closing the app,
until Mark as ordered clears it for the next cycle. So nothing can go
stale and nothing can be lost. As a bonus, each order line now carries
the item's alternate/SUPC number automatically when the app knows it,
so the rep gets both numbers without anyone typing them.

## 2026-08-13 — An edited order can't quietly drop items any more

Editing the order text freezes it, by design — the app stops rewriting
what you typed. But the owner edited the text first and set custom
order numbers afterwards, so three items (fries, water, apple slices)
showed in the order list at the top yet were missing from the text that
would actually be sent. Four cases of fries would have gone unordered.

Both apps now compare the edited text against the live order list: if
an item on the order isn't in the text, a red line names it and says
the order changed after the edit, with "restore app's version" to
rebuild. The freeze still holds — nothing is rewritten behind your back
— but it can no longer hide a missing item.

## 2026-08-12 — The real reason two items didn't receive

First guess was wrong: the owner showed the sent order and both the
hand towel and toilet paper were plainly on it. Driving the whole cycle
in a browser — build order, mark as ordered, receive with the green
button — showed every item landing correctly, so the engine was fine.

The gap was between *sending* and *logging*. Tapping "Open in Messages"
hands the phone to Messages; iOS often discards the web page while
you're away, and the "Sent it? → Mark as ordered" prompt lived only in
memory. Come back, prompt gone, order never logged. Receive then
prefilled from the *previous* order — which shared most items but not
those two, so most of the delivery looked right and two items silently
didn't.

Two fixes: the "Sent it?" prompt is now saved on the phone, so it is
still waiting when you come back from Messages; and if an order was
sent but never logged, the Receive tab says so in amber instead of
quietly using the older order. The green button also names the order it
is filling from, so a stale one is visible at a glance.

## 2026-08-12 — "Everything arrived" only ever meant "everything ordered"

A Champion delivery came in, the owner tapped the green button on
Receive, and the toilet paper and hand towel didn't move. The engine
turned out to be fine — a test that receives a delivery containing both
items adds them correctly. The catch was the button's promise: it fills
**only the items on the last logged order**, and those two weren't on
it, so they stayed blank with nothing to explain why.

The button now says what it actually does — "Fill in the N items from
‹date›'s order" — with a line underneath: "Only fills what was on that
order — anything else the truck brought, type it in below". Same words
in both apps. The lesson for future changes: a one-tap shortcut has to
name its own limits, or it reads as a promise it never made.

## 2026-08-10 — The app stays where you left it

Switching tabs or minimizing the app used to throw you back to the top
of the list — mid-walk, that meant scrolling back to find your place
every single time. Now each tab remembers its own scroll spot, and
leaving the app (or even a full reload when the phone restarts the
page) brings back the same tab at the same spot. Counting can continue
from exactly where it left off.

## 2026-08-10 — The spoons card was the wrong spoons

The Sysco card said "Serving spoons 10 in" (a big Sabert serving
utensil) — but what the restaurant actually buys is small white plastic
spoons, cutlery-kit size. The card is now "Plastic spoons (small,
white)": Sysco Classic, medium-heavy weight, 1,000 to a case. The old
Sabert item number and product link were removed so the rep can't be
pointed at the wrong product again; the real Sysco item number is
marked pending until it shows on an invoice. Counts carry over — the
item keeps its identity, only its description was wrong.

## 2026-08-10 — Typing 0 now means "skip it", not "ask the app"

The owner typed 0 in the "to order" box to keep an item off the order —
but 0 had always meant "back to automatic", so in weekly mode the app
immediately put the item right back on the list with its own number.
That rule dated from the days when the fear was silently muted items;
weekly mode made it backfire. New rule in both apps: **typing 0 means
order zero** — the item drops off the order and the box shows an amber
"skipped" label so it's never silent. **Emptying the box** is now the
way back to automatic. And when an order is marked as ordered, all
manual numbers (including skips) clear, so each cycle starts fresh from
the app's math.

## 2026-08-09 — Your order number is yours now

The custom number typed into the "to order" box kept getting wiped: any
recount, ± tap, or Max change silently reset it to the app's suggestion.
That was an old deliberate rule ("a fresh count should recompute the
order"), but in practice it fought the owner — set a number, touch the
count, number gone, again and again. The rule is removed in both apps:
a manual order number now stays until the owner types 0 to clear it.
The amber "manual · 0=auto" label and the Order tab's "your number, not
the app's" note still make it obvious when the app's math is being
overridden.

## 2026-08-09 — Biscoff crumbs join Sysco (the small case)

Lotus Biscoff cookie crumbs are now tracked in Sysco, counted and
ordered in single 750 g bags. Lotus sells crumbs as a 7.5 kg bulk bag,
a case of 8 × 750 g bags, or per pack — and the owner buys ONE pack at
a time, so the card (and the order text the rep sees) says exactly
that: "single 750 g pack — not a case, not the 7.5 kg bulk". Max 2
bags, reorder at 1. Same allergens as the cookies: wheat/gluten and
soy; vegan and nut-free per the maker. SUPC still pending from an
invoice.

## 2026-08-03 — The Reset button is tucked away

The red "↺ Reset" button in the Count header — the one that wiped every
on-hand number for a from-scratch recount — is hidden in both apps. The
owner never uses it, and a destructive button nobody uses is just a tap
waiting to go wrong. The machinery behind it is still in the code, so it
can come back with one small change if a full recount is ever wanted.

## 2026-08-03 — The order message can be edited before sending

The order text at the bottom of the Order tab used to be
take-it-or-leave-it. Now it's a text box: tap into it to fix wording or
add a note for the rep ("deliver before 11am please"). While edited, an
amber "✏ edited by hand" chip appears with a restore button, and the app
stops rewriting the text underneath you. Send order, Open in Messages,
Copy and the order log all carry exactly what was typed. One thing to
know: the quantities the app *remembers* — what Receive expects, the
"ordered" chips — still come from the app's own numbers, so to change
how much to order, use the "to order" box on the item's card. The text
editing is for words, not math.

## 2026-08-02 — Mop heads join the Champion app

The Champion invoice showed mop heads are ordered from Champion too
(TS3016, 16 oz cotton cut-end, white, 12 per case), but only the Sysco
app tracked them. Champion now counts them as well — in heads, 12 to a
case, Max 12, reorder at 3 — with the cotton material in its "What's in
it" panel. Both apps track mop heads for now; whichever supplier ends up
as the fallback can be flipped with the Backup toggle in Levels. The
same invoice also caught a product switch the owner confirmed: the
jumbo toilet roll is now SUNJ700 (Snow Soft 2-ply, 1,100 sq ft) instead
of the old SUNJ600, so the card, its details and its product link were
updated — still counted in rolls, 8 to a case, so nothing else changes.

## 2026-08-02 — Every item can now answer "what's in it?"

Both apps got a **"What's in it"** panel inside each item's Levels sheet:
declared allergens (amber warning, or a green "no priority allergens
declared"), a "may contain" line, the ingredient or material text, a safety
line for cleaning chemicals, and a product link. A fleet of research agents
combed manufacturer and Canadian retailer pages for all 78 items; every
food and glove allergen claim was then re-checked by an independent
verifier before being allowed into the app.

The rules behind it, because allergy answers have to be honest:

- **Verified or invisible.** An allergen line only shows if the verifier
  confirmed the source really says it. Claims that couldn't be confirmed
  were dropped — a missing panel means *unknown*, never "allergen-free".
- The verifier earned its keep: the glove pages didn't clearly declare
  "latex-free", so instead of quoting a claim the sources don't make, the
  app leads with what's physically true — vinyl and poly gloves are
  plastic, not rubber.
- Every allergen line comes with a reminder to confirm on the package
  label, because makers change recipes without telling anyone.

Coverage: 76 of 78 items carry info; 6 have real allergen warnings
(flour, fries, Biscoff cookies and spread, paneer — which also lists
possible traces — and the Doogh), 11 carry a verified all-clear, and 53
got new product links. Two honest blanks remain: the logo smoothie cup
and the Champion app's poly gloves.

Two follow-ups were settled by the owner's July 13 Sysco invoice: the
paneer's package brand "Asli" turned out to be Nanak's own product line
(asli means "genuine"), so the baked Nanak label was right all along —
and the invoice's "YOGURT DRINK AYRAN NAAN MINT" line confirmed the
Doogh is dairy, so it now carries the milk allergen warning. Both items
also got their real Sysco item numbers from the invoice.

## 2026-08-02 — The coding journal itself

Created this `notes/` folder and a small sync program so the project's story
mirrors into the owner's Obsidian vault automatically. From now on, every
coding session that ships something notable adds an entry here in the same
change. See [[Obsidian sync setup]].

## 2026-08-02 — Champion tries weekly ordering

Champion's Order tab got a switch: the normal **Tue & Fri** schedule, or a
trial **Tue only** mode. The weekly mode assumes a Sunday-evening count
("order Sunday evening"), covers nine days of demand through the *next*
Tuesday, and puts every item that won't last that long on the order — no
item can safely skip a cycle when there's only one truck a week. A new
🚨 **Emergency order** button is the safety valve if something runs short
mid-week; the header counts how many emergencies the trial has needed, which
is the honest measure of whether weekly ordering actually works.

## 2026-08-02 — Backup items stop cluttering the count

Items marked BACKUP (stocked as a fallback but ordered from the other
supplier) now sink to the bottom of the Count list in every sort mode, in
their own grey group. They were never supposed to be counted or reordered,
so they no longer sit in the middle of the walk.

## 2026-08-02 — Lotus Biscoff, decoded from the price list

The Biscoff cookies and spread got their real pack sizes taken from the
owner's price list, and their "Product details" links now point at the
official Lotus Canada pages.

## 2026-07-30 — The apps learn Canadian holidays

Two changes that belong together. First: Ontario holidays now count as
*busy* days (like weekends) in every calculation — usage rates, run-out
projections, and order sizes. Second: when a delivery day lands on a
holiday, the truck moves **earlier**, never later — a Friday holiday means a
Thursday truck — because the weekend rush still has to be stocked either
way. The Order tab explains it whenever a holiday affects an order.

## 2026-07-28 — Earmark joins the repository

A personal newsletter read-aloud app, completely separate from the inventory
system. It shares the repository and the website, nothing else. Later
sessions gave it AI voices, PDF import, listening stats, and article Q&A.

## 2026-07-23 — Merges get a safety gate

After a bad experience (see [[Incidents and lessons]]), the auto-merge
robot now refuses to merge any change until an automatic browser test has
opened both apps and rendered **all five tabs** for real. A syntax check
alone is not enough — this gate exists because we proved that the hard way.

## 2026-07-16 — An illustrated guide for humans

A user guide with real screenshots went up at `/guide/`, linked from inside
both apps (the 📖 button). GUIDE.md stays the technical contract; the
illustrated guide is the friendly version.

## 2026-07-05 — Three foundations in one day

- **GUIDE.md was created**: one document that describes exactly how the apps
  behave, kept up to date by rule in every change since. It is the contract.
- **Stock aging**: the apps stopped pretending a three-week-old count was
  still true. Numbers now age down by each item's real usage rate, and cards
  say "est · counted ‹date›" so an estimate is never mistaken for a count.
- **Netlify was frozen** after its account ran out of credits. GitHub Pages
  has been the one and only live host ever since.

## Before July 2026 — the founding

The first ~50 changes predate this log's visible history: the two inventory
apps themselves (Sysco for dry goods and chemicals, Champion for packaging),
the counting-unit system, the five tabs, cloud sync between devices, and the
Tue/Fri ordering math. The best record of that era is [[GUIDE]] itself.
