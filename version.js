// App version and changelog. When you release an update:
//  1. add a new entry at the top of CHANGELOG and change APP_VERSION to match,
//  2. put the same number in version.json, in sw.js (VERSION) and after each ?v= in index.html.
window.APP_VERSION = '1.2.3';
window.CHANGELOG = [
 ['1.2.3', '9 Dec 2026', [
  'The light look on every device, even if your phone is in dark mode. Change it in Settings → Look',
  'Treats have orange borders again',
  'Little wins un-tick if they stop being true, e.g. when you remove food you logged',
  "Run wins: removed '3 runs' and 'further than ever'; added 20 km in a week, beat last week's distance, and log the minutes on every run"
 ]],
 ['1.2.2', '9 Dec 2026', [
  'Orange Crush: Denver Broncos orange and navy, home screen icon too',
  'Quests tuck away once ticked, with a Show done button to see or undo them',
  'Fold away any card: tap its title. The app remembers what you folded',
  'Trophies fold away and show how many you have',
  'Link a new device with a 6-digit code: no more copying the token',
  'Compare meals: 9 takeaway-vs-takeaway examples, + Add food on each meal, name your meals, add anything not listed',
  'Fakeaway recipes now show up in the comparer search',
  'Back care is a daily tick-off with a week strip, streak and a little win',
  'A key explains the orange treat borders on Tap to log',
  'Clearer waist measuring steps, and the waist target takes you straight to them'
 ]],
 ['1.2.1', '9 Dec 2026', [
  'Version number and this changelog',
  'Check for updates button here in Settings, and a banner when a new version is ready',
  'Updates now always load fresh files, so new features show up straight away',
  'If something goes wrong, the app now says what, so it can be fixed'
 ]],
 ['1.2.0', '9 Dec 2026', [
  'Food diary: a 7-day strip, look back at any day, and add food you forgot',
  'Fakeaway recipes: 17 lighter home versions of your usual takeaways',
  'Ask Claude for a fakeaway of anything you crave, and keep the ones you like',
  'New little win: cook a fakeaway'
 ]],
 ['1.1.0', '9 Dec 2026', [
  'Meal comparer with six ready-made examples',
  'Little wins on every tab',
  'Birthday countdown to 26 April'
 ]],
 ['1.0.0', '9 Dec 2026', [
  'Today, Food, Weight, Run, Abs and Fast tabs',
  'Barcode scanner, UK takeaway menus and Ask Claude estimates',
  'Sync between devices through your helper, plus backups'
 ]]
];
