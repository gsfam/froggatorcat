# Setting up House Brain

## Who can see what

| | What they hold | Can they read your family's information? |
|---|---|---|
| **GitHub** | The empty app, like a blank planner | No. Nothing you type goes there |
| **Supabase** | Scrambled rows | No. It can see your internet address, how many rows there are, roughly how big they are, and when they change |
| **Your devices** | The readable copy | Yes. Anyone who can use an unlocked device can read it |
| **Anyone with your house phrase or a join link** | The key | Yes |

There are no ads, analytics or trackers, and the app loads nothing from other companies. Two things go outside, and only when you do them: opening a Pinterest or Instagram link, and pasting the deals question into Claude (it includes your grocery list, recipe names, stores, budget and ZIP if you filled it in).

## Before you start

- Turn on **two-factor login** for GitHub and Supabase. Whoever controls your GitHub can change the app itself, so this matters most.
- Use a GitHub username that isn't your family name. It shows in your web address.
- Never upload a backup file, `our-traditions-PRIVATE.json`, a join link or your house phrase to GitHub.

## 1. Put the app online (GitHub Pages)

1. At github.com, make a new **Public** repository called `house-brain`.
2. Click **uploading an existing file**, drag in everything from this folder, then **Commit changes**.
3. Go to **Settings > Pages**. Under Branch pick `main` and `/ (root)`, then **Save**.
4. After a minute or two the page shows your address, like `https://yourname.github.io/house-brain/`.

Strangers who find that address get a blank starter app, not yours.

## 2. Turn on private sync (Supabase)

Do this on the device you'll use most, ideally a computer.

1. At supabase.com, make a free account and a new project.
2. Find the **Project URL** and **publishable key** (or older `anon` key) in **Connect** or **API Keys**. Never use the *secret* or *service_role* key.
3. In House Brain: **Settings > Private sync > Set up the first device**. Paste both in.
4. The app suggests a **house phrase**. Write it on paper and keep it somewhere safe. **If you lose it and all your devices, nobody can recover the calendar**, including Supabase.
5. Press **Next**, then **Copy the script**. In Supabase open **SQL Editor**, paste, press **Run**.
6. Back in House Brain, press **Connect**.

For every other phone: **Settings > Connect another device** shows a code. Point the other phone's camera at it and open the link. It works between iPhone and Galaxy, and nothing gets sent in a message. A device with no camera can use the link under the code instead.

To load your traditions, work hours **and your allergy list**, go to **Settings > Restore a backup** and pick `our-traditions-PRIVATE.json`. Do this before planning meals. Then check that **Settings > Allergies** shows your list.

Free Supabase projects can pause after about a week with too little activity. A wall screen that stays on should prevent that. Your data is kept if it happens; press Restore in Supabase.

## 3. Set up the screens

**Old iPad**
1. Open your address in Safari, then **Share > Add to Home Screen**. Open it from the new icon.
2. Join from inside that app by pasting the link. It doesn't share storage with Safari.
3. In House Brain: **Settings > This screen > Bigger**.
4. In iPad settings: **Display & Brightness > Auto-Lock > Never**, and use **Accessibility > Guided Access** to lock it to this app.
5. An old iPad that no longer gets updates is the weakest link. Use it only for this: sign out of email, banking and shopping.

It's written for iPads back to about iOS 12. A blank page probably means older software than that.

**Touchscreen TV:** smart TVs often report what's on screen to the maker. Turn off "viewing information" or "automatic content recognition" in the TV's privacy settings. Better still, plug in a small computer and use the TV only as a monitor.

**Desktop:** open the address in Chrome or Edge and use the install icon in the address bar. Put a password on the computer's login.

Visitors can read a wall screen, so keep the babysitter page and anything medical off it when that matters.

## 4. Add things from your phone

**Galaxy:** scan the join code and open it in **Chrome** (if it opens in Samsung Internet, copy the link into Chrome). Then use Chrome's menu to **Install app** or **Add to Home screen**. House Brain then appears in the Share menu in Instagram, Pinterest and other apps.

**iPhone:** scan the join code, or set up here first, in **Safari**, then make this shortcut. It works from the Share menu and by voice, and it holds no keys.

1. New shortcut named **Add to House**. In its details turn on **Show in Share Sheet** for **Text** and **URLs**. If there's no input, **Ask For Text**.
2. Add **URL Encode** with **Shortcut Input**.
3. Add **Open URLs**: `https://YOUR-ADDRESS/#add=` followed by the encoded text.

Safari opens, files it and syncs. Everything after the `#` stays on your phone.

**Set up sync before you rely on your iPhone.** Safari can clear a website's saved data if you go about a week without opening it. With sync on, nothing is lost: scan the join code again and it all comes back. Without sync, that phone could be the only copy.

**Is adding from a phone safe?** With sync on, your phone scrambles each item before sending it. Keep a passcode on the phone, don't paste join codes into messages, and leave out passwords, account numbers and Social Security numbers. If you speak to Siri, Apple's Siri rules apply to your voice, so type anything sensitive.

**Morning reminder:** in Shortcuts, make an automation for 7:00 am daily that opens your address. The app can't send notifications by itself, because a company's server would need to read your schedule to send them.

## 5. If something goes wrong

- **Lost or stolen device:** on another device use **Settings > Change the lock**, run the new script, then send fresh join links. The lost device stops getting updates, but it still holds what it already had, so erase it with Find My or Google's Find Hub as well.
- **Selling a device:** **Settings > Erase this device**.
- **Backups:** backup files are readable by anyone who opens them. Keep them on an encrypted drive or in your password manager.

## 6. How it thinks

- **Whose day is it:** weekdays show Mom's schedule and a combined Dad and child schedule. Saturday and Sunday show one family schedule. **Calendar > Day** has Add and Remove for each. Typing works too: *mom work weekdays 9-5*.
- **Work days:** any event named *Work* with a start and end time counts. That parent's jobs wait until evening, the parent at home gets the mornings and jobs of 15 minutes or less, and bigger jobs wait for evenings or a day off. Remove one work day and that day goes back to normal.
- **Going away:** add a trip and house jobs, dinners, grocery extras and work pause. The day you leave and the day you're home stay light. The pet sitter page fills in dates, trash days and pet medicine by itself. Print it, or copy it as text. Never give a sitter your join link, which opens everything.
- **Do this next** shows one job at a time, for the time of day it is now.
- **Overdue jobs don't pile up.** Each adult gets a set number of extra minutes a day and the rest moves to "Can wait". Pet care, medication and trash never get pushed.
- **Dinners** favor your pantry, what expires soon, favorites, sales and budget.
- **The pantry tracks names, not amounts.** Recipe costs are rough guesses until you edit them.
- **Pet medication dates are placeholders.** Set yours from the package or your vet.

## 7. Food reserve and Move

- **Food reserve:** each week one freezer batch, one store-bought freezer item and about $10 of emergency food join your grocery list. Change or pause this under **Food reserve > Pace and goals**.
- **Pets** have their own reserve, goal and weekly amount.
- **Groceries from a photo:** on **Meals**, use **Add from a photo**. You send the picture to Claude yourself; House Brain never stores or uploads it. Keep faces, mail and prescription labels out of the shot, and check the list before saving.
- **Allergies:** the app checks names only. Always read the label. US labels don't have to call out mollusks.
- Check items off, press **Done shopping**, and type the dates printed on the packages. Emergency food comes back as a "use soon" job 60 days before its date.
- **Who's sick, routines and feelings** are private like everything else, but anyone looking at an unlocked screen can see them.
- **Move:** to keep workouts off a shared screen, turn off **Settings > This screen > Show workouts on this device** there.

## 8. Updating

Upload the new `index.html` over the old one in GitHub. Screens left on reload themselves around 3 am.
