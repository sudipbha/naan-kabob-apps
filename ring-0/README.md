# RING-0 · Kernel Arcade

[Play the campaign](https://sudipbha.github.io/naan-kabob-apps/ring-0/) · [Start a three-card sprint](https://sudipbha.github.io/naan-kabob-apps/ring-0/?mode=quick) · [Open the packet lab](https://sudipbha.github.io/naan-kabob-apps/ring-0/?mode=lab)

Static game about the Linux receive path and eBPF. No server-side game process or analytics. The 12 sectors include 60 short tasks and 12 interactive, two-stage browser labs with optional Linux notes. The browser's synthetic packet lab and bounds exercises are teaching models. Only the VM lab instructions load BPF programs.

## Play on a phone

Open the campaign in Safari and choose Share, Add to Home Screen, then Add. Home Screen mode has a separate icon and can use separate storage. Open it once with a connection and check Settings for the cache status. Progress starts locally. For optional cloud sync, use Device sync to create one encrypted save and paste its pairing code on your other devices. Protect this code like a password. Export important lab notes before clearing browser storage. External reading links require the internet.

## Mobile exercises

[Open the lab track](https://sudipbha.github.io/naan-kabob-apps/ring-0/?mode=labs) for all 24 challenges. Control a stream, use the byte decoder, step through a model BPF program or compare synthetic measurements. The Linux instructions are optional. Stars certify the modeled outcome only. The reset menu is private and runs in memory.

## Development

Serve this folder over localhost or HTTPS. The service worker is scoped to this directory. Increment its cache version when changing offline assets. Use the query parameter `practice=1` for a separate test save. Run `node smoke.cjs` from this directory to exercise the JavaScript using simulated DOM and canvas APIs. The smoke tests do not execute VM commands or confirm device compatibility.
