// App version and changelog. When you release an update:
//  1. add a new entry at the top of CHANGELOG and change APP_VERSION to match,
//  2. put the same number in version.json, in sw.js (VERSION) and after each ?v= in index.html.
window.APP_VERSION = '1.4.0';
window.CHANGELOG = [
 ['1.4.0', '17 Dec 2026', [
  'The version number shows small at the top, next to the app name',
  'Abs: a new order. My levels first, then Today, then This week',
  'Abs: Today says what kind of day it is (run day, yoga day or PT day) and gives a form tip for your roller level',
  'Abs: Start today\'s session walks you through warm-up, roller, plank and balance one after another, ticking each part as you finish',
  'Abs: between roller sets there\'s no rest countdown. Tap Ready (or say "ready") when you\'re ready for the next set',
  'Abs: This week lists every day by name with its jobs, and a tick or cross for the days gone by',
  'Abs: log your PT session on Thursdays: exercises, sets, reps and weight. Thursday counts when balance and the PT log are both done',
  'Abs: What I did is now part of This week'
 ]],
 ['1.3.4', '14 Dec 2026', [
  'Abs: a new layout. The top says whether today counts yet and what\'s left to do',
  'Abs: a day counts when everything due is done: warm-up, clean roller sets, plank and balance on run days; balance on rest days',
  'Abs: This week shows a tick or a cross for each day. Tap a day to see what you did',
  'Abs: Moving up. Roller: 5 good days in a week (Mon to Sun) = next level on Monday. Plank: 4 good days = 5 seconds longer. Balance: 5 good days = next stage',
  'Abs: What I did lists each day and whether it counted',
  'Abs: each roller level has one daily target. The how-tos, levels, form rules, shoulder and little wins are folded away',
  'Balance: one stage for both feet',
  'Timer voice: listens in short rounds (more reliable on Android), shows what it heard, and says clearly why if the mic is blocked. Say "start" or "go"'
 ]],
 ['1.3.3', '14 Dec 2026', [
  'Timer for plank, balance, the shoulder warm-up, back care and ab roller sets, plus a free timer at the top of the app',
  'Start the timer by saying "go" or by tapping. It pings and speaks at every change and keeps the screen on',
  'Abs: you earn a level with 5 clean sessions and at least a week on it. Each clean session (one a day) ticks one step',
  'Abs: you\'re back to the start of Level 2, counting from 15 Dec',
  'Abs: Move up or back a level is now in Settings under Fix my Abs level',
  'Balance: hold a step on 3 different days to tick it',
  'Back care: every exercise has How to do it, with steps and a picture',
  'Food: Tap to log folds away'
 ]],
 ['1.3.2', '9 Dec 2026', [
  'Abs: a Today list at the top: shoulder warm-up, roller session, plank and balance',
  'Abs: tap Done it cleanly after a session to tick the step; two clean sessions on the last step pass the level',
  'Abs: a Level passed card when you pass, and pass dates in the level list',
  'Fast: a Today list at the top for each day, with fast-day milestones ticking themselves',
  'After midnight the header shows the real date and says the day still counts until 5am'
 ]],
 ['1.3.1', '9 Dec 2026', [
  'Abs: plank is no longer a roller level (it has its own card), so the roller starts at the wall stop',
  'Abs: you start on the full knee rollout with step 1 ticked',
  'Fixed the bottom bar: Fast no longer slides off the right on the Fast tab'
 ]],
 ['1.3.0', '9 Dec 2026', [
  'Abs: every roller level is split into 5 small steps you tick in order; the last one passes the level',
  'Abs: plank on run days, 5 seconds longer each week you do 3 of them',
  'Abs: one-leg balance every day, right foot first, with a step ladder for each foot',
  'Body clock: a bar on Today and the Fast tab showing hours since you last ate (from your food log) and what your body is doing',
  'Fast day: milestones at 12, 16, 20 and 24 hours',
  'Beat a craving: a 20-minute timer for late-night comfort cravings',
  "Pick Wednesday's dinner on Tuesday, then a 2-hour 'nothing extra' countdown after you break the fast",
  'Lighter comfort snacks to tap and log',
  'New quests: Nothing before 12, Kitchen closed by 10 (now Tue too), plus new Abs and Fast little wins and streaks'
 ]],
 ['1.2.4', '9 Dec 2026', [
  'Ab roller on your 5 run days (Sun, Mon, Wed, Fri, Sat) instead of 2 or 3 a week',
  'Ab wins: a session on all 5 run days, and 3 weeks in a row with 4 or more'
 ]],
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
