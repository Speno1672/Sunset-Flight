# Sunset Flight

A flappy-style arcade game for phone and PC. Tap, click or press Space to flap through the pillars, collect coins, unlock gold characters and fly through four worlds. It can be installed like an app and works offline once it has been opened.

## Put it on GitHub Pages

1. On github.com, click **New repository**. Name it `Sunset-Flight`, set it to **Public**, and click **Create repository**.
2. On the new repository page, click **uploading an existing file** (or **Add file > Upload files**).
3. Unzip the download and open the `Sunset-Flight` folder. Select **everything inside it** (`index.html`, `manifest.json`, `sw.js`, `README.md` and the `fonts`, `icons`, `sprites` and `worlds` folders) and drag it all onto the GitHub page.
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

## Updating the game later

1. Upload the changed files to the repository with the **same names in the same folders**. GitHub replaces the old ones.
2. Open `sw.js` on GitHub, click the pencil to edit it, and change the version on the line
   `const VERSION = 'sunset-flight-v1';` to `v2` (then `v3` the next time, and so on). Commit the change.
   This tells every phone and PC to throw away its saved copy and fetch the new files.
3. Installed copies pick up the update the next time they are opened with the internet on. It can take two opens.

## Good to know

- **File names are case-sensitive on GitHub.** `Gold_Fox.png` and `gold_fox.png` are different files there, so keep every name exactly as it is.
- **Progress is saved on each device**, in that browser. Coins, best score and unlocks don't move between your PC and phone. On iPhone, the installed app keeps its own progress, separate from Safari.
- **Open the GitHub link to play.** Double-clicking `index.html` on your computer still runs the game, but without the pixel font or offline mode, because browsers block those for files on disk.

## Settings you can change

They are near the top of the script in `index.html`:

| Setting | What it does |
|---|---|
| `GRAVITY`, `FLAP_VELOCITY`, `MAX_FALL` | How fast you fall and how strong each flap is |
| `SCROLL_SPEED` | How fast the world moves |
| `GAP`, `SPACING` | Size of the gaps and distance between pillars |
| `COIN_EVERY` | Coin on every Nth pillar |
| `GOLD_PRICE`, `GOLD_PRICES` | Price of gold characters (with special prices) |
| `WORLD_EVERY`, `FADE_TIME` | Points per world and how long the fade takes |
| `COUNTDOWN_SECONDS` | Countdown after unpausing |
| `ADMIN_HASH` | The admin code, stored as a hash (how to change it is in the comment above it) |

## Font

Pixelify Sans, used under the SIL Open Font License (see `fonts/OFL-LICENSE.txt`).
