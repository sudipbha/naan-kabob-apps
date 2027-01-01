# RING-0 · Kernel Arcade

[Open RING-0](https://sudipbha.github.io/naan-kabob-apps/ring-0/) and tap **Continue**. The home screen names the next activity, explains why it matters and shows your position. Use **Next** after each result. **Explore** holds settings, device sync and available practice. **Focus** opens a temporary break and returns to the current activity without recording the break.

## One guided path

The 52 weeks contain 260 steps. Later activities appear as you reach them.

| Weeks | What you do before the weekly memory check |
| --- | --- |
| 1–12 | Solve the card set, fix two incident challenges and investigate a case. |
| 13–36 | Predict a result, run a model, replicate it and defend your interpretation. |
| 37–48 | Make a prediction, rebuild an earlier lab and run two related experiments. |
| 49–52 | Predict, run and replicate, then complete a stage of the research notebook. |

Previous solves count toward completion. Old manual calendar ticks give no credit. To earn **learned**, solve a fresh example without hints and solve a different one from memory at least 72 hours later. A mistake brings the idea back for practice. Explaining an answer in your own words is for self-assessment. The app does not grade prose.

## Cards come back

A card you answered right opens a later round: a day later, then three days after that, then a week after that. After the third return the card is done. Home says *First, one card from earlier* when one is due, and the card is marked *From earlier*.

- One per round, the most overdue first. It counts as one of the round's three right answers and gives no XP.
- The first and third return use the card's second example. The second return uses the original wording.
- A miss shows the answer and a fresh example, and the card starts again from one day.
- A retry or a memory check that is already waiting goes first, with no card in front of it.
- Before a lab, a case or a first memory check it is one extra quick card. Set `comebackEvery` to `false` in `index.html` to open card rounds only.
- It reads the due dates the game already saved, so older saves need no change.

## Try the terminal in Lab 01

Open **Terminal** in the lab. Run `ip -br addr` and find `127.0.0.1` on `lo`, the interface that keeps traffic on this computer. Run `python3`, then type these lines one at a time or paste the whole block and tap **Run**.

```python
import socket
s=socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.bind(("127.0.0.1",9000))
t=socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
t.sendto(b"HELLO",s.getsockname())
s.recvfrom(3)
```

The sender reports five bytes. The receiver returns `b'HEL'` and the sender's address. UDP discarded the last two bytes because the receive buffer had room for three. Send the message again and try `s.recvfrom(5)`. What changed?

- On a touch screen, Return adds a line. Tap **Run** to execute.
- On a desktop, Enter runs and Shift + Enter adds a line. Use the history arrows to edit an earlier command.
- Use `exit()` to leave Python. In the shell, try `help`, `clear` or `reset`.
- Return to the lab to solve the challenge. Terminal practice awards no stars. Closing the terminal discards its command history.

For a real one, use **Real Linux** on Home. The terminal simulates the lab commands and a subset of Python sockets. It cannot run arbitrary programs, inspect your device or load BPF programs. All terminal addresses and measurements are simulated. A VM is optional for separate real-world work.

## Phone and device sync

Open RING-0 in Safari and choose Share, Add to Home Screen, then Add. Home Screen mode has a separate icon and can use separate storage. Open it once with a connection and check Explore → Settings for the cache status. Progress starts locally. Export important lab notes before clearing browser storage. External reading links require the internet.

Open Explore → Device sync on the first device, turn on saving, then tap *Add my phone or another device*. It shows an 8-character code that works once, for ten minutes. On the other device, tap *I already play on another device* and type it. The long pairing code still works, under *More*. The sync service receives an encrypted snapshot for this save. Only share the code with devices you trust. No account recovery. Local browser storage holds a copy of the code and the unencrypted game state. Use nonsensitive notes. Don't put private material in this public project's code. If you use a Safari Home Screen installation, link from that installation.

Finish a step on one device and wait for **Synced** before switching. Completed work merges across devices. For the notebook, the more advanced stage wins. At equal stages the later timestamp wins. Concurrent edits can still conflict. Export important work before changing devices. Disconnecting stops sync on the current device and leaves the remote copy in place.

## Device controls and rendering

Settings includes device-local effects volume and six event previews. Speech uses the browser voice and its own switch. The motion toggle respects the system reduced motion setting. The campaign canvas caches its background at the current pixel dimensions, stops its animation outside the viewport where IntersectionObserver is available, and releases observers on navigation. Effects volume does not enter a paired save.

## Advanced experiments

| Track | Four models |
|---|---|
| Verifier reasoning | Unsigned range bounds, bit uncertainty, nullable results, resource lifetime |
| Packet scheduling | NAPI fairness, RSS load, UMEM ownership, ideal wire capacity |
| Shared state | RCU lifetimes, per-CPU padding, reservation order, inconsistent snapshots |
| Observability | Field layout, burst loss, percentile intervals, periodic sampling |
| Experimental design | Order bias, harness overhead, workload mix, missing tail events |
| Statistical inference | Experimental units, paired intervals, sign randomization, non-inferiority |

The fixtures use small, explicit assumptions. None of the readings measure the phone, compile BPF or predict performance on a particular kernel. Reference links inside each lab point to the Linux kernel documentation or NIST handbook. The queue, scheduling and statistical examples are teaching models.

The final four weeks use a notebook with two eight-pair data sets or built-in simulated observations. Write a hypothesis, specify controls, set a decision threshold, evaluate two workloads and discuss alternative explanations. Export your report before starting over. The in-app study lock provides no independent preregistration. Real replication, original work and external review remain necessary for research proficiency.

## Development

Keep new teaching, retries and reviews inside the chronological path. Preserve activity IDs and test both fresh and returning saves.

Serve this folder over localhost or HTTPS. The service worker is scoped to this directory. Increment its cache version when changing offline assets. Use the query string `?practice=1&profile=trial` for a separate test save, changing the profile tag for a fresh run. Run `node smoke.cjs` from this directory to exercise the JavaScript using simulated DOM and canvas APIs. The smoke tests do not execute VM commands or confirm device compatibility.
