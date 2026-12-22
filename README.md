# Sunset Flight

A flappy-style arcade game for phone and PC. Tap, click or press Space to flap through the pillars, collect coins, unlock gold, diamond and rainbow characters and fly through 34 worlds on the way to 1,000 points. It can be installed like an app and works offline once it has been opened.

## Put it on GitHub Pages

1. On github.com, click **New repository**. Name it `Sunset-Flight`, set it to **Public**, and click **Create repository**.
2. On the new repository page, click **uploading an existing file** (or **Add file > Upload files**).
3. Unzip the download and open the `Sunset-Flight` folder. Select **everything inside it** (`index.html`, `firebase-config.js`, `manifest.json`, `sw.js`, `README.md` and the `fonts`, `icons`, `lib`, `sprites` and `worlds` folders) and drag it all onto the GitHub page.
   `index.html` must be at the top level of the repository, not inside another folder.
4. Click **Commit changes** and wait for the upload to finish.
5. Go to **Settings > Pages**. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose the **main** branch and the **/ (root)** folder, then click **Save**.
6. After a minute or two the game is live at:
   **https://speno1672.github.io/Sunset-Flight/**
   (If you give the repository a different name, the end of the link changes to match.)

## Install it on your devices

- **Android (Chrome):** open the link and press **Install game** on the menu, or use the **⋮** menu > **Install app**.
- **iPhone or iPad (Safari):** open the link, tap **Share**, then **Add to Home Screen**.
- **PC (Chrome or Edge):** press **Install game** on the menu, or the install icon at the right of the address bar.

Once it has been opened, it works without the internet.

## Accounts and leaderboards (Firebase)

The first time someone opens the game, it asks them to make an account (username and password). They stay signed in on that device until they press **Sign out**. Everyone's best score, coins and time played appear on the three leaderboards (High score, Coins and Time played). Time played counts only time spent flying (saved as `played`, in seconds), not time on the menus or paused.

Until online accounts are switched on, the game runs in **practice mode**: accounts and leaderboards only exist on that one device. To make them online and shared by everyone:

1. Go to **console.firebase.google.com**, sign in with a Google account and click **Create a project**. Name it `sunset-flight`. You can turn Google Analytics off.
2. **Build > Authentication > Get started > Sign-in method > Email/Password**: turn on the first switch (Email/Password) and click **Save**. The game turns each username into a pretend email address behind the scenes, so players never type an email.
3. **Build > Firestore Database > Create database**: choose a location (for the UK, `europe-west2 (London)`), then **Start in production mode**.
4. Open the **Rules** tab, replace everything with the contents of `firestore.rules`, and click **Publish**. These rules stop players from changing anyone else's scores, making their own scores go down or losing characters they've unlocked. If you set the rules up before version 4, publish them again from the new `firestore.rules`: rules from before version 3 don't allow mythic coins or the 4 secret characters, and rules from before version 4 don't allow the Holly mode mark (`bestHolly`) or time played (`played`). With rules from before version 4 the game still saves everything else.
5. Click the cog > **Project settings**. Under **Your apps**, click the **</>** (Web) button, give it a nickname, and click **Register app**. Copy the `firebaseConfig` settings it shows.
6. Paste those settings into `firebase-config.js` where it says `window.FIREBASE_CONFIG = null;`, so it looks like
   `window.FIREBASE_CONFIG = { apiKey: "...", authDomain: "...", projectId: "...", ... };`
   Upload the changed file to GitHub. These settings are not secret; the rules are what keep the data safe.

Good to know about accounts:

- **The preview in the Claude chat always runs in practice mode.** It isn't allowed to connect to other websites, so the real accounts and leaderboards only work on the GitHub link.

- **Passwords can't be reset**, because there are no real email addresses. A player who forgets theirs has to make a new account.
- **Usernames are shown to everyone** on the leaderboards. Use 3 to 15 letters, numbers or `_`.
- Signing out clears that player's progress from the device. It's kept in their account, and comes back when they log in again on any phone or PC.
- Progress made while offline is saved to the account the next time the game is online.
- To remove a player (for example a rude name), open **Firestore Database > Data > players**, delete their entry, and delete their user in **Authentication > Users**.
- A determined cheater could still post a fake score by changing the code in their own browser. The rules only allow sensible numbers, and you can delete entries as above.

## Updating the game later

1. Upload the changed files to the repository with the **same names in the same folders**. GitHub replaces the old ones.
2. Open `sw.js` on GitHub, click the pencil to edit it, and change the version on the line
   `const VERSION = 'sunset-flight-v4';` to `v5` (then `v6` the next time, and so on). Commit the change.
   This tells every phone and PC to throw away its saved copy and fetch the new files.
3. Installed copies pick up the update the next time they are opened with the internet on. It can take two opens.

## Good to know

- **File names are case-sensitive on GitHub.** `Gold_Fox.png` and `gold_fox.png` are different files there, so keep every name exactly as it is.
- **Progress is saved to your account**, so it follows you to any phone or PC once online accounts are switched on (see above). In practice mode it stays on that device. On iPhone, the installed app keeps its own sign-in, separate from Safari.
- **Open the GitHub link to play.** Double-clicking `index.html` on your computer still runs the game, but without the pixel font or offline mode, because browsers block those for files on disk.

## Characters

Every animal comes in four sets: Classic (free), then Gold, Diamond and Rainbow, which are bought with coins. Each set costs more than the one before (Gold 40, Diamond 200, Rainbow 700), and the shiny sets leave a glowing trail behind them as they fly. Each set's Highland Cow costs more (80, 280 and 800) and multiplies every coin it collects: 2x for Gold, 3x for Diamond and 4x for Rainbow.

The **Secret** set has four wolves (Eclipse, Blood Moon, Stormfang and Void Regent, in `sprites/secret/`, with their own trails in `sprites/trails/`). Until a player unlocks one, it shows only as a black outline with no name. The set opens once their best score reaches 1,000, and each wolf then costs 1 **mythic coin**. Every secret wolf collects 10 times the coins (`SECRET_COINS`). A mythic coin sits in the gap of every 1,000th pillar (1,000, 2,000, 3,000 ...). Mythic coins are saved to the player's account like ordinary coins.

## Settings

The cog at the top right of the menu and of the pause screen opens **Settings**. Everything there is remembered on each device.

- **Game:** **Holly mode** gives every run 3 lives (`HOLLY_LIVES`). A crash costs a life and you carry on from where you were; after you tap to carry on, nothing can hurt you for 5 seconds (`SAFE_SECONDS`). Switching it mid-run starts from the next run. A best score set in Holly mode is saved with `bestHolly: true` and shows a heart on the High score leaderboard; matching that score without Holly mode removes the heart. With rules from before version 4 the game still saves, just without the heart or time played.
- **Sound:** music on or off and its volume, sound effects on or off and their volume. The **M** key also turns music on or off.
- **Text:** the font (Pixel, Clear or Dyslexia friendly) and bigger text.
- **Colours and motion:** colour blind modes (red-weak, green-weak or blue-weak), high contrast pillars and coins, and less motion with no flashing.
- **Admin:** type the admin code here to unlock every character. Admins also get a switch to show hitboxes (or press **H** in a game).

## What's new

The page icon at the top left of the menu opens **What's new**, with a section for every version of the game. When there's an update a player hasn't read yet, a yellow **NEW** badge shows on it.

To add notes for a new update, find `const UPDATES = [` in `index.html` and add a new entry at the **top** of the list, with the next version number:

```js
  {
    version: 4, date: '1 January 2027', title: 'A short name for the update',
    changes: [
      { heading: 'A heading', items: [
        'One thing that changed.',
        'Another thing that changed.'
      ] },
      'A line on its own works too.'
    ]
  },
```

The badge comes back for everyone as soon as the update with the new entry is on GitHub.

## Worlds

There are 34 worlds. A new one fades in every 30 points: Sunset Ridge, then Orbital Dusk at 30, Polar Lights at 60, Sunlit Reef at 90 and so on, up to Crown of Dawn at 990, which stays for the rest of the run.

- Each world is a folder in `worlds/`, named after the score it starts at (`000`, `030` ... `990`). Each folder holds `Background.png` (1280 x 720), `Upper.png` and `Lower.png` (the hanging and rising pillars, 96 x 480) and `Floor.png` (1280 x 90, repeats sideways).
- The list of worlds is `WORLDS` in `index.html`. Each line gives the folder, the name that pops up, which song plays (`sunset`, `reef`, `aurora` or `space`) and the pillar's hitbox measurements.
- To swap a world's pictures, upload new ones with the same names and sizes. If the new pillars are a different shape, change that world's `cap`, `capW` and `shaft` numbers too (they're explained above the list).
- A world's pictures load just before you reach it, and the game lets go of ones you've flown past. Only the first two worlds are saved for offline play straight away; the rest are saved as you reach them.
- If a world's pictures can't load, you keep flying in the world you're in. The game's own drawn sunset shows until Sunset Ridge's pictures have loaded.

## Music

The menu has a calm song and there are twelve world songs (sunset, reef, aurora, space, eastern, desert, spooky, shanty, disco, fiery, toy box and the Crown of Dawn finale). Each world picks one with its `song` in `WORLDS`, and no two worlds in a row share a song. They're all made by the game itself, so there are no music files. The music blends into the next song when the world changes, goes muffled while paused, and stops while the game is in the background.

## Settings you can change

They are near the top of the script in `index.html`:

| Setting | What it does |
|---|---|
| `GRAVITY`, `FLAP_VELOCITY`, `MAX_FALL` | How fast you fall and how strong each flap is |
| `SCROLL_SPEED` | How fast the world moves |
| `GAP`, `SPACING` | Size of the gaps and distance between pillars |
| `COIN_EVERY` | Coin on every Nth pillar |
| `TIERS` | Each character set: its folder, trail picture, price and Highland Cow price (Gold 40 / 80, Diamond 200 / 280, Rainbow 700 / 800) |
| `COW_COINS` | Coins each Highland Cow gets per coin collected (Gold 2, Diamond 3, Rainbow 4) |
| `SECRET`, `SECRET_BEST`, `MYTHIC_PRICE` | The secret wolves, the best score that opens them (1,000) and how many mythic coins each costs (1) |
| `MYTHIC_EVERY` | A mythic coin on every Nth pillar (1,000) |
| `WORLD_EVERY`, `FADE_TIME` | Points per world and how long the fade takes |
| `COUNTDOWN_SECONDS` | Countdown after unpausing |
| `ADMIN_HASH` | The admin code, stored as a hash (how to change it is in the comment above it) |
| `BOARD_SIZE` | How many players each leaderboard lists |
| `MUSIC_VOLUME` | How loud the music is compared with the sound effects |
| `SONGS` | The music: speed, chords, tune and instruments of each song (how to write them is explained above it) |

## Fonts and libraries

These fonts are used under the SIL Open Font License: Pixelify Sans (`fonts/OFL-LICENSE.txt`), Atkinson Hyperlegible by the Braille Institute (`fonts/AtkinsonHyperlegible-LICENSE.txt`) and OpenDyslexic by Abbie Gonzalez (`fonts/OpenDyslexic-LICENSE.txt`).
`lib/firebase.js` is the Firebase web SDK (Apache License 2.0; its licence notices are at the end of the file).
