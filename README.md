![SkyVitals · FPV Blackbox analysis for macOS. Thyra with a quad overlooking a Norwegian fjord.](docs/media/skyvitals.jpg)

# SkyVitals Flight Studio

**Stop guessing. Start understanding your quad.**

Open a Betaflight Blackbox log on your Mac. See how your quad followed your sticks, check which vibrations got through the filters and ask Thyra what to change before your next flight.

**[Download R66 Beta for Mac](https://github.com/Nordix1/SkyVitals-Updates/releases/download/R66/SkyVitals-R66-Lite.zip)** · **[Try a demo flight](https://nordix1.github.io/SkyVitals-Updates/demo/SkyVitals-Demo-Flights.zip)** · **[Watch the 30-second tour](https://nordix1.github.io/SkyVitals-Updates/#tour)**

Free · Apple silicon · macOS 26 or later · [SkyVitals website](https://nordix1.github.io/SkyVitals-Updates/) · [Pilot guide](PILOT-GUIDE.md) · [Release notes and checksum](https://github.com/Nordix1/SkyVitals-Updates/releases/tag/R66)

**New in R66** · [Preview an RPM filter change](PILOT-GUIDE.md#preview-an-rpm-filter-change). Choose a flying priority, try one weight in the preview and ask Thyra **“Did my RPM weight change help?”** after a comparable flight.

**R65** · [Check your RPM filter weights](PILOT-GUIDE.md#check-rpm-filter-weights). Open **Filters → Motor RPM events** and ask Thyra **“Are my RPM filter weights correct?”** See which motor vibrations get through and what to check before the next flight.

**R64** · [Link a Betaflight CLI backup to a flight](PILOT-GUIDE.md#check-a-flight-against-a-cli-backup) to compare the recorded tune and rate settings. Ask Thyra to check short RPM dips in a chirp or preview two filter sliders together.

## Should I change my roll gains?

![SkyVitals showing the Overview sidebar, the roll step response at 4.8% fitted overshoot and Thyra explaining why she would keep the current gains.](docs/media/studio.png)

*R61 interface rendered with the simulated Freestyle.bbl flight.*

The fitted curve peaks **4.8% above target**. Did the quad also overshoot when the pilot let go? SkyVitals found **no sustained overshoot in 26 roll stops**. Those stops alone give you no reason to change roll gains.

1. Unzip the [demo flights](https://nordix1.github.io/SkyVitals-Updates/demo/SkyVitals-Demo-Flights.zip) and open **Freestyle.bbl** with **⌘O**.
2. In **Overview**, compare **Step response** with **Stick response**.
3. Press **⌘K** and ask Thyra **“How does my roll step response look?”** Then ask **“Do I need to change anything?”**

## What changed between chirp tests?

| Pitch measurement | Chirp.bbl | Chirp-Repeat.bbl |
| --- | ---: | ---: |
| Estimated overshoot | 7.3% | 3.5% |
| Time to reach 50% of target | 22.3 ms | 23.2 ms |

Pitch overshoot fell by **3.8 percentage points**. The response took **0.9 ms longer** to reach half the target. We changed only the simulated pitch damping. The PID settings stayed the same.

[Compare the two test logs](PILOT-GUIDE.md#try-the-demo-flights) · [Check vibration and filter delay](PILOT-GUIDE.md#check-the-filters)

## Frequently asked questions

**How do I install the beta?** Unzip the Mac download and move **SkyVitals Flight Studio** to **Applications**. This beta is ad hoc signed and has no Apple notarization. macOS may block it. If you cannot verify its origin, leave it closed. [Update an existing installation](PILOT-GUIDE.md#updates)

**Which logs work?** Open Betaflight Blackbox files with the **.bbl** or **.bfl** extension. Ordinary flights work without chirps. SkyVitals assesses verified sweeps separately, even without sharp stick releases.

**Can I use Thyra offline?** Yes. The built-in guide works immediately. Local Thyra Pro may need a **5.68 GB** download. [Local AI setup](PILOT-GUIDE.md#set-up-local-ai)

**Does my log leave my Mac?** SkyVitals analyses the file locally. ChatGPT Astra receives selected information only after you review and approve a request. [See what Astra receives](PILOT-GUIDE.md#ask-astra-about-a-flight) · [Feedback privacy](PILOT-GUIDE.md#rate-a-reply)

> [!WARNING]
> SkyVitals and Thyra are experimental. Check suggestions against the log before changing settings. SkyVitals never writes to the flight controller. [Pilot responsibility](#pilot-responsibility)

## Meet Thyra

<img align="right" src="docs/media/thyra.jpg" alt="Thyra in an Air Glow jacket" width="112">

> “My first flight lasted four seconds. My grandmother’s tapestry caught the quad.”

Thyra is a fictional FPV pilot from Tromsø. Ask her **“How did you get into FPV?”** or [read the story behind her workshop](THYRA.md). The banner and portraits are AI-generated.

<br clear="all">

## Support SkyVitals

[Follow Airglow FPV on Patreon](https://www.patreon.com/Airglow_north) for flight breakdowns and camera guides, or [buy us a coffee](https://buymeacoffee.com/airglow) to support development.

## Report a problem

Use the thumbs under a Local AI answer to [rate the reply](PILOT-GUIDE.md#rate-a-reply). Sharing is optional.

[Open a public issue](https://github.com/Nordix1/SkyVitals-Updates/issues/new) with your app and macOS versions, the steps you took and what happened. Crop screenshots to remove names, locations and aircraft identifiers. Keep raw logs private.

## Pilot responsibility

SkyVitals is an experimental, post-flight analysis tool provided as is. Results may be incomplete or wrong. The pilot remains responsible for configuration changes, independent checks, compliance with applicable rules and the decision to fly. Never treat an AI response as flight clearance.

To the extent permitted by applicable law, Airglow and the developers accept no liability for flyaways, crashes, loss of control, injury, damage to property or equipment, lost data or other losses arising from use of the software or reliance on its output. Nothing in this notice limits rights or obligations that cannot legally be excluded.

---

**Airglow · SkyVitals Flight Studio**  ·  [Back to top](#skyvitals-flight-studio)
