// Generates a privacy policy page per watch face, in the same style as index.html.
// Each page lists only what that face actually reads — taken from its .wfs scene.
import { writeFileSync } from 'node:fs';

const DATE = '4 December 2026';
const CONTACT = 'jmxcreations058@gmail.com';

const FACES = [
  {
    file: 'orbit.html', name: 'Orbit', accent: '#7fe3ff', accentDark: '#2d6b80',
    shows: [
      'Time, as analog hands, and a seconds indicator',
      'Today\u2019s date',
      'Watch battery level',
      'Step count for the current day',
    ],
    sensors: 'Step count',
  },
  {
    file: 'core.html', name: 'CORE', accent: '#7fe3ff', accentDark: '#2d6b80',
    shows: [
      'Time, in digits, following your watch\u2019s 12 or 24 hour setting',
      'Weekday and date',
      'Watch battery level, as an arc and a percentage',
      'Progress toward your daily step goal, as an arc',
    ],
    sensors: 'Step count and your step goal',
  },
  {
    file: 'crosscurrent.html', name: 'Crosscurrent', accent: '#9fe8c8', accentDark: '#2f6b53',
    shows: [
      'Time, as analog hands with a sweeping second hand',
      'Weekday and date',
      'Watch battery level',
      'Step count for the current day',
    ],
    sensors: 'Step count',
  },
];

const page = (f) => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Privacy Policy &mdash; ${f.name} Watch Face</title>
<style>
  :root { color-scheme: light dark; }
  body {
    max-width: 760px; margin: 0 auto; padding: 40px 22px 80px;
    font: 16px/1.65 -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    color: #1c1d20; background: #fff;
  }
  h1 { font-size: 30px; margin: 0 0 6px; letter-spacing: -0.4px; }
  h2 { font-size: 19px; margin: 34px 0 10px; }
  .meta { color: #6b7076; font-size: 14px; margin-bottom: 30px; }
  ul { padding-left: 22px; }
  li { margin: 6px 0; }
  .box { border-left: 3px solid ${f.accentDark}; padding: 10px 16px; background: #f6fbfd; margin: 22px 0; }
  a { color: ${f.accentDark}; }
  @media (prefers-color-scheme: dark) {
    body { color: #e6e7ea; background: #131416; }
    .box { background: #1b1c1f; }
    .meta { color: #9aa0a6; }
    a { color: ${f.accent}; }
  }
</style>
</head>
<body>

<h1>Privacy Policy</h1>
<p class="meta">${f.name} Watch Face &middot; Last updated ${DATE}</p>

<div class="box">
  <strong>In short:</strong> ${f.name} is a watch face. It collects nothing, stores nothing and
  sends nothing anywhere. Everything it shows is read by your watch and drawn on the screen.
</div>

<h2>What the watch face displays</h2>
<p>${f.name} shows the following on your watch screen:</p>
<ul>
${f.shows.map((s) => `  <li>${s}</li>`).join('\n')}
</ul>
<p>
  It does not show weather, temperature, heart rate, location, or notifications, and it does not
  read any of those from your watch.
</p>

<h2>What we collect</h2>
<p>
  Nothing. ${f.name} has no servers, no accounts, no analytics and no advertising. The developer
  receives no information about you, your watch or your use of the watch face.
</p>

<h2>How your activity data is handled</h2>
<p>
  ${f.sensors} is read from your watch by the Wear OS system and passed to the watch face only so
  it can draw it on screen. This happens entirely on your watch. The values are not recorded, not
  kept after they are drawn, and never leave the device through this watch face.
</p>
<p>
  Your watch may ask you to grant physical activity permission so the watch face can display this.
  You can refuse or revoke it in your watch settings at any time; the watch face will simply show a
  dash in its place.
</p>

<h2>Sharing</h2>
<p>
  No data is shared with the developer or with any third party, because none is collected in the
  first place.
</p>

<h2>Children</h2>
<p>
  ${f.name} is not directed at children and collects no information from anyone, including children
  under 13.
</p>

<h2>Changes to this policy</h2>
<p>
  If this policy changes, the updated version will be posted at this address with a new date at the
  top of the page.
</p>

<h2>Contact</h2>
<p>
  Questions about this policy can be sent to
  <a href="mailto:${CONTACT}">${CONTACT}</a>.
</p>

</body>
</html>
`;

for (const f of FACES) {
  writeFileSync(f.file, page(f), 'utf8');
  console.log('wrote', f.file);
}
