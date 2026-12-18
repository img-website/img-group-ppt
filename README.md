# IMG Group of Companies: pitch deck

A presentation that runs in any browser, on a laptop or a phone. The group deck has 5 slides. On slide 3 each company folder opens that company's own slides: BoostronixX (9), IMG Global Infotech (6) and Quto AI (10).

## Present it

| Do this | To |
|---|---|
| Right arrow, space, click or swipe left | Go to the next slide |
| Left arrow, click on the left side or swipe right | Go back |
| 1 to 5 | Go straight to a slide of the group deck |
| Click a folder on slide 3 | Open that company's slides |
| B | Open the BoostronixX slides |
| I | Open the IMG Global Infotech slides |
| Q (or A) | Open the Quto AI slides |
| 1 to 9 inside a company's slides | Go straight to that slide (0 = slide 10 of Quto AI) |
| Esc, or the grid button at the bottom | Back to the three companies (slide 3) |
| F, or the button at the bottom | Full screen |
| Home / End | First / last slide |
| Drag with the mouse or a finger | The next slide follows your hand |

Add `#3` to the link to open a slide directly, or `#bx-1`, `#img-1`, `#quto-1` for a company's slides. The deck animates on every computer, even when "animation effects" are switched off in Windows; add `?still` to the link for a version without motion. The Quto AI and IMG Global Infotech slides take their fonts (Fraunces, Instrument Sans, Sora, DM Sans) from Google Fonts, so open the deck online at least once.

## Put it live on GitHub

1. On github.com press **New repository**, give it a name such as `img-group-deck`, choose **Public** and create it.
2. Press **uploading an existing file** and drag in everything from this folder. `index.html` must be at the top, not inside another folder. Press **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then press **Save**.
4. After a minute or two the link is `https://YOUR-NAME.github.io/img-group-deck/`.

For the picture in WhatsApp previews, open `index.html` and change `assets/share.jpg` to the full address, for example `https://YOUR-NAME.github.io/img-group-deck/assets/share.jpg`. The page asks Google not to list it; remove the `robots` line in `index.html` if you want it in search results.

## Change prices, plans, phone numbers or the ready-made apps

1. Open `content.js` and press the pencil.
2. For the BoostronixX packages, type the price between the quotes, for example `price: '10,000'`. While it is empty, the card says "Price on request". Phone numbers, the office address, the receipt on slide 2 and the list of ready-made apps are in the same file.
3. Press **Commit changes**. The live link updates in a minute or two.

The logos belong to their companies. Font licences are in `fonts/OFL.txt`.
