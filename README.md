![SkyVitals · FPV Blackbox analysis for macOS. Thyra and an FPV quad above a Norwegian fjord.](images/r61/skyvitals.png)

# SkyVitals Flight Studio

**What should you change before the next flight?** Open a Betaflight Blackbox log on your Mac. See how closely the quad followed your sticks, which vibrations got through the filters and what Thyra recommends checking first.

**[Download R61 Beta for Mac](https://github.com/Nordix1/SkyVitals-Updates/releases/download/R61/SkyVitals-R61-Lite.zip)** · Free · Apple silicon · macOS 26 or later

[Release notes and checksum](https://github.com/Nordix1/SkyVitals-Updates/releases/tag/R61) · [Pilot guide](PILOT-GUIDE.md) · [Updates](PILOT-GUIDE.md#updates) · [Report a problem](#report-a-problem)

## First launch

Unzip the download, move **SkyVitals Flight Studio** to **Applications** and open it. This beta is ad hoc signed and has no Apple notarization. macOS may block it. If you cannot verify the download’s origin, leave it closed.

1. Choose **Open flight log** (⌘O). If the file has several flights, select the one you want.
2. Start in **Overview**. Check any battery or motor warnings before looking at tuning.
3. Open **Ask Thyra** (⌘K) and ask **“What should I change?”** Then try **“How do I know it worked?”**

> [!WARNING]
> SkyVitals and Thyra are experimental. Check suggestions against the log before changing settings. SkyVitals never writes to the flight controller. [Pilot responsibility](#pilot-responsibility)

## Does pitch need a change?

*The examples on this page use R61 views rendered from two simulated Blackbox logs.*

![Chirp assessment showing 2.4% roll, 7.3% pitch and 1.2% yaw overshoot. The recommendation is to keep settings and confirm the active profile.](images/r61/chirp.png)

Pitch is the only axis marked **High**. The first step is to confirm the active Betaflight profile and match its P, I and D values to the log. That gives you a reliable starting point for a comparison.

**Flying without chirps?** Open **Overview → Stick response** to see how the quad stopped after each release. Smooth Angle flights can still show tracking. SkyVitals assesses verified chirps separately, even if you never released the sticks sharply.

[Compare the fitted curve with 26 recorded stops in the demo](PILOT-GUIDE.md#step-response-and-stick-releases)

## Did the filters remove that peak?

![Gyro spectrum comparing the unfiltered and filtered traces at approximately 170 Hz.](images/r61/spectrum.png)

At **169.922 Hz**, the graph shows **+21.13 dB** of attenuation. That’s the reduction at this peak. Check **Filters → Filter delay** to see how much time filtering added on each axis.

## Ask Thyra

Try a follow-up in the same conversation. Here, Thyra keeps the flight and the question in mind when you switch from roll to pitch.

<img src="images/r61/thyra.png" alt="Local Thyra estimates 2.00 ms of roll gyro filter delay. The pilot asks What about pitch? and gets 1.88 ms with a link to the pitch traces." width="510">

**Local AI** works offline with the built-in guide. **ChatGPT Astra** uses your ChatGPT account and receives selected information only after you review and send a request. The original Blackbox file stays on your Mac.

[Compare AI modes and setup](PILOT-GUIDE.md#local-ai-or-chatgpt-astra) · [What gets shared when I rate a reply?](PILOT-GUIDE.md#rate-a-reply)

## Meet Thyra

<img align="right" src="thyra-portrait.jpg" alt="Thyra in an Air Glow jacket" width="112">

> “My first flight lasted four seconds. My grandmother’s tapestry caught the quad.”

Thyra is a fictional FPV pilot from Tromsø. Ask her **“How did you get into FPV?”** or [read the story behind her workshop](THYRA.md). The banner and portraits are AI-generated.

<br clear="all">

## Support SkyVitals

[Follow Airglow FPV on Patreon](https://www.patreon.com/Airglow_north) for flight breakdowns and camera guides, or [buy us a coffee](https://buymeacoffee.com/airglow) to support development.

## Report a problem

[Open a public issue](https://github.com/Nordix1/SkyVitals-Updates/issues/new) with your app and macOS versions, the steps you took and what happened. Crop screenshots to remove names, locations and aircraft identifiers. Keep raw logs private.

## Pilot responsibility

SkyVitals is an experimental, post-flight analysis tool provided as is. Results may be incomplete or wrong. The pilot remains responsible for configuration changes, independent checks, compliance with applicable rules and the decision to fly. Never treat an AI response as flight clearance.

To the extent permitted by applicable law, Airglow and the developers accept no liability for flyaways, crashes, loss of control, injury, damage to property or equipment, lost data or other losses arising from use of the software or reliance on its output. Nothing in this notice limits rights or obligations that cannot legally be excluded.

---

**Airglow · SkyVitals Flight Studio**  ·  [Back to top](#skyvitals-flight-studio)
