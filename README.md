# IMG Group of Companies: pitch deck

A 12-slide presentation that runs in any browser, on a laptop or a phone.

## Present it

| Do this | To |
|---|---|
| Right arrow, space, click or swipe left | Go to the next slide |
| Left arrow, click on the left side or swipe right | Go back |
| 1 to 9 | Go straight to slides 1 to 9 |
| 0 | Slide 10 |
| Q | Slide 11, the packages |
| W | Slide 12, the contacts |
| F, or the button at the bottom | Full screen |
| Home / End | First / last slide |
| Drag with the mouse or a finger | The next slide follows your hand |
| Click a folder on slide 2 | Jump to that company |

Add `#11` to the link to open a slide directly, for example the packages. The deck animates on every computer, even when "animation effects" are switched off in Windows; add `?still` to the link for a version without motion.

## Put it live on GitHub

1. On github.com press **New repository**, give it a name such as `img-group-deck`, choose **Public** and create it.
2. Press **uploading an existing file** and drag in everything from this folder. `index.html` must be at the top, not inside another folder. Press **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then press **Save**.
4. After a minute or two the link is `https://YOUR-NAME.github.io/img-group-deck/`.

For the picture in WhatsApp previews, open `index.html` and change `assets/share.jpg` to the full address, for example `https://YOUR-NAME.github.io/img-group-deck/assets/share.jpg`. The page asks Google not to list it; remove the `robots` line in `index.html` if you want it in search results.

## Change prices, plans or phone numbers

1. Open `content.js` and press the pencil.
2. Type the price between the quotes, for example `price: '10,000'`. While it is empty, the card says "Price on request".
3. Press **Commit changes**. The live link updates in a minute or two.

The logos belong to their companies. Font licences are in `fonts/OFL.txt`.
