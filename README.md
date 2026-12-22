# 苏禾 & James: concept wedding site

A wedding site for an invented couple, built by Tidewright, in Chinese and English. The couple, guests and places aren't real, and replies stay in the visitor's own browser.

**Guests** open their own link (`#for-lan`), see the invitation addressed to them, follow a red thread through the day, the map and the reply form, and reply for each person with a dinner choice and dietary needs. Replying ties a bow and hangs their message on the thread.
**The couple** (`#plan`) see who's coming, numbers for the kitchen, dietary needs and coach seats, arrange three long tables by tapping or automatically, copy each household's link and download the list.

Plain HTML, CSS and JavaScript with no build step. Put the folder on any static host.

- `data.js`: the couple, schedule, guest list, meals and all wording
- `app.js`: invitation, thread, replies, seating and downloads

Personal links are not private: anyone who changes the name in the address sees another invitation. A real site needs unguessable links and a password on the couple's page.

## Licences
Bodoni Moda, Karla and ZCOOL XiaoWei are under the SIL Open Font License. `display-zh.woff2` holds only the characters used on the site, so rebuild it if you add Chinese text.

## To turn it into a real one
Add a server for replies, private links, a login for the couple, email or message reminders, and a privacy note about dietary information. Then remove the three `CONCEPT MARKER` items and the sample guests.
