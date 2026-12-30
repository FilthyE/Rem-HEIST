# REM HEIST for RemNote · 1.0.0

Scroll inside the sidebar with your wheel or trackpad. The two arrows next to Gadgets and Permanent also move the list. Click the sidebar background to use Page Up, Page Down, Home or End.

Use your existing exam decks. The game goes below your flashcards and in the right sidebar. There is no separate deck to fill in.

## First time on Windows

1. If another copy of the REM HEIST launcher is running, close its terminal. Extract the entire new ZIP into its own folder. Keep **Start-REM-HEIST.cmd** next to the **app** folder.
2. Run **Start-REM-HEIST.cmd**. Leave its terminal open while you study. It uses Node.js if available or the Windows PowerShell included with Windows. The first launch opens a local setup check.
3. In RemNote, open **Settings → Plugins → Build → Develop from localhost**. Enter **http://localhost:8091** and choose **Develop**. If you already use REM HEIST on this port, reload RemNote after starting the updated launcher. The game ID and save key are unchanged.
4. Open **Practice Test** in RemNote. Study any of your HESI, Mosby or ARRT flashcards in the normal review queue.
5. Click **Start house** below the answer choices for a quick start. To pick a different house or buy gear, click **Hideout** or use **Open REM HEIST** in the command palette.

## Each study session

Start the launcher before starting RemNote. Use one active RemNote session at a time. Close the terminal when you are done. Review progress saves through RemNote. The plugin has no timer, movement keys or extra answer buttons. It leaves your scheduling and note contents alone.

**Check it works.** Start a house. Reveal the answer, then rate one card. Your first successful review should reduce the number left by one. The card counter shows all ratings received, including those at the hideout. After a sale or capture the game returns to the hideout. You can immediately start the next house under the next card.

**If a manifest fails to load**, open [the local setup check](http://localhost:8091/setup.html) on the same computer. If it cannot load, make sure the ZIP was extracted, only one launcher is running, and its window is still open. This build uses 8091, not the example port 8080. Allow local network access for RemNote if the browser requests it. If the check succeeds, enter the base address above in the Develop dialog and reload RemNote.

**If you only see the other game**, check the REM HEIST tab in the right sidebar. If you want a single game under the card, you can disable the other game in RemNote's plugin settings. The launcher makes no changes to existing plugins.

The [RemNote local setup guide](https://plugins.remnote.com/in-depth-tutorial/setup) covers the Build menu. This is a local developer plugin. The optional separate practice website has a different save and cannot operate your RemNote review queue.

## Updating to 2.1

The sidebar adapts to the available height. Open Gear to see eight gadgets and eight permanent upgrades. Select an item name to expand its description and compare all four stages. Ghost Mask starts at level 1 for $180. Base quest rewards increased by 10%, rounded to the nearest dollar.

The first load backs up your 2.0 save in plugin storage. Purchased stages of retired gear get a one-time refund at full list price because old saves did not track discounts. Free starting stages have no cash value. Your remaining gear and character progress carry over.

## Earlier versions

Close any older launcher and RemNote before switching. Do not uninstall the plugin or clear plugin data. Use the launcher in this extracted folder, then reopen RemNote. Look for four hearts and the next job's payout under an easy card.

On activation the game stores a backup of the old 1.x character in plugin storage and converts progress to the new rules. Level and points toward the next level carry over within the new caps. Districts map by position. Gear maps to the new equivalents, with Smoke at IV and Broker converted to Negotiator III. The previous automatic increase in share from completed houses is replaced by the Negotiator stages. The old Rig lasts until your next prestige.

## Play

A job has no deadline. Rate a card Hard, Good or Easy to earn XP and advance. Again breaks your streak and perfect run even when protected. Skips, reveals and idle hideout reviews earn nothing. Only RemNote ratings received through the normal queue are counted. At zero hearts, lose unprotected loot. Your stored XP stays. The final item sells the haul and pays 3 extra XP.

Each pair of districts starts with fewer hearts, down to a minimum of one. Unprotected misses count against the entire house. A last-heart clear after taking damage pays 10% extra. A one-heart house starts at the minimum and cannot earn this bonus. A perfect house earns 5% to 35% extra depending on Perfectionist.

| District | Level | Base price | Hearts | Cards before gear |
| --- | ---: | ---: | ---: | ---: |
| Trailer Park | 1 | Free | 4 | 10–18 |
| Suburbs | 26 | $1,500 | 4 | 18–25 |
| Wealthy Hills | 51 | $5,000 | 3 | 25–35 |
| Mansions | 76 | $15,000 | 3 | 35–45 |
| Luxury Estates | 101 | $30,000 | 2 | 45–55 |
| Celebrity Homes | 126 | $60,000 | 2 | 55–65 |
| Private Islands | 151 | $100,000 | 1 | 65–75 |
| Billionaire Row | 176 | $175,000 | 1 | 75–90 |
| Royal Estates | 201 | $300,000 | 1 | 90–110 |
| Black Vault | 251 | $500,000 | 1 | 110–140 |
| Phantom District | 301 | $1,000,000 | 1 | 140–175 |
| Sovereign City | 401 | $2,500,000 | 1 | 175–220 |
| Underground Empire | 501 | $5,000,000 | 1 | 220–260 |

## Gear

Gadgets recharge on each job. Two slots are available at the beginning. Ghost Mask blocks early mistakes. Jammer triggers on the police call, or before capture on a one-heart job. Sixth Sense and Second Chance act after these. Charges are shown under the card. Silent Headset uses consecutive correct answers within the same job.

The shop automatically equips a new gadget if there is room, except High Roller. High Roller costs 5% of your current bank on capture or abandonment, even with Smoke. Insurance and Smoke recover part of your share of bagged loot. Quitting forfeits all loot. Prices, XP and payouts use game currency only.

Gear → Permanent is always active. Negotiator raises your share from 20% to 22%, 25% and 30%. Fast Learner raises XP by 0%, 10%, 20% and 35%. Fractional XP carries forward. Momentum pays every 10 consecutive correct ratings on jobs, including across successful houses. All eight permanent skills survive prestige.

## Quests and prestige

Claim district, daily, weekly and lifetime rewards from Quests. Use the drop-down to choose a group. Daily and weekly rewards must be claimed before local midnight and Monday respectively. Job progress does not expire.

At level 100, 200 and 300 the level cap stops XP until you choose Prestige. Each reset grants 3 tokens, starts you at level 1 and resets district passes, district quests, cash and gadgets except for upgrades that explicitly protect them. Keep permanent skills, lifetime totals, collectibles, tokens and special abilities. Prestige 1 unlocks slot 3. Prestige 2 unlocks slot 4. Prestige 3 lifts the level limit. From there, optional prestige milestones are 500, 750, 1000 and every 250 levels after that.

In 12 seeded runs at 90% accuracy, a typical first prestige was about 4,533 active ratings. The simulation bought gear and skills, claimed available rewards and used the highest open district. Your pace depends on your strategy and accuracy.

## Source and verification

The **app/plugin** folder is prebuilt. RemNote saves the game using plugin storage. The plugin uses read access for rating information and does not edit your notes or scheduling. Setup uses the standard RemNote plugin SDK.

For development with Node.js, run `npm ci` and `npm run build` from **app**. Run `npm test` for mechanics and event handling, `node qa/pace.mjs` for the balance simulation, and `node qa/local.cjs` with port 8091 free to test local serving. The optional browser tests in `qa/integration.cjs` use Playwright and a Chromium executable supplied through `CHROMIUM_PATH`. The integration test simulates RemNote's host in a browser. Third-party notices are in **plugin/NOTICES.txt**.
