'use strict';

// Only promote a public SkyVitals release that has both the Mac ZIP and its update manifest.
function pickRelease(releases) {
  if (!Array.isArray(releases)) return;
  const repo = 'https://github.com/Nordix1/SkyVitals-Updates/releases/';
  let latest;
  for (const r of releases) {
    if (!r || r.draft !== false || !r.published_at || !Array.isArray(r.assets)) continue;
    const tag = r.tag_name;
    if (typeof tag !== 'string' || !/^R[1-9][0-9]{1,5}$/.test(tag)) continue;
    const number = Number(tag.slice(1));
    if (number < 82 || (latest && latest.number >= number)) continue;
    const path = repo + 'download/' + tag + '/';
    const zip = 'SkyVitals-' + tag + '-Lite.zip';
    const ready = name => r.assets.some(a => a && a.name === name && a.state === 'uploaded' &&
      a.size > 0 && a.browser_download_url === path + name);
    if (ready(zip) && ready('skyvitals-macos-lite.json')) {
      latest = {number, label: tag + (r.prerelease ? ' Beta' : ''), url: path + zip, notes: repo + 'tag/' + tag};
    }
  }
  return latest;
}

async function updateRelease() {
  try {
    const response = await fetch('https://api.github.com/repos/Nordix1/SkyVitals-Updates/releases?per_page=15', {
      credentials: 'omit', referrerPolicy: 'no-referrer', signal: AbortSignal.timeout(5500)
    });
    if (!response.ok) return;
    const result = pickRelease(await response.json());
    const fallback = document.getElementById('release').textContent.match(/^R(\d+)\b/);
    if (!result || (fallback && result.number < Number(fallback[1]))) return;
    document.getElementById('get-app').href = result.url;
    document.getElementById('release').textContent = result.label;
    for (const id of ['release','notes']) document.getElementById(id).href = result.notes;
  } catch {
    // The working, versioned links in the page remain available without the API.
  }
}

function studio() {
  const readings = {
    studio:['4.8% fitted roll overshoot.', 'None of the 26 stick releases showed sustained roll overshoot. Thyra found no reason to change roll gains on that evidence alone.', 'Roll step response and Thyra explaining the 26 roll stops'],
    stick:['Stop 4 of 26.', 'The dashed line shows the command and the solid line shows the gyro response. Step through the stops to see whether the quad repeatedly bounces back.', 'Recorded roll command and gyro response when the pilot released the stick'],
    gyro:['+21.13 dB of attenuation at 169.922 Hz.', 'Compare the dashed amber trace before filtering with the solid teal trace after it. This reading applies to the selected frequency only.', 'Gyro spectrum with before and after filtering at the cursor and Thyra answering filter delay questions']
  };
  const controls = document.querySelectorAll('[data-view]');
  const image = document.getElementById('view');
  const caption = document.getElementById('caption');
  for (const button of controls) button.addEventListener('click', () => {
    for (const item of controls) item.setAttribute('aria-pressed',String(item === button));
    const name = button.dataset.view;
    const [heading, description, alt] = readings[name];
    image.alt = alt;
    image.src = 'media/' + name + '.png';
    document.getElementById('expand').href = image.src;
    const strong = document.createElement('strong');
    strong.textContent = heading;
    caption.replaceChildren(strong, ' ' + description);
  });
  const clip = document.querySelector('video');
  document.getElementById('watch').addEventListener('click', () => {
    clip.play().catch(() => { /* Native video controls remain accessible. */ });
  });
  updateRelease();
}
if (typeof document !== 'undefined') studio();
if (typeof module !== 'undefined') module.exports = pickRelease;
