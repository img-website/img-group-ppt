# IMG Group of Companies: pitch deck

A presentation that runs in any browser, on a laptop or a phone. The group deck has 5 slides. On slide 3 each company folder opens that company's own slides: BoostronixX (8), IMG Global Infotech (6) and Quto AI (9). After a company's last slide, the next slide is slide 4 of the group deck.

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
| P, or the people button on the last slide | Choose who is at today's meeting |
| Home / End | First / last slide |
| Drag with the mouse or a finger | The next slide follows your hand |

Add `#3` to the link to open a slide directly, or `#bx-1`, `#img-1`, `#quto-1` for a company's slides. The deck animates on every computer, even when "animation effects" are switched off in Windows; add `?still` to the link for a version without motion.

## Clients (slide 4)

Slide 4 shows the logos of 48 brands we work with, in rows that keep scrolling. A row stops while the mouse is on it, and a click on a logo opens that brand's Instagram in a new tab (Jagannath Polymers opens its website, because its Instagram page is gone).

To add a client, put the logo in `assets/clients/` as a `.webp` file (for example `assets/clients/new-brand.webp`) and add one line to `clients` in `content.js`: `['Brand name', 'Category', 'new-brand', 'instagram_handle']`. The last item can also be a full link that starts with `https://`. To remove a client, delete their line.

## Who is at the meeting (last slide)

The last slide shows an ID badge on a lanyard only for the people at today's meeting, each with a code the client scans to save that person in their phone. Pick the people in one of two ways:

- Open the deck with `?by=` and their short names at the end of the link, for example `https://YOUR-NAME.github.io/img-group-deck/?by=mohit` or, for two people, `?by=mohit,kamal`. The short names are `mohit`, `kamal`, `yatika`, `hitesh`, `rajat` and `jitendra`.
- Or press **P** during the deck (or the people button on the last slide), tick the names and press **Done**.

The laptop or phone remembers the choice for next time. With nobody picked, the slide shows the office address with a code for directions.

Scanning a card's code saves the full contact straight into the phone: name, designation, company, mobile, email, our three websites, the office address and a note about the group. It works with or without internet.

So much detail makes the code fine, so if a phone can't read it from where the client sits, **click the code** (or tap it on a phone or tablet): it opens large in the middle of the screen. Click outside it, the cross or press Esc to close it. On a phone or tablet the large view also has a **Save to this phone** button, for a client who is looking at the deck on their own phone; once the deck is online, that button saves the contact with the person's photo.

To add a person, add a line to `team` in `content.js` and put their photo in `assets/team/` as a `.webp` file, upright (4 wide by 5 high, for example 480 × 600). Then ask for `team/<name>.vcf` to be made again (it is made by `src/make_vcards.py` in the project folder), so the Save button gets the photo. Until then everything works, only without the photo.

## Put it live on GitHub

1. On github.com press **New repository**, give it a name such as `img-group-deck`, choose **Public** and create it.
2. Press **uploading an existing file** and drag in everything from this folder. `index.html` must be at the top, not inside another folder. Press **Commit changes**.
3. Open **Settings**, then **Pages**. Under **Branch** choose `main` and `/ (root)`, then press **Save**.
4. After a minute or two the link is `https://YOUR-NAME.github.io/img-group-deck/`.

For the picture in WhatsApp previews, open `index.html` and change `assets/share.jpg` to the full address, for example `https://YOUR-NAME.github.io/img-group-deck/assets/share.jpg`. The page asks Google not to list it; remove the `robots` line in `index.html` if you want it in search results.

## Change prices, plans, phone numbers or the ready-made apps

1. Open `content.js` and press the pencil.
2. For the BoostronixX packages, type the price between the quotes, for example `price: '10,000'`. While it is empty, the card says "Price on request". The people for the last slide, phone numbers, the office address, the results on slide 2 and the list of ready-made apps are in the same file. After changing a person's details, make their `team/` file again as described above; until then the Save button saves the contact without the photo.
3. Press **Commit changes**. The live link updates in a minute or two.

The logos belong to their companies. Font licences are in `fonts/OFL.txt`.
