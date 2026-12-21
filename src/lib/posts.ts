// Blog posts for /journal. Posts are sorted by date (newest first) when
// exported, so the order you add them in here does not matter.
// Content uses a tiny markdown-ish format:
//   - Paragraphs separated by blank lines.
//   - Lines starting with "## " become h2 section headings.
//   - Lines starting with "### " become h3 sub-headings.
//   - Lines starting with "- " become list items in a ul.
//   - Lines wrapped in `backticks` get rendered as inline code.
//   - [text](/journal/slug) becomes a styled link (internal or external).
//   - Triple-backtick fenced blocks become preformatted code blocks.
//   - ![alt](/journal/image.jpg "Optional caption") on its own line becomes a
//     full-width figure. Put post images in public/journal/.
// Keep paragraphs in plain prose (no em dashes, no -- substitutes).

export type Post = {
  slug: string;
  title: string;
  summary: string;
  date: string; // ISO date string
  readMinutes: number;
  tags: string[];
  content: string;
  /**
   * Answer-first summary card rendered prominently between the post header
   * and the body, for posts that rank on problem searches: visitors arriving
   * from Google want the solution before the story. Rendered by TldrCard;
   * internal hrefs (starting with /) become client-side links.
   */
  tldr?: {
    text: string;
    actions: { href: string; label: string; primary?: boolean }[];
  };
};

const allPosts: Post[] = [
  {
    slug: "small-business-website-photos",
    title:
      "Better website photos with the phone in your pocket: a shot list for small businesses",
    summary:
      "Real photos of your place, your people, and your work build trust faster than stock images, and a phone is good enough to take them. The six shots every business should have, three habits that make phone photos look professional, and what to do before you upload.",
    date: "2026-12-21",
    readMinutes: 8,
    tags: ["Web", "Small Business", "Tutorial"],
    content: `Most small business websites I look at have the same weak spot, and it is not the design or the wording. It is the photos. A blurry shot of the storefront from five years ago, a stock photo of people in suits shaking hands, and a logo stretched to fill the top of the page.

Here is the thing: the phone in your pocket is good enough to fix all of that. You do not need a photographer for the everyday pictures on your website and your Google listing. You need a short list of what to shoot, a few habits that make any phone photo look better, and twenty minutes of cleanup before you upload.

This post covers all three, in plain English.

## Why real photos beat stock photos

When a customer is deciding between you and the business down the road, they are really asking one question: "Can I trust these people?" Photos answer that faster than anything you write.

Stock photos answer it badly. Customers have seen the same smiling call center worker on a dozen other websites, and they can tell. A slightly imperfect photo of your actual crew, your actual shop, and your actual finished work says "we are real and this is what you get." That is worth more than any polished image you can buy.

Real photos also do double duty. The same pictures that go on your website belong on your Google Business Profile, which is often the first thing people see when they search for what you do. [Our local SEO guide](/journal/local-seo-basics-small-business) explains why a profile with fresh, real photos tends to get more attention than one with a logo and an old storefront shot.

## The shot list: six photos every business should have

You do not need hundreds of photos. You need the right handful, kept up to date. Here is the list I give people:

![A shot list of six photos every small business website needs: the front of your building, you and your team, your work in progress, the finished result, the inside of your space, and the details that make you different. Below it, three habits: use window light, hold the phone steady, and keep the background clean](/journal/small-business-website-photos-shot-list.svg "The six-photo shot list, plus the three habits that matter most")

1. **The outside of your place.** Shoot the front of your building, shop, or office the way a first-time customer sees it pulling into the lot. This helps people recognize you when they arrive. If you work out of a truck or van, the truck with your name on it is your storefront.

2. **You and your team.** People buy from people. A friendly, well-lit photo of the owner and a group shot of the crew make a bigger difference than almost anything else on an About page.

3. **Work in progress.** Hands doing the work: a stylist in West Ashley mid-cut, a roofer in Goose Creek laying shingles, a baker shaping dough. These show skill and care in a way a finished product cannot.

4. **The finished result.** The plated dish, the clean kitchen after a remodel, the landscaped yard. If you can, take a "before" photo too, from the same spot, so you can show the change side by side.

5. **The inside of your space.** If customers come to you, show them what they are walking into: the waiting area, the counter, the dining room. It takes the uncertainty out of the first visit.

6. **The details that make you different.** The custom tool you built, the local ingredients, the view from your patio on Johns Island. Whatever you mention when you are bragging to a friend, photograph it.

A quick note on people: always ask before you photograph a customer or an employee for your website, and respect a "no." It is simple courtesy, and it avoids an awkward conversation later.

## Three habits that make phone photos look professional

The difference between an amateur photo and a good one is rarely the camera. It is almost always light, steadiness, and what is in the background.

### Use soft, natural light

Light matters more than anything else. Turn off the flash, which flattens everything and creates harsh shadows. Instead, put your subject near a window, or step outside.

Outdoors, midday sun is the hardest light to work with because it casts dark shadows under eyes and hats. Here in the Lowcountry that summer sun is fierce. Shoot in the morning, the late afternoon, or on an overcast day, when the light is softer and more even. Cloudy days are secretly great for photos.

One more rule: keep the light in front of your subject, not behind them. If someone stands in front of a bright window, the phone exposes for the window and your subject turns into a dark silhouette.

### Hold the phone steady and level

- Wipe the lens first. Phone lenses live in pockets and pick up fingerprints, which make photos look hazy. This one habit fixes a surprising number of bad pictures.
- Hold the phone with both hands and tuck your elbows in, or lean against a wall or a doorframe.
- Tap the screen on your subject to tell the phone what to focus on.
- Turn on the grid lines in your camera settings. They help keep walls and horizons straight, which is the fastest way to make a photo look intentional.

### Clean up the background

Before you press the button, look at the edges of the screen, not just the middle. Move the trash can, the stack of boxes, the extension cord, and the coffee cup. A clean background makes the subject look better and makes your business look more organized.

Also think about orientation. For your website's big banner at the top of a page, shoot horizontally (hold the phone sideways). For social media and some profile spots, vertical works fine. When in doubt, take both.

## Before you upload: three quick steps

You have your photos. Do not upload them straight from your phone yet.

### 1. Resize them

A photo straight off a modern phone is far bigger than any website needs, and giant images are one of the most common reasons small business sites load slowly. Shrink each photo to roughly the size it will appear on the page before uploading. [My post on website speed](/journal/small-business-website-speed) walks through how to do this with free tools, and why it matters so much.

### 2. Give each photo a sensible name and a description

Rename files from something like IMG_4821.jpg to something that describes them, like summerville-kitchen-remodel-after.jpg. It helps you find them later, and search engines read file names too.

Most website builders also have a box for **alt text** when you add an image. Alt text is a short written description of the photo. Screen readers (software that reads web pages aloud for people who are blind or have low vision) speak it out loud, and it shows up if the image fails to load. Describe what is actually in the picture in one plain sentence, like "Finished screened porch with ceiling fan and wood floors." Skip stuffing it with keywords.

### 3. Keep edits light

A little brightening or straightening is fine. Heavy filters are not, especially on your Google listing. Google's own [tips for Business Profile photos](https://support.google.com/business/answer/6123536) ask for photos that are in focus and well lit, without significant alterations or excessive filters, and in JPG or PNG format. The goal is to show customers what they will actually get, so the photo should look like real life on a good day.

## Do not lose them

Good photos of your work become one of your most valuable marketing assets over time, and they are easy to lose. They sit on one phone, and phones get dropped in the harbor. Make a habit of moving your best business photos into a shared folder and a real backup. [My plain-English backup plan](/journal/small-business-backup-plan) covers how to set that up so one lost phone does not take years of before-and-after shots with it.

## When to hire a photographer

A phone covers the everyday photos. A professional is worth it for a few specific things: a polished headshot for the owner, the main photo at the top of your homepage, and anything where the photo itself is the product, like a restaurant menu or a high-end remodel portfolio.

A common approach is to hire a pro once for the hero shots, then keep the site fresh with your own phone photos every few weeks. Old photos make a business look like it stopped paying attention; new ones show you are open and busy.

## Your next steps this week

- Pick a bright, overcast morning and walk through the six-photo shot list.
- Wipe the lens, turn on the grid, and turn off the flash before you start.
- Choose the best shot of each, resize them, and give them sensible names and alt text.
- Replace any stock photos and outdated pictures on your homepage and Google Business Profile.
- Put a reminder on your calendar to take a few new photos every month.

If you would like help getting your new photos onto your website properly, or a second opinion on which pictures are doing you favors and which ones are not, that is work I do for local businesses. Send me a note through the contact form and I will take a look.`,
  },
  {
    slug: "small-business-backup-plan",
    title:
      "If your computer died tomorrow, what would your business lose? A plain-English backup plan",
    summary:
      "Customer lists, invoices, photos, and your website all live somewhere that can fail, get stolen, or get scrambled by ransomware. What to back up, the 3-2-1 rule in plain English, why syncing is not backing up, and the restore test almost everyone skips.",
    date: "2026-12-14",
    readMinutes: 8,
    tags: ["Small Business", "Security", "Tutorial"],
    content: `Here is a question most small business owners never ask until it is too late: if your laptop were stolen from the truck tonight, or the office computer simply refused to turn on tomorrow morning, what would you lose?

For a lot of businesses the honest answer is "more than I would like to think about." The customer list. Years of invoices and bookkeeping files. The photos of finished jobs you use for marketing. The quote template you spent a weekend getting just right. None of it feels fragile until the one copy of it is gone.

The good news is that a solid backup plan is not complicated. This post covers what to back up, the simple rule the professionals use, why syncing is not backing up, and the one step nearly everybody skips.

## What actually needs a backup

Start by making a list. Walk through a normal week and write down every file or account you would panic about losing. For most small businesses it looks something like this:

- **Customer and contact lists**, whether they live in a spreadsheet, your phone, or a customer management app
- **Money records**: invoices, estimates, receipts, and bookkeeping files
- **Photos and videos**, especially before-and-after shots of your work
- **Documents you reuse**: contracts, price sheets, forms, templates
- **Email**, if important agreements and customer conversations live there
- **Your website's content**: the words, photos, and product or service lists

## The 3-2-1 rule, in plain English

The rule backup professionals lean on is called 3-2-1, and the U.S. Cybersecurity and Infrastructure Security Agency (CISA) describes it on its [guide to backing up business data](https://www.cisa.gov/back-business-data). In plain terms:

- **3 copies** of everything important: the original you work from, plus two backups.
- **2 different kinds of storage**, for example your computer's own drive and a separate external drive, or a drive and a cloud service. If one kind fails, the other probably will not fail the same way at the same time.
- **1 copy somewhere else**, away from your building. A fire, flood, break-in, or hurricane does not care how many copies you had if they were all on the same desk.

![A diagram of the 3-2-1 backup rule: three copies of your files (the original on your computer, a copy on an external drive, and a copy in the cloud), on two kinds of storage, with one copy kept away from your building. Below it, a reminder to test a restore every few months](/journal/small-business-backup-plan-three-two-one.svg "The 3-2-1 rule: three copies, two kinds of storage, one somewhere else")

Here in the Lowcountry that last part deserves extra attention. A shop in North Charleston or an office on Daniel Island can do everything else right and still lose it all to one bad storm if every copy sits in the same room. A cloud backup counts as "somewhere else," and so does an external drive that goes home with you or into a safe deposit box.

## Syncing is not the same as backing up

This is the misunderstanding I run into most often. Services like Dropbox, Google Drive, OneDrive, and iCloud Drive are wonderful, and many people assume that because their files are "in the cloud," they are backed up. Not quite.

A sync service keeps the same files identical everywhere. That is the whole point of it. But it means that when something goes wrong on your computer, the mistake syncs too:

- Delete a folder by accident, and it disappears from the cloud and from every other device.
- Save over a good spreadsheet with a bad version, and the bad version is what syncs.
- If ransomware (malicious software that scrambles your files and demands payment) gets onto your computer, the scrambled files can sync right along with everything else.

Many sync services keep deleted files and older versions for a while, which can save you in a pinch, but how long they keep them depends on the service and your plan. Look it up for the service you use. A real backup is different: it keeps separate copies from different points in time, so you can go back to last Tuesday's version even if today's is ruined.

The practical answer is to use both. Keep syncing for convenience, and add a true backup underneath it.

## A simple setup that works for most small businesses

You do not need a server closet. For a business with one to a handful of computers, this covers the 3-2-1 rule:

1. **Turn on your computer's built-in backup to an external drive.** Macs have Time Machine and Windows has its own File History feature. Plug in an external drive, turn the feature on, and let it run on its own. That is copy number two, on a second kind of storage.

2. **Add a cloud backup service.** Pick a backup service (not just a sync folder) that runs automatically in the background and keeps older versions of your files. That is copy number three, and it lives somewhere else.

3. **Keep at least one copy disconnected.** The Federal Trade Commission's [ransomware guidance for small businesses](https://www.ftc.gov/business-guidance/small-businesses/cybersecurity/ransomware) recommends offline, off-site, encrypted backups of the information your business depends on. "Offline" means a copy that is not plugged in or connected all the time, so an attack on your computer cannot reach it. An external drive you plug in for the weekly backup, then unplug and put away, does this nicely.

4. **Use separate logins for your backups.** Your backup service should have its own strong password and two-factor sign-in (a code from your phone in addition to the password). If someone gets into your email, they should not also get the keys to your backups. [Our account ownership checkup](/journal/website-account-ownership-checkup) covers setting this up across all your important accounts.

A bakery in Mount Pleasant with one office computer and a landscaping crew in North Charleston with three laptops can both follow these four steps. The only difference is how many times you repeat them.

## Online services need a backup too

Big online services are generally reliable at keeping their own systems running. What they are not designed to protect you from is your own mistakes, a former employee deleting things on the way out, or someone getting into your account.

So for the online tools you depend on:

- **Look for an export button.** Most bookkeeping, customer management, and invoicing apps let you export your data as a spreadsheet or file. Do it on a schedule, maybe monthly, and put the export where your other backups go.
- **Check what your email provider keeps.** Find out how long deleted mail is recoverable and whether your plan includes any extra backup or retention. If not, consider exporting important mailboxes occasionally.
- **Do not trust a scam's sense of urgency.** A lot of ransomware and account takeovers start with an email or text that rushes you into clicking. The same habits from [our post on fake domain renewal notices](/journal/fake-domain-renewal-notices) apply: slow down, and log in yourself instead of clicking the link.

## Do not forget your website

Your website is a business record too. How you back it up depends on how it was built. Hosted builders like Squarespace, Wix, and Google Sites keep the site running for you, but it is still worth finding out whether your plan lets you restore an earlier version, and keeping your own copy of the things that are hard to recreate: the page text, your photos, and your product or service list. If your site runs on WordPress or a custom setup, ask whoever maintains it two direct questions: "How often is the site backed up, and where?" and "When did you last test restoring it?"

If you are not sure which kind of site you have, [our comparison of website builders and custom sites](/journal/website-builder-vs-custom-site) explains the difference and why it matters for questions like this one.

## The step everyone skips: test a restore

A backup you have never restored from is a hope, not a plan. Drives fail quietly. Backup apps stop running after an update and nobody notices. Settings get changed.

Every few months, pick a file, delete a copy of it (or pretend you did), and get it back from each backup. Can you find it? Does it open? Is it recent? If the answer to any of those is no, you just found the problem on a calm Tuesday instead of during an emergency.

While you are at it, write down where each backup lives and how to restore from it, and keep that note somewhere safe.

## Your next steps this week

- Make the list of files and accounts you cannot afford to lose.
- Plug in an external drive and turn on Time Machine or File History.
- Sign up for a true cloud backup service and let it run.
- Export the data from your most important online apps.
- Put a reminder on your calendar to test a restore in three months.

An afternoon of setup and a few minutes a month, and a bad day stays a bad day instead of becoming a disaster.

If you would like help setting this up, or you want someone to check that your website and business accounts are actually backed up, that is work I do for local businesses. Send me a note through the contact form and I will help you get it sorted.`,
  },
  {
    slug: "asking-customers-for-google-reviews",
    title: "How to ask customers for Google reviews without breaking the rules",
    summary:
      "Reviews decide whether people who find you on Google actually call you, and the businesses with lots of them mostly just ask. A plain-English routine for asking every customer, the shortcuts that Google and the FTC prohibit, and how to answer the reviews that come back, good and bad.",
    date: "2026-12-07",
    readMinutes: 8,
    tags: ["SEO", "Small Business", "Tutorial"],
    content: `Think about the last time you searched for a plumber, a dentist, or a place to get lunch. You probably looked at the map, glanced at the stars, and read a couple of reviews before you tapped anything. Your customers do the same thing when they find you.

That makes reviews one of the most valuable, and most neglected, things a small business can collect online. The businesses with a long, healthy list of reviews are rarely doing anything clever. They ask, consistently, and they answer what comes back.

This post covers a simple routine for asking every customer, the shortcuts you should never take (some of them are against Google's rules, and some can get you in trouble with the Federal Trade Commission), and how to reply to reviews, including the one-star ones that ruin your afternoon.

## Why reviews matter more than you might think

Reviews do two jobs at once. First, they are part of how Google decides which local businesses to show when someone nearby searches for what you do. [Our local SEO basics post](/journal/local-seo-basics-small-business) covers that side, along with the Google Business Profile that holds your reviews.

Second, and more important, reviews are what a stranger reads right before deciding whether to call you or the next business on the list. A handful of recent, specific reviews from real customers says "this place is open, busy, and treats people well" better than anything you could write about yourself.

The catch is that happy customers rarely leave a review on their own. Unhappy ones are more motivated. If you never ask, your reviews end up describing your worst days instead of your normal ones.

## Step one: get your review link

Before you can ask, you need a direct link that drops customers right onto your review form, so they do not have to hunt for the button.

You get it from your Google Business Profile. Sign in with the Google account that manages your profile, open your profile, and look for the reviews section, where Google offers a "Get more reviews" option that lets you copy a short link or make a QR code. Google moves its buttons around from time to time, so if the screen looks different, [Google's own tips page on getting more reviews](https://support.google.com/business/answer/7035772) has the current steps.

If you cannot get into your Business Profile at all, or someone who no longer works for you is the owner, fix that first. [Our account ownership checkup](/journal/website-account-ownership-checkup) walks through how to get the keys back.

Save the link somewhere you can grab it in two seconds: a note on your phone, a text shortcut, your email signature.

## Step two: ask every customer, the same way

This is the part that matters most, and it is also where well-meaning business owners accidentally break the rules. The routine is simple:

- **Ask everyone.** Not just the customers who seemed thrilled. Everyone who did business with you gets the same request.
- **Ask soon.** The best moment is right after the job is done or the order is picked up, while the experience is fresh. A day later is fine. A month later, most people have moved on.
- **Make it one tap.** Send the link by text or email. Print the QR code on receipts, invoices, or a small card at the register. Google's tips page suggests thank-you emails and receipts as natural places for it.
- **Keep the words plain.** Something like: "Thanks for choosing us. If you have a minute, we would really appreciate a Google review. It helps other people find us." That is all it needs to say.
- **Do not tell people what to write.** Let customers describe their experience in their own words, with whatever rating they think is fair.

![A four-step loop: do the job well, ask every customer with one link, they write their own words with any rating, and reply to every review. Below it, four things to never do: offer a discount or gift for a review, ask only happy customers, write or buy reviews yourself, and hover while they type it at the counter](/journal/asking-customers-for-google-reviews-loop.svg "The review loop, and the shortcuts to skip")

A landscaper in West Ashley can text the link from the truck as they pull away. A bakery on James Island can put a QR code card next to the register. A contractor in Walterboro can add one line to the bottom of every invoice. The method changes with the business. The habit is the same.

## The shortcuts to skip

Every one of these is tempting, and every one of them can backfire. I am not a lawyer and this is not legal advice, but the rules below come straight from Google and the FTC, and they are worth reading in their own words.

### Do not offer anything in exchange for a review

No discounts, no free item, no entry into a drawing, no "leave us five stars and get ten percent off." Google's [prohibited content policy](https://support.google.com/contributionpolicy/answer/7400114) does not allow businesses to offer incentives for posting a review, changing one, or removing a negative one. Google can remove reviews it decides were bought this way.

The FTC has its own rule here. In 2024 it finalized a rule on [fake reviews and testimonials](https://www.ftc.gov/news-events/news/press-releases/2024/08/federal-trade-commission-announces-final-rule-banning-fake-reviews-testimonials) that, among other things, prohibits offering rewards for reviews that express a particular sentiment, such as a discount only for five-star reviews. Simply put: if there is a reward attached, leave it out.

### Do not ask only the happy customers

Some review tools send a quick "how did we do?" survey first, then pass only the happy customers on to Google and route everyone else to a private feedback form. Google's policy specifically prohibits discouraging negative reviews or selectively asking for positive ones, so this approach puts your listing at risk. If a review tool you are considering works this way, pick a different one.

### Do not write, buy, or trade reviews

No reviews from yourself, your family, or your staff posing as customers. No services that sell reviews. No "I will review you if you review me" swaps with the shop next door. The FTC rule addresses fake and purchased reviews directly, and Google watches for it too.

### Do not pressure people on the spot

Handing someone a tablet at the counter and waiting while they type is pressure, even when it is friendly. Google's policy also warns against requiring or pressuring customers to leave reviews while they are on the premises. Give them the link or the card and let them do it later, on their own phone.

### Watch out for "review help" sales calls

You may get calls or emails offering to boost your rating or remove your bad reviews for a fee. Treat these with the same suspicion we recommended in [our post on fake domain renewal notices](/journal/fake-domain-renewal-notices). Nobody outside Google can make a legitimate review disappear for money, and buying reviews is exactly what the rules above prohibit.

## Step three: reply to every review

Replying is free and takes a few minutes a week. Your reply is visible to everyone who reads the review, so you are really writing for the next customer.

### Replying to good reviews

Keep it short and human. Thank them by first name if they used one, and mention something specific when you can. "Thanks, Maria, glad the new water heater is keeping up with the cold mornings" beats a copied "Thank you for your business!" every time.

### Replying to bad reviews

This is the hard part. A few ground rules:

- **Wait before you reply.** Give yourself an hour, or a night. Do not answer while you are angry.
- **Stay calm and brief.** Acknowledge the problem, apologize for the experience where that is fair, and offer to make it right offline: "Please call me directly at the shop so I can sort this out."
- **Never argue in public, and never share private details.** Even if the customer is flat wrong, a back-and-forth makes you look worse than the original review did. And never post anything about their account, their visit, or their personal information.
- **Fix what you can.** If the review points at a real problem, fixing it is the best reply of all.

If a review breaks Google's rules (it is spam, it is plainly about a different business, or it contains harassment or hate speech), you can report it from your Business Profile. Google decides whether to remove it. A review you simply disagree with, written by a real customer, will almost certainly stay, which is why a calm public reply matters so much.

## Make it a habit

None of this works as a one-time push. What works is a small, steady routine:

- Add the review link to your invoice, receipt, or follow-up text template so the ask happens automatically.
- Set a weekly reminder, maybe Monday morning, to read and reply to any new reviews.
- Every few months, read your reviews as a group. The patterns are free advice about your business.

## The short version

Get your review link from your Google Business Profile. Ask every customer, soon after the job, with one tap and no strings attached. Never offer rewards, never filter out unhappy customers, never fake it. Reply to every review, kindly and briefly, especially the bad ones.

If your Google Business Profile is a mess, you are not sure who controls it, or you want your website to show off the reviews you already have, that is work I do for local businesses. Send me a note through the contact form and I will help you get it sorted.`,
  },
  {
    slug: "website-account-ownership-checkup",
    title:
      "Who holds the keys to your website? A one-afternoon ownership checkup",
    summary:
      "Your domain, website, email, and Google listing each live in an account, and many small businesses discover too late that someone else owns one of them. The six accounts to check, how to tell who really controls each, and how to take the keys back politely.",
    date: "2026-11-30",
    readMinutes: 8,
    tags: ["Small Business", "Security", "Web", "Tutorial"],
    content: `Here is a question worth answering before you need to: if your web designer moved away tomorrow, or the employee who set up your email quit, could you still log in to everything that runs your business online?

For a lot of small businesses the honest answer is "probably not." It is rarely anyone's fault. A nephew registered the domain on his own card years ago. A former office manager created the Google listing with her personal Gmail. The designer set up the website under their agency account because it was easier at the time. Everything works fine, right up until the day you need to change something and the person with the keys is not answering.

This post walks through the six accounts that matter, how to tell who actually controls each one, and how to move them into your hands without drama. Set aside one afternoon. You only have to do this once, and then a quick look each year keeps it tidy.

## Why this matters more than it sounds

Your online presence is not one thing. It is a handful of separate accounts at separate companies that happen to point at each other. The domain points to the website. The domain also tells the world where your email goes. Your Google listing points to the website and the phone. Lose control of any one of them and the others start to wobble.

The painful part is that you usually find out at the worst moment: the domain is about to lapse and the renewal reminders are going to someone who left, or a customer reports that your Google hours are wrong and nobody can log in to fix them. Locking down ownership now turns a future emergency into a non-event.

## The six keys

![A diagram of six account cards: domain registrar, website platform, business email, Google Business Profile, Google Search Console, and a password manager that holds them all. Each card shows the business owner as owner and helpers as invited users](/journal/website-account-ownership-checkup-keyring.svg "The keyring: you own every account, helpers get invited access")

### 1. The domain registrar

This is the company where your domain name (yourbusiness.com) is registered: Namecheap, GoDaddy, Cloudflare, Squarespace, and so on. It is the most important key on the ring, because whoever controls the domain controls where your website and email go.

**How to check:** log in to the registrar and confirm the domain shows up in an account under your name and your email address. If you cannot remember which registrar you used, a free lookup at [ICANN's registration data tool](https://lookup.icann.org) will tell you the registrar's name and the expiration date. While you are there, look at the date. If you have ever gotten a scary letter about it, [our guide to fake domain renewal notices](/journal/fake-domain-renewal-notices) explains why the real answer always lives inside this account.

### 2. The website platform

Squarespace, Wix, Google Sites, WordPress hosting, or a custom setup. Somebody has the account that pays the bill and can publish changes.

**How to check:** can you log in yourself, with your own email, and edit a page? If the only login belongs to your designer, ask them to make you the account owner and add themselves as a contributor or collaborator instead. Most platforms have a way to do exactly this. The goal is that a designer works on your site as a guest in your account, not that you are a guest in theirs.

### 3. Business email

If your email ends in @yourbusiness.com, it runs through a provider like Google Workspace, Microsoft 365, Zoho, or your registrar's email service. Someone is the administrator, which means they can reset any mailbox password, including yours.

**How to check:** find out which provider you use and whether you have an administrator login. You should. Employees get their own mailboxes, not the admin keys. If you use free forwarding instead of full mailboxes, the forwarding settings usually live at your registrar, which is one more reason key number one matters. [Our email forwarding comparison](/journal/free-email-forwarding-custom-domain) covers how those setups work.

### 4. Google Business Profile

This is the listing that shows up on Google Maps and in local search results with your hours, photos, and reviews. For many local businesses it gets more eyes than the website does.

Google lets a profile have several people with different levels of access: one primary owner, other owners, and managers. Managers can edit the listing but cannot add or remove people. Google's help page on [managing owners and managers](https://support.google.com/business/answer/3403100) explains each role.

**How to check:** sign in to Google with the account you use for the business and look at the profile's settings for the list of people with access. You want to be the primary owner. If a former employee or marketer is the primary owner and you are only a manager, ask them to transfer primary ownership to you. Google's help pages walk through that transfer, and it takes the current primary owner a few clicks.

If the profile was claimed by someone you can no longer reach at all, Google has a process for requesting access to a listing, though it takes longer. Better to sort it out while everyone is still on speaking terms. [Our local SEO basics post](/journal/local-seo-basics-small-business) covers what to do with the profile once it is firmly yours.

### 5. Google Search Console

Search Console is Google's free dashboard that shows how your site appears in search, which searches bring people in, and whether anything is broken. If someone set up your site properly, they probably connected it. If you followed [the twenty dollar website setup](/journal/twenty-dollar-website-setup), you connected it yourself.

**How to check:** sign in at search.google.com/search-console with your business Google account and see whether your site is listed. If it is not, either nobody set it up, or it was set up under someone else's account. Either way, the fix is to add and verify the site under your own account. Search Console allows more than one owner, so you can add yourself without kicking anyone out, then remove old helpers later.

### 6. The password manager that holds them all

The final key is not an account at a web company. It is the place you keep the other five logins. A password manager (1Password, Bitwarden, the one built into your phone or browser) is far better than a sticky note in the register drawer or a spreadsheet called "passwords."

While you are adding each login, turn on two-factor sign-in (a code from your phone in addition to the password) for every account that offers it. Start with the registrar and the email admin account, since those two can unlock most of the others.

## How to take the keys back without drama

Most of the time, the person holding a key is not hiding anything. They set things up to be helpful, and it never occurred to anyone to hand over ownership. So keep it friendly:

- **Ask for ownership, not passwords.** Every service above has a proper way to invite a person or transfer an account. Asking someone to share their personal password just moves the problem around.
- **Let helpers stay as helpers.** Your designer can keep contributor access to the website. Your marketer can stay a manager on the Google listing. The point is not to lock people out, it is to make sure the top spot is yours.
- **Use an email address that belongs to the business.** A shared address like owner@ or admin@ on your own domain survives staff changes better than any one person's inbox.
- **Do it before anyone leaves.** A handoff during a friendly working relationship takes minutes. The same handoff after a falling out can take weeks.

A landscaper on Johns Island and a salon in Summerville have the same six keys. The details differ, the checklist does not.

## A one-page record for the file

When you are done, write a short note and keep it somewhere safe, alongside your insurance papers or in your password manager's notes. For each of the six keys, list:

- The company name and the website address you use to log in
- Which email address owns the account
- Who else has access, and at what level
- When the yearly bill renews, and which card pays it

That page is worth more than it looks. If you ever bring in a new web person, a bookkeeper, or a business partner, it answers in five minutes what otherwise takes a week of digging. And if something happens to you, it is a kindness to whoever has to keep the doors open.

## Make it a yearly habit

Once the keys are yours, the upkeep is small. Pick a slow week each year (early January works well for a lot of businesses after the holiday rush) and spend twenty minutes confirming each login still works, removing anyone who no longer needs access, and checking that the renewal card has not expired.

If you go through this list and find a key you cannot get back, or a setup tangled enough that you are not sure who owns what, that is a very common situation and usually a quick fix. Send me a note through the contact form. Whether you are in Moncks Corner or across the bridge, I will help you sort out where everything lives and get it into your name.`,
  },
  {
    slug: "fake-domain-renewal-notices",
    title:
      "That domain renewal notice in the mail is probably a scam: how to check in two minutes",
    summary:
      "Official-looking letters and emails warning that your domain is about to expire are usually an attempt to move your domain or take your card number. The red flags, the two-minute check that settles it, what to do if you already paid, and the settings that make you a hard target.",
    date: "2026-11-25",
    readMinutes: 8,
    tags: ["DNS", "Security", "Small Business", "Tutorial"],
    tldr: {
      text: "Got a letter or email saying your domain is about to expire? Do not use anything in it. Log in to your registrar by typing its address yourself and check the expiry date. If the domain is due, renew it there. If the notice came from anyone else, it is a solicitation or a scam: pay nothing, and report it.",
      actions: [
        {
          href: "https://lookup.icann.org",
          label: "Look up who your registrar is",
          primary: true,
        },
        { href: "https://reportfraud.ftc.gov", label: "Report it to the FTC" },
      ],
    },
    content: `Sooner or later, every small business with a website gets the letter. It arrives in a plain envelope, it has your business name and your domain printed on it, and it says something urgent like "Domain Name Expiration Notice." There is a price, a deadline, and a tear-off slip to mail back with a check. It looks official. It is almost always a scam.

The same trick now arrives by email too, sometimes dressed up with the logo of the organization that oversees domain names. This post covers how to tell the fake notices from the real ones, the two-minute check that settles it every time, and the few settings that make you nearly immune.

## What the fake notice is actually selling

Most of these letters are not trying to renew your domain. They are trying to **move** it.

Your domain lives at a company called a registrar (Namecheap, GoDaddy, Cloudflare, Squarespace, and so on). The fake notice is written so that paying it quietly authorizes a different company to take over the registration, usually at a much higher yearly price. The industry calls this "domain slamming." The fine print often admits, in small type, that the letter is a solicitation and not a bill. The big type is designed so you never read the small type.

The email version is cruder. It links to a polished checkout page that exists only to collect your card number and personal details. Pay it and your domain renews nowhere; you have simply handed your card to a stranger.

Either way, the cost is not just the money. A domain moved to an unfamiliar company is a domain you may struggle to control, and your domain runs both your website and your email. If you are fuzzy on how those pieces connect, [our plain-English explainer on domains and DNS](/journal/what-is-a-naked-domain) is a good ten-minute read.

## The red flags, in order of how often they show up

- **It came on paper.** Real registrars renew domains through your account and send reminders by email. A mailed "expiration notice" from a company you do not recognize is one of the most reliable signs of a fake.
- **The company name is not your registrar.** Many of these outfits use names that sound like a government office or an official registry. Your registrar is the company you actually pay. If the name on the letter is not that company, it is not your renewal.
- **The price is strangely high.** A normal .com renews for a modest yearly fee at a mainstream registrar. Slamming letters often charge a multiple of what you usually pay, sometimes bundled with a "search engine listing" you never asked for.
- **The deadline is wrong or vague.** The notice may warn of expiration when your domain actually has months, or years, left. The urgency is the point; it is meant to make you pay before you check.
- **It claims to come from the organization that runs domain names.** ICANN, the nonprofit that coordinates the domain name system, has publicly warned about fake renewal emails that copy its logo. ICANN says it does not process domain registrations or collect fees from domain owners; [its warning](https://www.icann.org/en/blogs/details/be-careful-what-you-click-alert-of-new-fraudulent-domain-renewal-emails-29-9-2014-en) explains that all fees are handled between you and your registrar. Any email "from ICANN" asking you to pay a renewal is fake by definition.
- **The email link goes somewhere odd.** Hover over (or long-press, on a phone) the "Renew now" button before you tap it. If the address it points to is not your registrar's real website, close the email.

![A flowchart for checking a domain renewal notice: the notice arrives, do not use any link, phone number, or slip in it, log in to your registrar yourself, compare the registrar name and expiry date, then either renew inside your own account or shred and report the notice](/journal/fake-domain-renewal-notices-check-flow.svg "The two-minute check: ignore everything in the notice and go to the source yourself")

## The two-minute check that settles it

You do not need to become an expert in spotting fakes. You only need one habit: **never act on the notice itself.** Do not call the number on it, do not scan its QR code, do not click its link. Go to the source instead.

1. **Open a browser and type your registrar's address yourself**, or use a bookmark you saved. Log in to your account.

2. **Find your domain in the account and look at the expiration date** and the renewal price. That is the truth. If the domain is not due, the notice was fake. If it is due, renew it right there, inside your own account.

3. **If you cannot remember who your registrar is**, look up your domain with ICANN's free [registration data lookup tool](https://lookup.icann.org). It shows the registrar's name and the expiration date. (You may see your own name hidden behind a privacy service. That is normal and a good thing.)

That is it. A roofer in Mount Pleasant and a dental office in Goose Creek can both do this in less time than it takes to read the fake letter's fine print.

## What to do if you already paid

It happens to careful people too, because the letters are designed to catch you on a busy day. If you mailed a check or entered a card:

- **Call your bank or card company right away** and tell them the charge came from a deceptive solicitation. Ask what your options are for stopping or disputing it. The sooner you call, the more options you are likely to have.
- **Log in to your real registrar** and check that your domain is still there. Then turn on transfer lock (more on that below) so nobody can move it without your say-so.
- **If the domain has already been moved,** contact your original registrar's support team and explain what happened. Domain transfers have a formal process, and registrars deal with disputed transfers regularly.
- **If you entered a card number on a fake website,** treat that card as compromised. Change the password on any account that used the same password, starting with your email and your registrar.
- **Report it.** The Federal Trade Commission takes scam reports at [ReportFraud.ftc.gov](https://reportfraud.ftc.gov), including impersonation of trusted businesses, and you can file even if you did not lose money. Suspicious emails pretending to be from ICANN can be reported to ICANN as well.

None of this is legal or financial advice, and your bank is the right first call for anything involving money.

## Make yourself a hard target

The best defense is a domain setup so tidy that a fake letter has nothing to grab onto. These take about fifteen minutes, once:

- **Know exactly where your domain lives.** Write down the registrar's name and keep the login in your password manager. If a former web designer or employee registered it under their own account, get it moved into an account you own. The domain is the one asset that must always be yours, a point we make in [the builder versus custom website post](/journal/website-builder-vs-custom-site) too.
- **Turn on auto-renew** with a card that will not expire soon. Then a renewal letter is easy to judge, because you already know the answer: your domain renews itself.
- **Turn on transfer lock** (often called "registrar lock" or "domain lock"). Many registrars turn it on by default, but check. It blocks anyone from moving your domain to another company until you unlock it yourself.
- **Turn on two-factor login** for your registrar account, so a stolen password alone is not enough.
- **Use an email address you check** as the contact on the account. Real renewal reminders go there, and a business that misses its genuine reminders is a business that eventually loses its domain for real.
- **Tell whoever opens the mail.** If a bookkeeper or office manager pays your bills, show them this post. These letters are built to look like an invoice, so they often land on the desk of whoever pays the bills, not the owner.

If you set up your site with [the twenty dollar website setup](/journal/twenty-dollar-website-setup), you already registered the domain in your own account with auto-renew on. You are most of the way there; add transfer lock and two-factor and you are done.

## The same trick in other costumes

Once you know the pattern, you will start seeing it everywhere. Unsolicited "search engine registration" invoices. Calls claiming your Google listing is about to be suspended unless you pay. Emails warning that someone in another country wants to register your business name and you must buy the matching domains first. A shop owner in Beaufort can get all three in the same month.

The pattern is always the same: urgency, an official-sounding name, and a payment that has to happen through their link, their number, or their envelope. The answer is always the same too. Ignore the message, go to the real source yourself, and check. [Our local SEO guide](/journal/local-seo-basics-small-business) covers why those "guaranteed ranking" calls deserve the delete key as well.

## The short version

Your domain renews inside your registrar account, not through a letter. Know who your registrar is, turn on auto-renew, transfer lock, and two-factor login, and shred anything that asks you to pay somewhere else.

If you are not sure who controls your domain, or you suspect a former vendor still holds the keys, that is a quick and very common fix. Send me a note through the contact form and I will help you sort out where it lives and get it into your own hands.`,
  },
  {
    slug: "new-outlook-drag-and-drop",
    title: "Why dragging attachments out of New Outlook does nothing",
    summary:
      "New Outlook advertises the file, then refuses to hand it over. We wrote a probe to find out why, and the answer is a documented Windows handshake that almost nothing implements.",
    date: "2026-09-16",
    readMinutes: 9,
    tags: ["Build Log", "Windows", "Drag and Drop"],
    tldr: {
      text: "Dragging attachments out of New Outlook, Teams, Gmail, SharePoint or OneDrive does nothing? That is the bug this post explains, and DragIn1 is our free fix: a tiny Windows app plus a Chrome extension. No account, no network calls, no telemetry, MIT licensed. The full diagnosis is below, if you are curious.",
      actions: [
        { href: "/dragin1", label: "Get DragIn1 free", primary: true },
        {
          href: "https://chromewebstore.google.com/detail/dragin1/dfjodholanpnddcmbcledbbmbkdcibal",
          label: "Add the Chrome extension",
        },
      ],
    },
    content: `Drag an attachment out of New Outlook onto a folder and nothing happens. No error, no file, nothing to search for. Here is what is actually going on, how we proved it, and the roughly thirty lines that fix it.

## The annoyance

You drag a PDF out of New Outlook onto your desktop. The cursor shows the "no drop" symbol, or the drop is accepted and no file ever arrives. No error dialog. No entry in any log. Nothing you can paste into a search box.

That last part is what makes it maddening. A normal bug hands you a message to search for. This one hands you silence, so everybody assumes it is their machine, their profile, or their IT department.

It is none of those. It fails the same way from Microsoft Teams, Gmail in a browser tab, SharePoint and OneDrive. And Classic Outlook works fine.

That pattern is the whole clue, and it is worth sitting with for a second before reaching for a fix.

## What the working case has in common

Classic Outlook is a native Windows application. When you drag an attachment out of it, it puts a real file on the drag, in the format Windows has used since the nineties: \`CF_HDROP\`, a list of paths on disk. The receiving application reads the paths. Done.

New Outlook is Chromium in a window. So are Teams, Gmail, SharePoint and OneDrive. Every source that fails is Chromium. Every source that works is native.

Chromium cannot put a file on the drag, because at the moment you press the mouse button there is no file. The attachment is still on a server. Writing it to disk takes time, and a drag and drop operation is not allowed to block while that happens.

So Chromium uses **delayed rendering**. It advertises the formats it could produce, then waits to be asked properly before producing anything. "Properly" turns out to be extremely specific.

## The investigation

Rather than guess, we wrote a probe: a small program that registers a real Windows drop target with \`RegisterDragDrop\`, logs every clipboard format a drag carries, and then tries to pull the file two different ways against that same drag.

Then we dragged one attachment out of New Outlook onto it. Here is what the drag advertised:

\`\`\`
--- RAW FORMATETC ENUMERATION ---
    1. id=49327  tymed=TYMED_ISTREAM   DragContext
    2. id=49917  tymed=TYMED_HGLOBAL   DragImageBits
    3. id=50088  tymed=TYMED_HGLOBAL   chromium/x-renderer-taint
    4. id=15     tymed=TYMED_HGLOBAL   CF_HDROP
    5. id=49856  tymed=TYMED_HGLOBAL   Chromium Web Custom MIME Data Format

IDataObjectAsyncCapability: PRESENT  GetAsyncMode hr=0x00000000 asyncMode=True
\`\`\`

Two lines in that output matter.

\`CF_HDROP\` is right there on the list, format id 15. The source is openly saying it can produce an ordinary Windows file. And \`IDataObjectAsyncCapability\` is present, reporting \`asyncMode=True\`. The source is openly saying it works asynchronously.

So we asked the ordinary way, which is how essentially every Windows application asks:

\`\`\`
  [A] CF_HDROP GetData threw: DV_E_FORMATETC (0x80040064)
  [A] FileGroupDescriptorW threw: DV_E_FORMATETC (0x80040064)
\`\`\`

\`DV_E_FORMATETC\` means "that format is not available." Except it plainly is available. It was on the list three lines earlier.

This is exactly what every failing application sees. The file is advertised, then refused.

## The handshake nobody implements

The refusal is not a bug, and it is not Chromium being difficult. It is documented behaviour. [\`IDataObjectAsyncCapability\`](https://learn.microsoft.com/en-us/windows/win32/api/shobjidl_core/nn-shobjidl_core-idataobjectasynccapability) is a Windows interface for precisely this situation: a source that can produce data but needs time to do it.

The sequence a drop target is supposed to follow:

\`\`\`
target: GetAsyncMode()        -> source says "yes, I work asynchronously"
target: StartOperation()      -> "I am going to fetch on a background thread"
target: GetData(CF_HDROP)     -> now the source produces the file
target: EndOperation()        -> "done"
\`\`\`

A drop target that skips this and simply calls \`GetData(CF_HDROP)\` on the UI thread gets \`DV_E_FORMATETC\` and nothing else.

**Almost nothing implements that sequence.** Not File Explorer, for these sources. Not the upload box on most websites. Not the average desktop application.

This is why the failure looks so total. It is not in Outlook and it is not in the destination. Two pieces of software are using different halves of the same documented protocol, and neither one raises an error when they fail to line up.

## The finding

So we completed the handshake: call \`GetAsyncMode\`, call \`StartOperation\`, marshal the data object to a background MTA thread, extract there, then call \`EndOperation\`.

\`\`\`
  StartOperation hr=0x00000000
  [B/try1] CF_HDROP SUCCESS, 1 path(s):
        C:\\Users\\...\\AppData\\Local\\Temp\\chrome_drag19360_810947597\\DOC081826.pdf
        (413387 bytes on disk)
\`\`\`

A real 413 KB PDF. First attempt, no retries, no polling loop that eventually got lucky.

Then look at the path. \`chrome_drag19360_\` is **Chromium's own** temp directory, and 19360 is the process ID of the WebView2 host running Outlook. Chromium wrote that file itself, the instant it was asked correctly.

Nothing was fetched from Microsoft. No API was called. No credentials were involved. The bytes were always there and always local. The file just needed the right question.

That is the part worth writing down. This is not a scrape or a workaround bolted onto someone else's product. The file was sitting on disk the whole time, behind a handshake that is published, stable, and almost universally ignored.

## The fix

The insight above is maybe thirty lines of code. In full, the capture path does this:

1. Register a real \`IDropTarget\` with \`RegisterDragDrop\`, rather than relying on a UI framework's simplified drop handling.
2. On drop, query the data object for \`IDataObjectAsyncCapability\`.
3. If async mode is on, call \`StartOperation\`, marshal the data object to a background MTA thread with \`CoMarshalInterThreadInterfaceInStream\`, and poll there while Chromium writes the file.
4. Copy the result out of Chromium's temp directory immediately, because that directory is deleted the moment the drag operation ends.
5. Call \`EndOperation\`.
6. Serve the saved file back out as a plain \`CF_HDROP\` drag.

Step six is the one that makes it useful rather than merely interesting. Once the file is on disk and an ordinary Windows application is offering it, every destination in Windows accepts it, because there is nothing unusual left to accept. File Explorer, browser upload boxes, CRMs, ERPs, chat apps. Nothing on the receiving end has to cooperate, or even know the tool exists.

There are fallbacks for other source types too: plain synchronous \`CF_HDROP\` for ordinary Explorer drags, and \`FileGroupDescriptorW\` with \`FileContents\` over \`TYMED_ISTREAM\` for classic virtual-file sources such as attachments in Classic Outlook.

The rest of the work was not the clever part. It was making it pleasant: a small always on top shelf window to drop things onto, a Ctrl+C shortcut for upload dialogs that take a paste, an installer that needs no admin rights, and an icon.

## Why it is two gestures, not one

Worth stating plainly rather than hiding in a FAQ: using [DragIn1](/dragin1) is two gestures. Drop the attachment on the shelf, then drag it out where you actually wanted it.

One gesture is possible. It means fixing the problem at the source: getting inside the Chromium process, intercepting \`DoDragDrop\`, and performing the handshake on the application's behalf before the drag ever reaches a destination.

That approach works. It also means injecting unsigned code into Outlook, Teams and Chrome. That trips antivirus, requires a conversation with IT on a managed machine, and breaks whenever any of those applications update, which for Outlook is roughly constantly.

DragIn1 never enters another process. The cost is one extra gesture. The benefit is that it cannot break your email client, and it will still work after the next Outlook update. For something people install once and then forget about, that trade felt like the right one.

## Why it is free

The hard part here was understanding the problem, not writing the code. Once you know the handshake exists and know that Chromium is waiting to be asked, the implementation is short, unexciting, and sitting in front of you.

Charging a subscription for thirty lines of protocol compliance, aimed at people who are already frustrated and just want their attachment, did not sit right. So DragIn1 is MIT licensed and the source is on GitHub. It makes no network connections of any kind: no accounts, no licence checks, no update pings, no telemetry. You can read the whole thing, or build it yourself in about two seconds with a compiler that already ships inside Windows.

## One thing to expect when you install it

Windows will stop you with a blue **"Windows protected your PC"** dialog the first time you run the installer. Click **More info**, then **Run anyway**.

That dialog is SmartScreen, and it is worth being precise about what it means, because it is not what most people assume. It is not reporting that something was found in the file. It is reporting that the file has no reputation yet, which is the normal state for any free tool that has not bought a code signing certificate. It will also come back on every new release, because SmartScreen ties reputation to a specific file hash and every release is a new file.

If you would rather not take that on faith, you do not have to: every release publishes a SHA256 you can check, the source is two C# files you can read, and you can build it yourself instead of running our binary.

The full explanation of what SmartScreen actually checks, what a certificate would and would not buy, and how to verify a download is its own post: [“Windows protected your PC” is not what most people think](/journal/windows-protected-your-pc). The reasoning applies to every small free Windows tool you will ever download, not just this one.

### If you are implementing this yourself

Three things that are easy to get wrong:

- **Do the extraction off the UI thread.** The entire point of async mode is that the source may need time. Marshal the data object across apartments with \`CoMarshalInterThreadInterfaceInStream\` and \`CoGetInterfaceAndReleaseStream\`. Do not call from the drop thread and hope.
- **Copy the file immediately.** The path you get back points inside Chromium's temp directory, which is deleted when the drag ends. A path you stored and read later will be gone.
- **Call \`EndOperation\`, even on failure.** Skipping it leaves the source believing an operation is still in flight.

The full technical write-up, including the complete probe output and the reference links, is in [docs/how-it-works.md](https://github.com/wildtechdev/DragIn1/blob/main/docs/how-it-works.md) in the repo. The implementation is in \`DragIn1.cs\`, in the \`Grab\` and \`ShelfTarget\` classes. It is plain C# against the Win32 interfaces, with no dependencies.

If you just want the tool, it is on the [DragIn1 product page](/dragin1), and the longer story of building it is in the [case study](/work/dragin1). There is also a [DragIn1 Chrome extension](https://chromewebstore.google.com/detail/dragin1/dfjodholanpnddcmbcledbbmbkdcibal) that covers the same problem from inside the browser. If Windows blocks the installer, [here is what that warning actually means](/journal/windows-protected-your-pc), and the [support page](/dragin1/support) has the rest of the install and troubleshooting steps.`,
  },
  {
    slug: "windows-protected-your-pc",
    title: "\u201CWindows protected your PC\u201D is not what most people think",
    summary:
      "SmartScreen warns on unsigned software because nothing vouched for it, not because something was detected. What the warning actually checks, why it returns on every release, and what we do instead of buying our way out of it.",
    date: "2026-09-15",
    readMinutes: 6,
    tags: ["Windows", "Open Source", "Security"],
    content: `Ship a small free Windows tool and you will meet a blue dialog that says "Windows protected your PC." Most people read that as "this file is dangerous." It does not mean that, and the difference is worth understanding whether you are installing software or publishing it.

## What the warning actually says

SmartScreen is a reputation service, not a scanner. When you run a downloaded executable, Windows asks a simple question: has this exact file been seen enough times, from a publisher we recognise, to be considered established?

If the answer is no, you get the blue screen. That is the entire mechanism. It is not reporting that something was found in the file. It is reporting that nothing has vouched for it yet.

Windows Defender, which is a scanner, runs separately and would tell you something quite different if it objected. SmartScreen going quiet is a statement about popularity and paperwork. Defender going quiet is a statement about content.

There are two ways to make the warning go away. Be downloaded by a very large number of people, or buy a code signing certificate so the reputation attaches to your publisher identity instead of the individual file.

## Why it comes back on every single release

This one surprises people, including developers. SmartScreen ties unsigned reputation to a **specific file hash**.

Change one byte and it is a new file with no history. So a project that ships a bugfix a week never accumulates anything. Version 1.0.1 starts from zero reputation even if 1.0.0 was downloaded ten thousand times without incident. The warning is not sticky in your favour, only against you.

The practical result is that active maintenance is penalised. A tool that is updated regularly looks permanently suspicious, while an abandoned binary that happened to go viral looks trustworthy.

## What the certificate actually costs

A few hundred dollars a year, renewed forever, and since the industry moved to hardware-backed keys it also means a physical token or an HSM-backed cloud signing service, which adds cost and setup on top of the certificate itself.

For commercial software that is a rounding error. For a free tool that solves one annoying problem, it is a recurring bill with no revenue behind it. That is the whole reason so much small, genuinely useful Windows software throws this warning.

It is worth being precise about what you would be buying. A signature attests to provenance: this binary came from this publisher and was not altered in transit. It is not a security audit and it is not a warranty. Signed malware exists. Unsigned software that is completely fine is the overwhelming majority case. The signature answers "who made this," not "is this safe."

## What we do instead

We could not justify the certificate for a free tool, so the goal became making the trust question answerable without one. Four things, all of which you can check yourself.

### 1. The source is public and small

[DragIn1](/dragin1) is MIT licensed and it is two C# files. Not a framework, not a dependency tree, not a minified bundle. You can read the entire data flow in an afternoon, and the part that matters, that it opens no sockets, is verifiable by searching the source for the networking namespaces and finding nothing.

### 2. Releases are built in public, not on a laptop

Every released binary is produced by [a GitHub Actions workflow](https://github.com/wildtechdev/DragIn1/blob/main/.github/workflows/release.yml) from the public source, on a GitHub-hosted runner, triggered by a version tag. The run is publicly visible. It compiles with the C# compiler already included in Windows, with no third-party dependencies, no package restore, and no network access during compilation.

No binary is ever built on a developer workstation and uploaded by hand. That removes the most common way a clean repository still produces a dirty download.

### 3. Every release publishes a SHA256

Computed by that same workflow, so you can confirm the file you downloaded is the file the public build produced:

\`\`\`
Get-FileHash DragIn1-Setup.exe -Algorithm SHA256
\`\`\`

Compare it with \`SHA256.txt\` on the release. If it does not match, do not run it, and please open an issue so we can look into it.

### 4. You can build it yourself in about two seconds

No Visual Studio, no .NET SDK, no internet connection. The C# compiler has shipped inside Windows since .NET Framework 4, which is already on every Windows 10 and 11 machine.

\`\`\`
git clone https://github.com/wildtechdev/DragIn1.git
cd DragIn1
Build-Installer.cmd
\`\`\`

That produces \`DragIn1.exe\` and \`DragIn1-Setup.exe\`. If you would rather trust your own machine than our release page, that option is a clone away, and it is the strongest answer to the trust question that exists.

## The disclosure that should come with it

A signature is worth less without knowing what the software actually does, so that is written down too. DragIn1 makes no network connections of any kind: no accounts, no licence checks, no update pings, no analytics. Files you drop on it are copied to \`%LOCALAPPDATA%\\DragIn1\\\` on your own machine and cleaned up after seven days.

Everything the installer changes is per-user and needs no admin rights:

- Files in the install folder you choose.
- An uninstall entry under \`HKCU\`, removed when you uninstall.
- Start Menu, desktop, and start-with-Windows entries, each a checkbox during setup and each reversible afterwards.

No services, no drivers, no shell extensions, no scheduled tasks, no browser components, and no code loaded into any other process. The full breakdown is in the [code signing policy](https://github.com/wildtechdev/DragIn1/blob/main/CODE_SIGNING_POLICY.md).

## So what should you actually do?

When you hit the warning on DragIn1, click **More info**, then **Run anyway**. That is the intended path for software that has not bought reputation. There is a walkthrough on the [support page](/dragin1/support) if you want it alongside the other install steps.

But the more useful habit is the general one: treat the dialog as a prompt to ask where the file came from, not as a verdict. Did you get it from the project's own release page? Can you read the source? Does the hash match? Those questions are answerable, and they tell you far more than the presence or absence of a blue screen.

If DragIn1 releases are ever signed through the [SignPath Foundation](https://signpath.org), which provides free certificates to open source projects, that will be noted on the releases page and in the policy. Until then the warning is the honest cost of shipping something free, and we would rather explain it than have you wonder.

If you arrived here from the warning itself and want to know what the tool underneath it actually does, that is the other half of the story: [why dragging attachments out of New Outlook does nothing](/journal/new-outlook-drag-and-drop), including the probe output that found the cause.`,
  },
  {
    slug: "rebuilding-my-home-church-website",
    title:
      "Rebuilding my home church's website: from $47 a month to almost free",
    summary:
      "Harbor View Presbyterian had been paying $47 a month for years for a WordPress site nobody in the office could edit. The replacement: a fully custom build, a private admin portal designed around how a church office actually works, all new photography, a three day launch with zero email downtime, and an annual recurring bill that dropped to the price of a hamburger meal.",
    date: "2026-07-21",
    readMinutes: 8,
    tags: ["Build Log", "Charleston", "Small Business", "Web"],
    content: `Harbor View Presbyterian Church is my home church. It sits on Harbor View Road on James Island, a few minutes from downtown Charleston, with a lighthouse worked into the stained glass above the sanctuary. This summer I rebuilt its website from the ground up, and this post is the whole story: what the old site cost, what had quietly gone wrong over the years, what I built to replace it, and what happened in the first month after launch.

I am writing it down for two reasons. People ask me what a custom website actually buys you compared to a template, and one real example beats any amount of abstract talk. And the ending is my favorite launch story we have.

## The $47 a month website

The old site was a WordPress build from a company that specializes in church websites. The church had been paying $47 a month for it for years, a figure that matches the entry tier still listed publicly on that company's pricing page today. That is $564 a year, every year.

To be fair, that price is ordinary in the church website world, and the company's published rate for its best offering (a custom design of up to 60 pages) is $6,697 up front plus $77 a month. The problem was never the size of the invoice. The problem was what the church could actually do with what it was paying for.

Nobody in the office could update the site. That is no knock on the office staff; a WordPress dashboard is a genuinely confusing place full of plugins, themes, and menus that have nothing to do with the sentence you are trying to change. So the site drifted. The staff page showed people who had moved on years earlier. Old events lingered. When updating a website requires a support ticket or a working knowledge of WordPress, the updates simply stop happening. Any small business owner with a stale site knows exactly [how that drift goes](/journal/website-builder-vs-custom-site).

![The old Harbor View Presbyterian website homepage](/journal/harbor-view-old-site.png "The old homepage: WordPress, $47 a month, and nobody in the office could safely change a word of it")

## The part nobody could see

While preparing the rebuild I went through everything the old site made public, and found a problem worse than stale staff photos. Years of newsletter archives were sitting on the open internet, and the older issues contained member information that should never have been public. This was not hypothetical: scammers had found it, and members of the congregation had been targeted.

Nobody did this on purpose. Archives grow one upload at a time, and nobody ever goes back to read a five year old newsletter, so nobody notices what it still contains. The new site treats the archive as something to manage, not a bottomless filing cabinet: only the most recent year of newsletters stays online, older issues delete themselves automatically every day, and member contact information never touches the public internet at all.

If your organization posts newsletters or bulletins on its website, go read your oldest one today. That is the most useful sentence in this post.

## What I built instead

The replacement is a fully custom site: no WordPress, no page builder, no plugins to keep updated. Every page is generated ahead of time as a static file and served from a global network, which is a big reason [it loads the way a site should](/journal/small-business-website-speed).

The half I am proudest of is the half visitors never see. The office signs into a private admin portal that was designed around how a church office actually works, not around a database. Staff can search for any sentence that appears anywhere on the site and change it, with a live preview that scrolls to and highlights the exact section being edited. There is a photo library, an events editor, and a staff editor. When the office uploads the weekly newsletter, the site publishes it and emails it to the congregation's subscriber list automatically, with a working unsubscribe link and the one year retention rule enforced without anyone thinking about it.

![The new Harbor View Presbyterian homepage](/journal/harbor-view-new-site.jpg "The new homepage. The photograph is the church's own sanctuary on a real Sunday, not stock art.")

## New photos, not just new code

The church's photo library was years old, and the newer additions were cellphone shots. No design can rescue dated photos, because a website is only ever as good as its imagery. So for a couple of weeks I brought my own cameras (a Canon R5 Mark II and R6 Mark III with fast professional glass) to Sunday services, ministries, and staff portraits, and rebuilt the church's entire image library alongside the site. Having design, build, and photography move together is a luxury most projects never get, and you can see it on every page.

![The sanctuary at Harbor View Presbyterian after Sunday worship, communion cross in the foreground](/journal/harbor-view-sanctuary.jpg "From the new image library: the sanctuary after Sunday worship, with the lighthouse window over the doors")

## Three days from the first meeting to launch

Because this is my home church, I did something a studio can rarely do for a client: I built the entire site quietly first, on my own time, before asking anyone for a meeting. On June 23 I sat down with the church staff and showed them the finished site next to their old one. On June 26 it was live at [harborviewpc.org](https://harborviewpc.org), on the same domain the church has always had. Three days from first look to launch, and most of that was DNS propagation.

The cutover preserved the church's email completely. Mail records were rebuilt in a new DNS account before the switch, so nobody's inbox blinked, which is the part of a migration that actually scares people, and the part where [respecting the boring records](/journal/google-sites-naked-domain-redirect) pays off.

## The church owns everything now

This matters more than any feature. The domain registration, the DNS account, the hosting account, and the site itself all belong to the church, in the church's own accounts. I wrote in [the twenty dollar website guide](/journal/twenty-dollar-website-setup) that the domain is the one asset that must always be yours, and that rule does not bend for a volunteer project. If I moved away tomorrow, the church could hand the keys to any developer in town and lose nothing.

## Found on Google for the first time

In all its years online, the old site had never been registered with Google Search Console. Google had never been handed a sitemap or asked to take the church seriously. So I registered the property, submitted the sitemap, and did the unglamorous [local SEO work](/journal/local-seo-basics-small-business): accurate structured data, real page titles, a homepage that says plainly who and where the church is. Within weeks the site was appearing for searches like "churches on James Island SC" where it had been effectively invisible.

Here is the ending I promised. Two weeks after launch, the Sunday morning greeters welcomed a first time visitor who told them they had found the church's website on Google, and that it looked like a friendly place. That sentence is the entire point of a church website. Not analytics dashboards. A person at the door.

## What it costs now

- Before: $564 a year, every year, for a site that was going stale anyway.
- The published upgrade path at the old provider: $6,697 up front plus $77 a month for the top tier.
- Now: roughly $20 a year for the domain renewal. At a church's scale of traffic, modern hosting costs nothing.

I donated the design, build, and photography because this is my church, and labor is what you normally hire a studio for. But the recurring side is the honest headline: there is no technical reason a neighborhood church needs to pay $50 a month forever for a website it cannot edit. In the sense that matters, the annual bill, this is a [true twenty dollar website](/journal/twenty-dollar-website-setup).

## Questions worth asking about your own site

- Who owns your domain, and could you log into the registrar account today if you had to?
- Can the least technical person in your office change a sentence on the homepage without filing a support ticket?
- What is in your oldest publicly posted newsletter or bulletin? Go read it.
- What did you pay for your website last year, and what actually changed on it?
- When did someone last Google your organization and honestly look at the result?

None of those questions need a developer to answer, and every one of them matters more than how the website looks. The site is live at [harborviewpc.org](https://harborviewpc.org), and the sanctuary with the lighthouse window is open every Sunday. Come say hello.

![The lighthouse stained glass window at Harbor View Presbyterian, lit from inside at night](/journal/harbor-view-stained-glass.jpg "The lighthouse window after dark")`,
  },
  {
    slug: "twenty-dollar-website-setup",
    title:
      "The twenty dollar website: a complete beginner setup with real domain, email, and SEO",
    summary:
      "Google Sites, a Namecheap domain, a free redirect for the naked domain, Namecheap's cheap Private Email, a sitemap, and Google Search Console. The complete shoestring stack for a functional business website, working email at your own domain, and basic SEO for about twenty dollars a year.",
    date: "2026-07-09",
    readMinutes: 8,
    tags: ["Google Sites", "Small Business", "Web", "Tutorial"],
    content: `If you search "cheapest way to make a business website," you get two kinds of answers: ads for site builders that start free and quietly climb to thirty dollars a month, and advice from developers that assumes you want to learn web development. This post is the third answer. It is the setup we recommend to friends who need a real website on a real budget, and it lands at about twenty dollars a year, total.

Here is what that twenty dollars buys when you wire it up right: a website you can edit yourself, your own domain that works with and without the www, email at that domain that sends and receives, and a site that Google can find and index. That is a functional small business web presence. Plenty of businesses run on exactly this for years.

## The stack at a glance

- **Google Sites** for the website itself. Free, including hosting.
- **A domain from a registrar** (we like Namecheap). Roughly ten to fifteen dollars a year for a normal .com, and that includes free WHOIS privacy.
- **Cloudflare free or redirect.pizza free** to make the naked domain work. Zero dollars.
- **Namecheap Private Email** for real mailboxes at your domain. A few dollars a year on the starter plan, and it is frequently on promotion. (Free forwarding is the zero-dollar alternative, with a trade-off covered below.)
- **Google Search Console** and your sitemap for basic SEO. Zero dollars.

Everything except the domain and the email is free. Now the order of operations, because doing these in the right sequence saves you an afternoon of confusion.

## Step 1: Buy the domain at a registrar, in your own account

Buy your domain directly from a registrar, not through a website builder or an agency. This is the single most important decision in the whole setup, because the domain is the one asset that must always be yours. Sites can be rebuilt. A domain someone else controls is a hostage situation.

We use and recommend Namecheap: fair renewal prices, free WHOIS privacy so your home address is not published to the world, and (relevant in a moment) cheap email that lives in the same dashboard. Register the domain in an account you own, with your own email as the recovery address, and turn on auto-renew so it never lapses by accident.

Two money-saving quirks worth knowing before you check out:

1. Search Google for **Namecheap discount code** before you buy. There is almost always an active promo code floating around, and it routinely knocks twenty percent or so off a new domain registration. Thirty seconds of searching is the best hourly rate in this whole guide.

2. This is the part that catches people: the promotional prices Namecheap advertises on its own homepage and during the domain search are **not applied automatically**. Even when the discount is displayed right next to the domain you are buying, you still have to copy the promo code and paste it into the promo code box at checkout. Skip that paste and you quietly pay full price for a discount you were just shown.

One more tip while you are in there: some registrars pre-load new domains with a parking page record on the apex. Remember it exists. It becomes relevant in step 3.

## Step 2: Build the site on Google Sites

Google Sites is the most underrated free website builder on the internet. It is not fancy, and that is the point: free hosting on Google's infrastructure, templates that look clean, drag-and-drop editing your least technical employee can handle, and no plugins to update or hosting bill to pay, ever.

Build your pages first, before touching the domain. For a small business, the pages that matter are: what you do, who you do it for, where you are, proof (photos, reviews), and how to contact you. [Our post on what local SEO actually requires](/journal/local-seo-basics-small-business) covers what to write on those pages so Google understands them.

## Step 3: Connect the domain, then fix the naked domain

In Google Sites, add your custom domain under the publish settings. Google walks you through adding a CNAME record for \`www\` at your registrar. Follow it, and \`www.yourdomain.com\` will load your site.

Then you will discover the famous catch: \`yourdomain.com\` without the www does not work, because Google Sites only supports the CNAME method and CNAME records cannot live on a naked domain. This is the single most common stumbling block in this entire setup, and it is fixable for free in fifteen minutes with either Cloudflare or redirect.pizza. We wrote a [full step-by-step guide to this exact fix](/journal/google-sites-naked-domain-redirect) so we will not repeat it here.

The one warning worth repeating: your apex can only have one record answering for web traffic. If you hit an error adding the redirect record, that parking record from step 1 (or an old A record from previous hosting) is sitting on \`@\` and needs to be deleted first. Leave MX and TXT records alone; they run your email.

## Step 4: Email at your domain

An email address at your own domain is the difference between looking like a business and looking like a hobby. \`you@yourdomain.com\` on a business card earns a level of trust that a gmail address never will.

You have two options on this budget:

1. **Free forwarding.** Namecheap includes free email forwarding with your domain, so mail sent to \`hello@yourdomain.com\` lands in your existing Gmail inbox. Costs nothing ([our comparison of the three free forwarding services](/journal/free-email-forwarding-custom-domain) covers setup). The trade-off: when you reply, it comes from your personal Gmail address, which spoils the effect.

2. **Namecheap Private Email.** For a few dollars a year on the starter plan, you get a real mailbox that both receives *and sends* as your domain, with webmail and phone setup. This is the option we recommend, and it is the line item that takes the annual total from about fifteen dollars to about twenty.

Whichever you pick, the setup is a couple of MX records in the same DNS panel you were just in. If your messages land in spam folders later, [our post on why business email goes to spam](/journal/why-business-email-goes-to-spam) covers the three DNS records (SPF, DKIM, DMARC) that fix it.

## Step 5: Introduce yourself to Google

A website Google has not indexed is a brochure in a locked drawer. Two free tools fix that.

**Google Search Console** is Google's own dashboard for site owners. Create an account, add your domain as a "domain property," and verify it with a TXT record at your registrar, one more copy-and-paste in the DNS panel you now know well. Search Console shows you what searches you appear for, which pages are indexed, and any problems Google finds.

**Your sitemap** is the machine-readable list of your pages. Google Sites publishes one automatically: check \`yourdomain.com/sitemap.xml\` in a browser and you should see it. Paste that address into Search Console under Sitemaps and submit. (If you are ever on a platform that does not generate one, free tools like xml-sitemaps.com will crawl your site and build the file, but you will need hosting that lets you upload it. Google Sites handles this for you.)

Then use the URL inspection tool in Search Console to request indexing on your homepage and your most important pages. Indexing takes days to weeks. That is normal. Search Console will email you when things change.

## The honest math, and the honest limits

Add it up: ten to fifteen dollars for the domain, a few dollars for Private Email, zero for everything else. Right around twenty dollars a year for a real website, a working naked domain, email that sends from your business name, and a site Google can find. Compare that to thirty dollars a *month* for the builder subscriptions this replaces.

Now the limits, because we do not sell fantasies. Google Sites has a speed ceiling, limited design control, and none of the deeper SEO and integration capability a serious online-revenue business eventually needs. [Our builder-or-custom post](/journal/website-builder-vs-custom-site) covers the signals that you have outgrown this setup. But those are next-year problems, and some businesses never hit them at all.

If you work through this and get stuck on the DNS parts, the guides linked throughout this post cover every step in detail. And if you reach the point where the twenty dollar setup is holding the business back, that conversation is what the contact form is for. We will tell you honestly whether it is time, because we would rather you spend twenty dollars well than two thousand badly.

**Update, July 2026:** if you want to see this philosophy running at the other end of the complexity scale, read [the story of rebuilding Harbor View Presbyterian's website](/journal/rebuilding-my-home-church-website). It is a fully custom build with a private admin portal and all new photography, and it still lives by the rule this guide is built on: the church owns its own domain and accounts, hosting costs nothing at its scale, and the only recurring bill is the domain renewal.`,
  },
  {
    slug: "small-business-website-speed",
    title:
      "Why your small business website feels slow (and the free fixes that actually matter)",
    summary:
      "Most slow small business websites are slow for the same three reasons, and none of them require a developer to fix. How to measure your real speed, what actually causes the problem, and the fixes worth twenty minutes of your time.",
    date: "2026-06-18",
    readMinutes: 6,
    tags: ["Web", "Performance", "Small Business", "Tutorial"],
    content: `A slow website costs a small business in ways that never show up on an invoice. Visitors leave before the page finishes loading, Google quietly ranks faster competitors above you, and the people who do wait around start the relationship mildly annoyed. The good news is that most slow small business sites are slow for the same few reasons, and the biggest fixes are free.

If you got here by searching "why is my website so slow" or "website takes forever to load," this is written for you. It is a practical guide for owners, not developers, in the words people actually type into Google rather than the jargon performance engineers use with each other. No jargon that does not earn its place, and nothing that requires touching code.

## First, measure it honestly

Do not judge your site from your own desk. Your browser has the site cached, your office wifi is fast, and your impression will be wildly optimistic compared to a first-time visitor on a phone.

Two better tests:

1. Open **pagespeed.web.dev** (Google's free PageSpeed Insights tool), enter your address, and look at the mobile score first. Mobile is where most of your visitors are and where slow sites hurt worst.

2. Borrow a phone that has never visited your site, turn off wifi so it is on cellular data, and load your homepage. Count the seconds until you could actually read and click things. That number is what your customers experience.

If the page is usable in under about three seconds on a phone, you are fine and can stop reading. If it takes five, eight, or fifteen seconds, keep going.

## The usual culprits, in order

After years of looking at small business sites, the same problems show up in the same order of frequency.

**Giant images are the cause most of the time.** Someone uploaded photos straight from a phone or camera, and now the homepage is loading six images that are each the size of the entire rest of the page combined. A modern phone photo is often 4000 pixels wide and several megabytes. On a website it gets displayed 800 pixels wide. All that extra data is downloaded, then thrown away.

**Too many plugins, widgets, and embeds.** Every chat bubble, review widget, booking embed, social feed, and analytics tool you add loads its own pile of code from its own servers before your page settles down. Sites accumulate these over the years like a junk drawer. Each one seemed small at the time.

**Bottom-tier hosting.** The $3 per month shared hosting plan was a fine choice when you set the site up. If your business has grown and your site matters now, the server taking two full seconds to even start responding is a tax on every single visitor.

**Autoplay video backgrounds.** They look impressive in the template preview. They are also usually the single heaviest thing on the page, and on a phone they compete with everything else for a narrow connection.

## The twenty-minute fixes

Start with images, because that is where the payoff is.

- Before uploading any photo, resize it to roughly the size it will display (1600 pixels wide is plenty for a full-width banner, 800 for a column image) and run it through a free compressor like Squoosh or TinyPNG. A 4 MB photo routinely becomes 150 KB with no visible difference.
- Go through the images already on your key pages and replace the heaviest offenders. You do not need to fix every page. Fix the homepage and the two or three pages people actually land on.
- Open your site editor and remove every widget and embed you added more than a year ago and forgot about. If you cannot remember why the third analytics script is there, it should not be.
- If you use a page builder, check for a built-in "lazy loading" setting for images and turn it on. It makes the browser skip images until the visitor scrolls near them.

Then re-run PageSpeed Insights and enjoy the before-and-after.

## When it is the platform, not you

If you have done the above and the site is still slow, the problem is usually the hosting or the platform itself. Upgrading from bargain shared hosting to a mid-tier plan is often the best $10 a month a small business can spend. For a simple brochure site, another option is sidestepping hosting bills entirely with [the twenty dollar setup](/journal/twenty-dollar-website-setup). And if the site is old enough that it is held together with years of accumulated plugins, a clean rebuild on a modern platform is frequently cheaper than another year of fighting it (whether that rebuild should be a builder or custom work is [its own honest conversation](/journal/website-builder-vs-custom-site)).

That last case is the kind of project we take on, and it is also the kind of honest assessment we are happy to give for free. If you are not sure whether your site needs twenty minutes of image compression or an actual rebuild, send it over through the contact form and we will tell you which one it is.`,
  },
  {
    slug: "local-seo-basics-small-business",
    title:
      "Local SEO for small businesses: what actually moves the needle",
    summary:
      "Showing up when someone nearby searches for what you do comes down to a short list: a properly filled out Google Business Profile, steady reviews, consistent business info, and a website that says what you do and where. The realistic checklist, minus the snake oil.",
    date: "2026-06-29",
    readMinutes: 7,
    tags: ["SEO", "Small Business", "Tutorial"],
    content: `When someone searches "electrician near me" or "bakery in Charleston," Google shows two different things: a map with three businesses pinned at the top, and the normal list of websites underneath. Local SEO is the work of showing up in both. It is one of the highest-return marketing efforts available to a small business, and most of it is free. It is also surrounded by more snake oil than almost any other corner of marketing.

Here is the short list of what actually matters, based on what consistently works rather than what gets sold in cold emails.

## Google Business Profile is half the battle

The map pack at the top of local results is driven almost entirely by your **Google Business Profile** (the listing that used to be called Google My Business). If you do only one thing from this post, do this:

1. Claim your profile at business.google.com if you have not already. Google mails a postcard or calls to verify you are real.

2. Fill out every field. Not most fields. Every field. Hours, phone, website, services, service area, photos, description. Google visibly rewards complete profiles, and half-empty ones signal a business that might not exist anymore.

3. Choose your categories carefully. The primary category is the strongest single signal you control. Be specific: "HVAC contractor" beats "Contractor," and "Wedding photographer" beats "Photographer."

4. Add real photos, and keep adding them occasionally. Profiles with recent photos get dramatically more clicks than profiles with a logo and a five-year-old storefront shot.

## Reviews are the other half

Reviews drive both your map ranking and, more importantly, whether the humans who see you actually pick you.

The businesses that win here do one simple thing: they ask. Every satisfied customer gets a short message with a direct link to the review form (your Business Profile dashboard gives you that link). No incentives, no scripts, just a genuine ask at the moment the work went well.

Then reply to every review. Thank the good ones in a sentence or two. Answer the bad ones calmly, factually, and briefly, because your reply is really written for the hundred future customers reading over that reviewer's shoulder.

## Keep your business info boringly consistent

Google cross-references your business name, address, and phone number everywhere it finds them: your website, your Business Profile, Yelp, Facebook, Apple Maps, the chamber of commerce directory. When those disagree (an old address on one, a tracking phone number on another, "LLC" on some and not others) it erodes Google's confidence in showing you.

Pick one exact way of writing your name, address, and phone. Fix the big listings to match. This is tedious for an afternoon and then done.

## What your website needs to say

Your site does not need SEO wizardry. It needs to clearly say what you do and where, in the places Google reads first:

- The page title of your homepage should include your service and your city ("Smith Electric | Electrician in Charleston, SC" rather than just "Home").
- If you offer distinct services, give the important ones their own page each, with a plain description of the service and the areas you cover. One page per service beats one giant list.
- Put your address, phone, and hours in the footer as text, not trapped inside an image.
- If your platform supports it, add LocalBusiness structured data, which is machine-readable business info embedded in the page. We run it on this site. It is invisible to visitors and useful to Google. A developer can add it in under an hour.

## What to skip

You will get cold emails promising hundreds of directory citations, guaranteed first-page rankings, and secret relationships with Google. Delete them. Citation-blast services create the inconsistency problem described above, nobody can guarantee rankings, and Google publicly says as much. The boring checklist above outperforms all of it.

## A realistic timeline

Local SEO is a compounding asset, not a switch. A completed profile starts helping within weeks. Reviews build over months. The businesses that dominate their local results in year two are just the ones that kept doing the boring parts all through year one.

One more thing: if you do not have a website at all yet, [our twenty dollar website setup](/journal/twenty-dollar-website-setup) gets you a functional one with Search Console already wired in.

If you want a second set of eyes on your local presence, or your website needs the technical pieces done properly, that is work we do. The intro call is free and we will tell you honestly if you even need us, because most of this list you can do yourself.`,
  },
  {
    slug: "website-builder-vs-custom-site",
    title:
      "Website builder or custom website? An honest answer for small businesses",
    summary:
      "A studio that builds custom websites telling you when not to buy one. Where Squarespace, Wix, and friends are genuinely the right call, the real limits you will eventually hit, and the signals that custom work has started paying for itself.",
    date: "2026-07-08",
    readMinutes: 6,
    tags: ["Web", "Small Business", "Founders"],
    content: `We build custom websites for a living, so take it seriously when we say this: most small businesses should start on a website builder, and many should stay there. The dishonest version of this article, written by a thousand agencies, concludes that everyone needs custom work. The honest version is that custom development is a tool with a specific job, and buying it before you need it is just an expensive way to feel professional.

Here is the version we would tell a friend.

## When a builder is the right answer

Squarespace, Wix, Webflow, and the rest are genuinely good at what they do. A builder is the right call when your website's job is to be a clear, credible brochure: who you are, what you do, where you are, how to reach you, and a gallery of proof. That describes most restaurants, trades, salons, professional practices, and service businesses.

The economics are hard to argue with. For a modest monthly fee you get hosting, security updates, a designed template, and the ability to fix your own typos at 10 PM without calling anyone. That last one matters more than it sounds. A custom site you cannot edit yourself quietly rots, and a builder site you update weekly beats a beautiful custom site nobody has touched since launch.

If that is where your business is, our advice is to spend the custom-website budget on better photography instead. A builder template with excellent photos outperforms an expensive site with phone snapshots every single time.

## The limits you will actually hit

Builders trade flexibility for convenience, and the trade shows up in predictable places:

- **Speed has a ceiling.** You can follow every optimization guide and a heavy template will still carry weight you cannot remove. For most brochure sites this ceiling is fine. For sites that live or die on conversion, it eventually is not.
- **The technical corners get weird.** Custom domains that only work with www (we have written [an explainer](/journal/what-is-a-naked-domain) and a [step-by-step fix](/journal/google-sites-naked-domain-redirect) about that one), limited control over redirects, structured data you cannot fully shape, integrations that exist only as an iframe embed.
- **Complex features become monthly fees.** Booking, membership, quoting, inventory. Each one is another plugin subscription, and they do not always cooperate with each other.
- **You are a tenant, not an owner.** Prices rise, features change, and the day you outgrow the platform, very little comes with you. The design, the plugins, and sometimes even the content structure stay behind.

None of these are reasons to avoid builders. They are the rent you pay for the convenience, and rent is often the right financial decision.

## When custom starts paying for itself

The signal is not "we have some budget now." The signal is that the website has become part of how the business operates, not just how it introduces itself. In practice that looks like one of these:

1. The site needs to talk to your other systems: scheduling, inventory, a customer portal, industrial equipment, a database that runs the business.

2. You are competing on search in a serious way and need full control over performance, structured data, and content architecture, because each ranking position is measurable revenue.

3. The thing you are building IS the product: a platform, a tool, an experience a template cannot express.

4. You are paying for the builder's limits every month in plugin fees, workarounds, and staff time, and the arithmetic has flipped.

When one of those is true, custom work stops being a luxury and starts being infrastructure. This site is a working example of the trade: we needed full control over speed, structured data, and some deliberately unusual design, so we built it from scratch on Next.js. Your bakery website does not need that. A metrology firm's monitoring dashboard does.

## The middle path we usually recommend

Start on a builder. Keep the domain registered in your own name at a registrar you control, because the domain is the one asset that must always be yours. Write your content as if you will move it someday. Then let the business tell you when it has outgrown the template. It will not be subtle. And if you are starting from zero on a true shoestring, [our twenty dollar website setup](/journal/twenty-dollar-website-setup) is the complete beginner version of this advice.

And if you are standing at that line and genuinely cannot tell which side you are on, that is a fifteen-minute conversation we have with people all the time. The intro call is free, the contact form is one click away, and "honestly, stay on Squarespace" is an answer we give more often than you would guess.`,
  },
  {
    slug: "what-is-a-naked-domain",
    title:
      "What is a 'naked domain'? (the terminology fix for a confusing problem)",
    summary:
      "Plain-English explainer for the term you didn't know you needed when your website only works with www but not without. What a naked domain is, why your hosting provider can't fix it, and what your real options are.",
    date: "2026-05-17",
    readMinutes: 5,
    tags: ["DNS", "Web", "Tutorial"],
    content: `If you have ever spent an hour Googling things like "why doesn't my website work without www" or "how do I make example.com load without typing www first," you have run into a problem that is easy to fix once you know the term for it but almost impossible to find a solution to if you don't. The term is **naked domain**.

This is a short, plain-English explainer of what a naked domain is, why so many web hosting providers cannot make it work out of the box, and what your real options are.

## What a naked domain actually is

A naked domain is your domain name without any subdomain in front of it. So:

- \`example.com\` is a naked domain
- \`www.example.com\` is NOT a naked domain (the "www" part is a subdomain)
- \`blog.example.com\` is NOT a naked domain
- \`mail.example.com\` is NOT a naked domain

The technical name for the same thing is **apex domain** or **root domain**. Different writers use different terms. They all mean the same thing: your domain with nothing in front of it.

You might also see it called the bare domain, the zone apex, or just "the root." The term you will see most often in DNS documentation is "apex." The term you will see most often in web hosting documentation is "naked." Same concept.

## Why this is a problem

Most modern web hosting platforms (Google Sites, Wix, Webflow, Notion, Carrd, Squarespace, Vercel, Netlify, and dozens of others) ask you to set up your custom domain using a DNS record type called a **CNAME**. A CNAME basically says "this subdomain is an alias for that other server."

The catch: CNAME records are not allowed on the apex (naked) domain by the DNS specification itself. This is not a Google Sites limitation or a Wix limitation. It is a fundamental rule of how DNS works. You can put a CNAME on \`www.example.com\` all day long, but you cannot put a CNAME on \`example.com\`.

The reason for this rule is technical. The apex has to have certain other records (like SOA and NS) that would conflict with how CNAMEs work. The DNS standard was written this way decades ago and has not changed.

So when your hosting provider tells you "set up a CNAME pointing to our server," they actually mean "set up a CNAME for your www subdomain pointing to our server." If you only set up the www subdomain, then typing \`example.com\` (without the www) will not work because there is no DNS record telling browsers where to send that traffic.

This is why so many DIY website builders only work with \`www.example.com\` and not \`example.com\`.

## What the fix looks like

The fix is to set up an HTTP redirect from the naked domain to the www subdomain. When someone types \`example.com\`, they get redirected to \`https://www.example.com\` automatically and invisibly. The user sees your site. The address bar updates to show the www version. Nobody notices.

There are three common ways to set this up:

1. **Use a redirect service**. Cloudflare and redirect.pizza both do this for free. Cloudflare requires you to move your DNS to them. redirect.pizza just needs you to change one DNS record. We wrote a [step-by-step guide for Google Sites users](/journal/google-sites-naked-domain-redirect) that walks through both, and the same steps work for any other CNAME-only platform by changing the CNAME target.

2. **Use a hosting provider that natively supports apex domains**. Some providers (Vercel, Netlify, and a few others) have technical workarounds called ALIAS or ANAME records that simulate a CNAME on the apex. If your hosting provider supports this, just use the feature they built for it.

3. **Run your own server with an A record on the apex**. This is the old way. It works but it costs more and requires more maintenance than the redirect approach.

For 95% of small business websites and DIY site owners on Google Sites, Wix, Webflow, Squarespace, Notion, Carrd, Substack, Beehiiv, or any other CNAME-only platform, option 1 (the free redirect service) is the right answer.

## A few common misconceptions

**"My web hosting must be broken."** No. The CNAME limitation is in the DNS standard, not in your hosting provider's code. The hosting provider cannot change DNS.

**"I should just buy a different domain."** Doesn't help. The same limitation applies to every domain. The fix is the redirect, regardless of where you bought the domain.

**"Maybe I need to upgrade to a paid plan."** Almost never. The redirect fix is free with Cloudflare or redirect.pizza. Paid hosting plans rarely solve this directly.

**"Can I just tell users to type www?"** You can, but they won't. People type the domain name they remember, which is almost always the naked version. You will lose visitors who tried example.com, got an error, and gave up.

## Why this term is so hard to find

The reason most people get stuck on this problem is that the user-facing language ("my domain doesn't work") and the technical language ("apex CNAME limitation") do not share any words. Search engines cannot bridge that gap on their own. You have to learn the term first to find the answer.

That is the entire reason this post exists. If you got here from a search and now know the term, you have what you need to find the rest of the fix. Search for "naked domain redirect" or "apex domain redirect to www" and you will find dozens of step-by-step guides, including [the one on this site](/journal/google-sites-naked-domain-redirect).`,
  },
  {
    slug: "free-email-forwarding-custom-domain",
    title:
      "How to set up free email forwarding on your custom domain (3 services compared)",
    summary:
      "Three good free email forwarding services compared: ImprovMX, Cloudflare Email Routing, and Namecheap Private Email forwarding. What each is good for, the trade-offs, and how to set each one up.",
    date: "2026-04-25",
    readMinutes: 9,
    tags: ["Email", "DNS", "Tutorial", "Small Business"],
    content: `If you have a custom domain and you want emails to addresses like \`hello@yourdomain.com\` to forward to your regular Gmail or iCloud inbox, you have three good free options and a few mediocre ones. This post compares the three good ones and explains how to set each one up.

Most people who buy a domain assume that email forwarding is included automatically. It usually is not. The domain registrar gives you the domain. Email forwarding is a separate service. You can set it up for free using any of the options below, but you have to choose one and configure it.

## The three free options worth using

**ImprovMX** is a dedicated email forwarding service. The free plan covers one domain with unlimited aliases. Setup is two DNS records (MX and TXT) and a 30-second account creation. ImprovMX has been around since 2016 and has a strong track record for reliability.

**Cloudflare Email Routing** is Cloudflare's free email forwarding feature, available to anyone running their domain's DNS through Cloudflare. Unlimited aliases, no domain limit, but you have to be using Cloudflare for DNS. Released in 2021 and matured significantly since.

**Namecheap Private Email forwarding** is the free email forwarding bundled with any Namecheap-registered domain. Up to 100 email aliases per domain. Works through Namecheap's own DNS or any DNS provider where you can set the right MX records. Not to be confused with Namecheap's paid Private Email mailbox product (which is also good but costs money).

## Quick comparison

If you run your DNS through Cloudflare already, **use Cloudflare Email Routing**. Zero setup beyond the Cloudflare dashboard. Easy to add aliases. Works well.

If your domain is registered through Namecheap and you want the simplest possible path, **use Namecheap's free forwarding**. It is right there in your Namecheap dashboard. No third-party account needed.

If neither of those apply, or you want a dedicated forwarding service that does one thing well, **use ImprovMX**. The 30-second setup is genuinely 30 seconds and they have a free webhook for received messages if you ever want to build something on top.

All three are reliable. All three are free for normal small-business use. The choice mostly depends on what you are already using.

## Option 1: ImprovMX

### Step 1: Sign up

Go to improvmx.com and create a free account. You will sign in with the email address you want forwarding to go to.

### Step 2: Add your domain

In the dashboard, click "Add a domain." Enter your domain. ImprovMX will show you the two DNS records you need to add.

### Step 3: Add the DNS records

Go to your DNS provider (Cloudflare, Namecheap, GoDaddy, Squarespace, etc.) and add:

- **MX record**: Host \`@\` (or your apex domain), priority 10, value \`mx1.improvmx.com\`
- **MX record**: Host \`@\`, priority 20, value \`mx2.improvmx.com\`
- **TXT record**: Host \`@\`, value \`v=spf1 include:spf.improvmx.com ~all\` (SPF for deliverability)

If you already have an SPF TXT record, merge ImprovMX's include into it instead of adding a second TXT record.

### Step 4: Create aliases

Back in the ImprovMX dashboard, add aliases. For example: \`hello@yourdomain.com\` → \`yourname@gmail.com\`. You can have unlimited aliases on the free plan.

### Step 5: Test

Wait a few minutes for DNS to propagate, then send a test email from another account to your new alias. It should land in your Gmail or wherever you set up forwarding to.

## Option 2: Cloudflare Email Routing

This requires your domain's DNS to be managed by Cloudflare. If it is not, you would need to change your nameservers at your registrar to point at Cloudflare first (which is a 10-minute one-time task and unlocks a lot of other free features).

### Step 1: Open Cloudflare Email Routing

In the Cloudflare dashboard, select your domain. In the left sidebar, click "Email" then "Email Routing."

### Step 2: Enable Email Routing

Click "Get started" or "Enable Email Routing." Cloudflare will offer to add the required DNS records (MX and TXT for SPF) for you. Accept the offer.

### Step 3: Verify your destination address

Cloudflare will email the address you want forwarding to go to. Click the verification link in that email.

### Step 4: Add routing rules

Add a custom address rule. Example: \`hello\` → \`yourname@gmail.com\` (this catches \`hello@yourdomain.com\` and forwards it). Add as many as you need.

Optionally, set up a catch-all rule so any address at your domain (\`whatever@yourdomain.com\`) routes to your inbox. Useful for branded sign-ups (\`netflix@yourdomain.com\`, \`linkedin@yourdomain.com\`) without creating each alias individually.

### Step 5: Test

Send a test email from another account. It should arrive in your destination inbox within seconds.

## Option 3: Namecheap Private Email forwarding (free tier)

This is built into any Namecheap-registered domain. You do not need to buy a separate product.

### Step 1: Make sure Mail Settings is set to "Email Forwarding"

In the Namecheap dashboard, go to your domain's Advanced DNS page. Find the **Mail Settings** section. Set it to "Email Forwarding" (not "Custom MX" or "Private Email").

Namecheap will automatically populate the MX records required for their email forwarding service.

### Step 2: Add forwarding addresses

Scroll down to the "Redirect Email" section. Enter the alias (left side) and the destination address (right side). For example: \`hello\` → \`yourname@gmail.com\`. Save.

You can add up to 100 of these per domain on the free plan.

### Step 3: Test

Send a test email. Should arrive within a minute.

## What about sending FROM the custom address?

All three of these services handle the receiving side of email forwarding. None of them handle the SENDING side. If you reply to a forwarded email from Gmail, the reply will go out from your Gmail address, not from \`hello@yourdomain.com\`.

If you want replies to look like they came from your custom address, you need to also configure Gmail (or your mail client) to send AS that address. The setup involves SMTP credentials, which the three forwarding services above do not provide for free. For sending-as, you would need:

- A paid Google Workspace plan (the easiest)
- An SMTP relay service like Resend, Postmark, SendGrid, or Mailgun (free tiers available but require some setup; we documented [the exact Resend on Namecheap configuration](/journal/resend-namecheap-private-email-setup))
- A paid email mailbox service like Namecheap Private Email or Fastmail (Private Email is the route we recommend in [our twenty dollar website setup](/journal/twenty-dollar-website-setup))

For a small business that just wants to receive at a professional-looking address and reply from their normal inbox, free forwarding alone is fine. Most people will not notice that your replies are coming from a different address than the one they wrote to.

## Common mistakes to avoid

**Setting up two services at once.** Each of these services needs its own MX records. If you have ImprovMX MX records AND Cloudflare Email Routing MX records on the same domain at the same time, you will get duplicate emails, lost emails, or both. Pick one.

**Forgetting the SPF record.** SPF (the TXT record) is what tells receiving mail servers that the forwarding service is allowed to send on behalf of your domain. Without it, forwarded emails often land in spam. And if your mail keeps landing in spam even with SPF in place, [our deliverability checklist](/journal/why-business-email-goes-to-spam) walks the full diagnosis. All three setups above include an SPF record. Use it.

**Trying to forward at the apex AND a subdomain.** Email forwarding configured on \`yourdomain.com\` does not automatically apply to \`mail.yourdomain.com\` or \`hello.yourdomain.com\`. Each domain or subdomain needs its own setup.

**Using forwarding for high-volume mail.** If you are running a newsletter or sending hundreds of emails per day, forwarding is not the right tool. You need a real mail service. Forwarding is for personal and small-business incoming mail.

## Summary

For most small-business and personal use cases, free email forwarding is enough. Pick the service that matches your existing setup: Cloudflare if your DNS is there, Namecheap if your domain is registered there, ImprovMX if neither of those is true or if you want a dedicated tool. All three are free, all three are reliable, and all three take less than 10 minutes to configure.`,
  },
  {
    slug: "why-business-email-goes-to-spam",
    title:
      "Why your business email keeps going to spam (a diagnostic checklist)",
    summary:
      "If emails from your custom domain keep landing in customers' spam folders, the cause is almost always one of six things. Here is the diagnostic checklist we use to find and fix it.",
    date: "2026-04-03",
    readMinutes: 10,
    tags: ["Email", "DNS", "Deliverability", "Small Business"],
    content: `If you have a custom domain and emails from your business address keep landing in customers' spam folders, the cause is almost always one of six things. None of them are random and all of them are fixable. This is the diagnostic checklist we use when clients ask us why their email isn't getting through.

This post is written for small business owners and solo founders who are sending real email (sales follow-ups, customer support, contact form auto-replies) and finding it in spam more often than they should. It is not for people running mass marketing campaigns to cold lists, which is a different problem with different solutions.

## The six things to check, in priority order

1. SPF record
2. DKIM record
3. DMARC record
4. Sender domain age and reputation
5. Subject line and body content
6. List-Unsubscribe headers

Most deliverability problems are one of the first three. The last three matter but are usually fine for legitimate small-business senders.

## 1. SPF record

SPF (Sender Policy Framework) is a DNS TXT record on your domain that tells receiving mail servers which services are allowed to send email from your domain. If your SPF record is missing, broken, or doesn't include the service you actually send through, your mail will land in spam.

### How to check

Use any free SPF lookup tool. Search "SPF record check" and you will find several. Enter your domain. The tool will show you what SPF record exists.

You are looking for:

- A single TXT record at the apex of your domain (\`yourdomain.com\`, host \`@\`)
- The record starts with \`v=spf1\`
- It includes every service that sends mail on your behalf
- It ends with \`~all\` (soft fail) or \`-all\` (hard fail)

### What it should look like

If you send through Google Workspace AND a transactional service like Resend, your record should look like:

\`\`\`
v=spf1 include:_spf.google.com include:send.resend.com ~all
\`\`\`

If you send through Namecheap Private Email AND Resend:

\`\`\`
v=spf1 include:privateemail.com include:send.resend.com ~all
\`\`\`

The key is that EVERY service sending mail under your name has to be in this record. If you have multiple, combine them into one record. You cannot have two SPF records on the same domain. Some DNS providers will let you add two, but receiving mail servers will reject one or both. (Running Namecheap Private Email alongside Resend? That exact combined record is [documented step by step here](/journal/resend-namecheap-private-email-setup).)

### Common mistakes

- Two separate SPF records. Combine them.
- Forgetting to include a new service after switching providers.
- Including \`-all\` (hard fail) before your setup is stable. Use \`~all\` first, switch to \`-all\` after a month of clean sending.

## 2. DKIM record

DKIM (DomainKeys Identified Mail) is a cryptographic signature that proves an email actually came from your domain and was not modified in transit. Without DKIM, modern mail servers (Gmail, Outlook, Yahoo) significantly downgrade your deliverability.

### How to check

Send yourself a test email. Open it in Gmail. Click the three-dot menu, then "Show original." Look for a section that includes \`DKIM:\` followed by either \`PASS\` (good) or \`FAIL\` (broken) or nothing (missing).

### How to fix

Your email sending service (Google Workspace, Resend, Namecheap Private Email, SendGrid, etc.) provides a DKIM TXT record for you to add to your DNS. It looks something like:

\`p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQ...\` (a long base64 string)

The host name depends on the service. Common patterns:

- Google Workspace: \`google._domainkey\`
- Resend: \`resend._domainkey\`
- Namecheap Private Email: \`default._domainkey\`
- SendGrid: \`s1._domainkey\` and \`s2._domainkey\`

Add the record exactly as the service tells you. After DNS propagates (a few minutes), DKIM should start passing on new emails.

### Common mistakes

- Copying the DKIM value with extra whitespace or line breaks. Most DNS providers handle this gracefully, but not all.
- Setting up DKIM for one service when you also send through another. Each service needs its own DKIM record at its own subdomain name.

## 3. DMARC record

DMARC (Domain-based Message Authentication, Reporting & Conformance) ties SPF and DKIM together and tells receiving mail servers what to do when one or both fail. Modern Gmail and Yahoo policy (as of 2024) effectively require a DMARC record for bulk senders.

### How to check

Look up \`_dmarc.yourdomain.com\` as a TXT record. If nothing comes back, you have no DMARC. If something comes back, look at its policy (\`p=none\`, \`p=quarantine\`, or \`p=reject\`).

### What it should look like

A reasonable starting DMARC record:

\`\`\`
v=DMARC1; p=none; rua=mailto:dmarc-reports@yourdomain.com
\`\`\`

The \`p=none\` policy means "monitor only, don't actually quarantine or reject mail." This is the right starting point because it lets you collect data on who is sending mail as your domain before you tighten policy.

After a few weeks of monitoring, if the SPF and DKIM are passing cleanly, tighten to:

\`\`\`
v=DMARC1; p=quarantine; rua=mailto:dmarc-reports@yourdomain.com; pct=100
\`\`\`

\`p=quarantine\` means "if SPF or DKIM fails, send to spam." This signals to receiving mail servers that you take email security seriously, which in practice improves inbox placement for your legitimate mail.

Eventually you can tighten further to \`p=reject\`, which means "if SPF or DKIM fails, throw it away entirely."

### Why this matters more than people think

A DMARC record set to \`p=quarantine\` or stricter sends a strong positive signal to receiving mail servers about your domain's deliverability seriousness. Domains with no DMARC or with \`p=none\` are treated as less trustworthy by default. Setting up DMARC at quarantine level is one of the highest-leverage things you can do for deliverability.

## 4. Sender domain age and reputation

If your domain is brand new (less than a few months old) or you have just started sending email from it, expect higher spam folder rates for the first 2-4 weeks regardless of how perfect your DNS is. Receiving mail servers track domain age and sending history. New domains are treated with suspicion because spammers churn through new domains constantly.

There is no magic fix for this. It improves on its own as you send more legitimate mail and recipients mark your messages as Not Spam.

What you can do:

- Send less volume early on. Don't blast a 5000-person newsletter from a one-week-old domain. Start small.
- Personally ask early recipients to mark your emails as Not Spam if they land there.
- Keep sending consistently. Patterns of intermittent sending look more suspicious than steady volume.

## 5. Subject line and body content

Once your authentication is correct and your domain has some age, content matters less than people think. But it still matters. A few things to avoid:

- ALL CAPS SUBJECT LINES
- Excessive exclamation points
- Subject lines that read like ads ("Save 50% TODAY!!!")
- Lots of images with very little text
- Single image emails with no text at all
- Shortened links (bit.ly, etc.)
- Phrases that show up in spam datasets: "FREE", "Act now", "Click here," "Limited time"

For a small business sending real correspondence to real people, this is rarely a problem. You write like a person. Your subject lines are normal. You are fine.

If you are sending transactional email (order confirmations, password resets, contact form replies), make the subject line specifically descriptive: "Your order from Acme Corp" not "Important: please read."

## 6. List-Unsubscribe headers

If you send any kind of bulk mail (newsletter, marketing, even high-volume transactional), the \`List-Unsubscribe\` header is now effectively required by Gmail and Yahoo's 2024 bulk sender rules. Even one-click unsubscribe is part of the requirement.

If your email service is modern (Resend, Postmark, Mailgun, SendGrid), it handles this automatically. If you are rolling your own SMTP, you need to add these headers manually:

\`\`\`
List-Unsubscribe: <mailto:unsubscribe@yourdomain.com>, <https://yourdomain.com/unsubscribe?id=xyz>
\`\`\`

\`\`\`
List-Unsubscribe-Post: List-Unsubscribe=One-Click
\`\`\`

For pure personal or small-business correspondence (one-to-one emails, support replies), these headers are not required. They are for bulk mail.

## The diagnostic order

If your email is landing in spam:

1. Look up your SPF record. Fix it if missing or broken.
2. Send a test, look at the headers. Confirm DKIM is passing.
3. Look up your DMARC record. Add one at \`p=none\` if missing.
4. Wait a week and observe. If still landing in spam after fixing 1-3, look at content.
5. If your domain is new, give it time. 2-4 weeks of clean sending usually fixes it.
6. If you send bulk, confirm List-Unsubscribe headers are present.

In our experience working on email setups for clients, fixing SPF + DKIM + DMARC solves around 80% of deliverability issues immediately. Most of the rest is time and reputation, not configuration.

## When to call for help

If you have fixed all six things on this checklist and your mail is still landing in spam consistently, your domain may have been previously used by a spammer, your IP block (if you run your own server) may have a bad reputation, or your specific recipients may have aggressive personal spam filters.

Tools like mail-tester.com will give you a 0-10 score for any test email you send to them. If you score above 9/10 and your mail still lands in spam at specific recipients, the problem is on their end, not yours.

If you want a second set of eyes on your setup, we are happy to take a look. Contact us at the form on this site.`,
  },
  {
    slug: "google-sites-naked-domain-redirect",
    title:
      "Make your Google Sites work without www (the naked domain fix, free)",
    summary:
      "If your Google Sites custom domain works at www.example.com but not example.com, the term you need to know is 'naked domain.' Here are two free, step-by-step fixes using Cloudflare and redirect.pizza.",
    date: "2026-06-08",
    readMinutes: 9,
    tags: ["Google Sites", "DNS", "Cloudflare", "Tutorial"],
    content: `If you set up a custom domain on Google Sites and your site only loads when people type the full www.example.com, while example.com on its own throws an error or a "this site can't be reached" message, you have just run into one of the most common and least-well-explained problems in DIY web hosting. There is a term for it that almost nobody tells you when you Google "google sites no www," "google sites root domain not loading," or "how do I make google sites work without www," which is part of why it's so hard to find a solution.

The term is **naked domain**. It is also called the **apex domain** or the **root domain**. Once you know the term, the rest of this is fixable in about fifteen minutes for free. (Want the background on why this limitation exists at all? [Our plain-English naked domain explainer](/journal/what-is-a-naked-domain) covers it.)

This is a quick guide for Google Sites owners who are stuck on this exact problem, written in the words people actually type into Google rather than the jargon DNS administrators use to discuss it with each other.

## Why example.com does not work but www.example.com does

Google Sites supports custom domains, but only through what is called a **CNAME record**, which is a kind of DNS entry that says "this subdomain is an alias for some other server." Google asks you to point your CNAME at \`ghs.googlehosted.com\`.

The catch is that CNAME records are not allowed on the apex domain by the DNS specification itself. Almost every domain registrar and DNS provider will refuse to put a CNAME on \`example.com\` because doing so would conflict with other required records that have to live at the apex. They can put a CNAME on \`www.example.com\` (the www subdomain) all day long, but not on the bare domain.

This is the actual technical reason your Google Sites address only works with www. It is not a bug, not a permissions problem, and not something you did wrong. It is a fundamental limitation of how Google Sites does custom domains combined with how the DNS standard handles records at the apex.

The fix is not to make a CNAME work on the apex. The fix is to set up an HTTP redirect, so that when someone types example.com, they get bounced to www.example.com instantly and invisibly. The address bar updates to show www but the page they see is the same Google Sites page.

## The two free options

There are several paid services that do this redirect for you, but two of them are completely free and easy enough that you do not need to be technical to set them up.

The first is **Cloudflare**, the popular free DNS and CDN provider. Cloudflare handles the redirect with something called a Page Rule or Redirect Rule, both of which are available on the free plan.

The second is **redirect.pizza**, a small purpose-built service whose only job is to handle exactly this kind of apex-to-www redirect. Their free tier covers a single domain, which is exactly what you need.

Both work fine. The decision mostly depends on whether you want to move your DNS to a new provider. If you are open to running your DNS through Cloudflare for everything, Cloudflare is the better long-term answer because you get a lot of other features for free along with the redirect. If you just want to fix this one specific problem and you do not want to change your DNS host, redirect.pizza is faster.

## Option 1: Cloudflare (free)

The big shift here is that you change your domain's **nameservers** at your registrar (GoDaddy, Namecheap, Squarespace, Google Workspace registrar, etc.) to point at Cloudflare's nameservers. Cloudflare then becomes your DNS host. You re-add your existing records on the Cloudflare side, and you set up the apex redirect there.

Here is the full sequence.

### Step 1: Sign up for Cloudflare

Go to cloudflare.com, click Sign Up, create a free account. No credit card required.

### Step 2: Add your domain

Click "Add a Site" and enter your domain name (just \`example.com\`, without https or www). Cloudflare will scan your existing DNS records. Pick the Free plan when prompted.

### Step 3: Verify your existing records came over

Cloudflare shows you the records it imported from your current DNS. You should see a CNAME for \`www\` pointing to \`ghs.googlehosted.com\` (or whatever Google asked you to use). If it's missing, add it now: type CNAME, name www, target \`ghs.googlehosted.com\`, proxy status DNS only (gray cloud icon, not orange).

### Step 4: Add an A record for the apex

You need an A record on the apex (\`@\` or \`example.com\`) so Cloudflare can intercept traffic and redirect it. Cloudflare's own documentation suggests pointing this A record at a dummy IP like \`192.0.2.1\`. Traffic never actually reaches that IP because the redirect happens at Cloudflare's edge before anything gets forwarded.

Add an A record: type A, name \`@\`, content \`192.0.2.1\`, proxy status **Proxied** (orange cloud icon). This part is critical. The proxy must be ON for Cloudflare to be able to intercept and redirect.

One thing to check first: if Cloudflare imported an old A record on the apex from your previous setup (leftover hosting, a registrar parking page), delete it so this dummy-IP record is the only A record on \`@\`. Two apex A records means visitors randomly hit the old server instead of the redirect.

### Step 5: Change your nameservers at your registrar

Cloudflare gives you two nameservers that look like \`alice.ns.cloudflare.com\` and \`bob.ns.cloudflare.com\`. Go to your registrar (the company where you bought the domain) and change the nameservers from whatever they are now to these two Cloudflare values.

This change can take anywhere from a few minutes to 24 hours to propagate. Cloudflare will email you when activation completes.

### Step 6: Set up the redirect rule

Once Cloudflare is active, go to your domain's dashboard. In the left sidebar, click **Rules**, then **Redirect Rules** (or **Page Rules** on older accounts, both work the same). Create a new rule:

- **When incoming requests match**: URL contains \`example.com/\`
- **Then take action**: Static URL redirect
- **Type**: 301 (permanent)
- **URL**: \`https://www.example.com/$1\`
- **Preserve query string**: yes

Save. Open a new private browser window and type \`example.com\` (without www). It should redirect to \`www.example.com\` and load your Google Sites page. You are done.

## Option 2: redirect.pizza (free)

If you do not want to move your DNS to Cloudflare, redirect.pizza does this single job and nothing else.

### Step 1: Sign up

Go to redirect.pizza and create a free account.

### Step 2: Create a redirect

Click "Add a redirect" or similar. Set the source to \`example.com\` and the destination to \`https://www.example.com\`. Choose type 301 (permanent). Save.

### Step 3: Point your DNS at redirect.pizza

redirect.pizza gives you one or two IP addresses to point your apex domain at. Go to your current DNS provider (wherever you bought the domain) and add an A record for the apex pointing at that IP. If you have an existing A record on the apex pointing somewhere else, replace it.

### If you get an error at this step, check for other @ records

This is the single most common place people get stuck, so here is the rule: your apex can only have **one** record answering for web traffic. If your DNS panel throws an error when you try to add the new record ("record already exists," "conflicting record," or similar), it is because something is already sitting on the apex. Depending on the provider, the apex shows up in the records list as \`@\`, a blank name field, or your bare domain name.

The usual culprits are an old A record left over from previous hosting, a parking-page record your registrar added automatically when you bought the domain, an ALIAS or ANAME record, or a "URL Redirect" record (Namecheap in particular adds these, and they quietly occupy the apex slot). Find that record, delete it, and then add the redirect.pizza A record in its place.

Two cautions while you are in there:

- Only remove the web-traffic record on the apex (A, AAAA, ALIAS, ANAME, or URL Redirect). Leave any **MX** and **TXT** records on \`@\` exactly where they are. Those run your email and domain verification, they coexist with the new A record just fine, and deleting them will break things that have nothing to do with this fix.
- If your provider let you add the new A record *without* an error and the redirect only works some of the time, the old A record is probably still there alongside the new one. DNS treats multiple A records on the same name as a random rotation, so half your visitors reach redirect.pizza and half reach the old dead server. Delete the old one and the redirect becomes reliable within the hour.

### Step 4: Test

After DNS propagates (a few minutes to an hour), open a private browser window and type \`example.com\`. It should redirect to \`www.example.com\` and load your Google Sites page.

You do not change nameservers. You do not move your DNS. You add one A record and you are done.

## What about other services that have this same problem?

The exact same problem and solution apply to any web hosting service that requires you to use a CNAME for your custom domain, which is most modern hosting platforms. Wix, Webflow, Notion sites, Carrd, some Squarespace setups, Substack, Beehiiv, and many others have the same naked domain limitation. The fix is the same: set up an apex-to-www redirect using Cloudflare or redirect.pizza or a similar service.

## A few things worth knowing

After this is set up, search engines will eventually treat \`www.example.com\` as the canonical version of your site. That is fine. Search engines understand 301 redirects perfectly well. Make sure your Google Sites custom domain setting and your Google Search Console verification both use the www version going forward.

If you have email forwarding set up on your domain (like \`you@example.com\`), that is handled by MX records, which are completely separate from this fix. Setting up the apex redirect does not break your email. (No email at your domain yet? [Three free forwarding services, compared](/journal/free-email-forwarding-custom-domain).)

If you bought your domain through Google Domains and were migrated to Squarespace as part of that transition, the same logic applies. You can still use Cloudflare or redirect.pizza on top of a Squarespace-managed registration without any issue.

## If you got here from a search result

The reason this post exists is that there are dozens of unanswered Reddit threads from people who are stuck on this exact problem and don't know the terminology to find a solution. If this saved you an evening, share it with the next person who asks the question. And if you are building the whole site from scratch on a budget, this fix is one step of [our complete twenty dollar website setup](/journal/twenty-dollar-website-setup).`,
  },
  {
    slug: "resend-namecheap-private-email-setup",
    title:
      "Set up Resend transactional email on a Namecheap domain that already uses Private Email",
    summary:
      "A complete walkthrough of getting Resend sending mail from your apex domain without breaking the inbox you already use for info@ and friends. Includes the DNS records that worked and the ones that did not.",
    date: "2026-03-12",
    readMinutes: 8,
    tags: ["Email", "DNS", "Resend", "Namecheap"],
    content: `If you bought your domain through Namecheap and turned on Private Email for the apex inbox, you already have working MX records for receiving mail at addresses like info@yourdomain.com or hello@yourdomain.com. Adding Resend on top so a contact form or transactional system can send mail from the same domain is one of those tasks where every tutorial assumes a different starting state, and the official documentation does not warn you about the conflict you are about to hit.

This is exactly what we walked through when wiring up wildtechdev.com, and the configuration that finally worked is the same configuration we use on vikingsense.com. If you are reading this because Resend says your domain is "Not Verified" and you do not want to lose the email you already have, this should save you an afternoon.

## The conflict you are about to hit

When you add a new sending domain in Resend, the setup wizard gives you four records to add. A DKIM TXT record at resend._domainkey, an SPF TXT record on a send subdomain, an MX record on the same send subdomain that points to feedback-smtp at amazonses.com, and an optional DMARC record. The wizard tells you to add an MX record. Namecheap's Advanced DNS panel only shows MX as a record type when Mail Settings is set to Custom MX. If your Mail Settings is currently set to Private Email, the MX type is hidden from the dropdown entirely.

If you switch Mail Settings to Custom MX without understanding what you are doing, Namecheap removes the Private Email MX records that were silently powering your inbox, and incoming mail to info@yourdomain.com stops arriving. You can break your existing email infrastructure in about thirty seconds.

The fix is to switch Mail Settings to Custom MX, then immediately re-add the Private Email MX records yourself, then add the Resend MX record on the send subdomain.

## The exact records that work

Here is the full DNS configuration we used to get Resend, Private Email, and a verified DKIM key all living on the same Namecheap domain. Translate yourdomain.com to your own apex name as you read.

### Host records (in the regular Advanced DNS section)

A record at @ pointing to whatever your hosting provider expects. For Vercel that is 216.198.79.1.

CNAME record at www pointing to whatever your hosting provider expects.

TXT record at @ for your SPF policy. The value should be:

\`\`\`
v=spf1 include:send.resend.com include:privateemail.com ~all
\`\`\`

This single line authorizes both Resend's sending IPs and Namecheap Private Email's sending IPs. If you only put include:amazonses.com here (which is what some Resend documentation suggests) you will break Private Email's ability to send mail. The include:send.resend.com is the modern equivalent and covers all of Resend's infrastructure.

TXT record at _dmarc with the value \`v=DMARC1; p=none;\` to start. You can tighten this to p=quarantine later once your domain has built reputation.

TXT record at resend._domainkey with the DKIM value Resend gives you. The value starts with p= followed by a long base64 string ending in QIDAQAB.

### Mail settings (in the separate Mail Settings section)

Switch Mail Settings from Private Email to Custom MX. Then add three MX records:

MX record at @ pointing to mx1.privateemail.com with priority 10.

MX record at @ pointing to mx2.privateemail.com with priority 10.

MX record at send pointing to feedback-smtp.us-east-1.amazonses.com with priority 10.

The first two preserve your inbound mail to info@ and any other address at the apex. The third gives Resend a return path for bounce handling.

## Why the apex SPF approach matters

There are two ways to make Resend happy with SPF. The wizard suggests putting v=spf1 include:amazonses.com ~all on a send subdomain. That works if you only ever want to send from addresses at send.yourdomain.com, which is not really what most people want. The apex approach in the configuration above lets you send from addresses like noreply@yourdomain.com or hello@yourdomain.com, which is what makes the email look professional in the recipient's inbox.

The trade off is that putting SPF at the apex means you need to include every provider that sends mail on your behalf. The example above includes both send.resend.com and privateemail.com because both of those services send outbound mail using your domain. If you also use a CRM or marketing tool that sends from your domain, you would add its include directive to the same record.

## Verification gotchas

Resend's verification check polls DNS until all the records resolve. Namecheap's TTL on a new record is usually a few minutes, but DNS caching outside Namecheap can add up to an hour. If the Resend dashboard still says Pending after twenty minutes, do not panic. Click Verify DNS Records once, walk away, and come back later.

Once verification flips to green, the DKIM and SPF status indicators should both show as verified. The MX status indicator may stay yellow or skip the check entirely depending on which version of the Resend dashboard you are on, because the bounce subdomain MX is not strictly required for sending.

## After verification

Create an API key in Resend scoped to Sending access. The key starts with re_ followed by a random string. Store it in your application's environment variables as RESEND_API_KEY.

If you are deploying through Vercel, add RESEND_API_KEY in Settings > Environment Variables for Production and Preview. Add a second variable for the from address. We use CONTACT_FROM_EMAIL with a value like WildTech Development <noreply@yourdomain.com>. Trigger a redeploy so the new environment variables are picked up by your serverless functions.

Test with a real submission through whatever form posts to your API route. If it shows as Delivered in the Resend Emails dashboard but does not arrive in your inbox, check your spam folder. Brand new sending domains land in spam for the first couple of weeks until the receiving mail providers build up reputation signals. This is normal and improves on its own as you send more legitimate mail. If it keeps happening past that window, work through [our spam diagnostic checklist](/journal/why-business-email-goes-to-spam).

## What to watch out for

Some Resend documentation pages still suggest the older send subdomain pattern. If you copy and paste those records into Namecheap without thinking, you will end up with an SPF record that only authorizes Amazon SES, and Private Email will stop being able to send replies. The fix is the one in this post. Use the apex include for both providers.

If you ever want to move away from Private Email later, the Mail Settings section is where you change it. Switching back from Custom MX to Private Email re-installs the default Namecheap MX records, but it does not undo your TXT records, so DKIM and SPF stay intact across that switch.`,
  },
  {
    slug: "real-cost-of-custom-ios-app",
    title: "What it actually costs to ship a custom iOS app in 2026",
    summary:
      "Honest numbers from a solo developer who has shipped multiple paid and free apps on the App Store. Includes Apple's fees, the realistic timeline, and what changes when you bring in a team.",
    date: "2026-02-18",
    readMinutes: 10,
    tags: ["iOS", "Pricing", "Founders"],
    content: `Every prospective client we talk to wants to know the same thing in the first email. How much is this going to cost. The answer is never the answer they want, which is a single number, but it is also not the dodge that most agency websites give. Here is the honest version, written from the perspective of a solo developer who has shipped multiple apps to the App Store and run the whole lifecycle from first conversation to first review.

The short version is that a serious custom iOS app in 2026 will run between fifteen thousand and one hundred fifty thousand dollars depending on scope, with most real-world projects landing somewhere in the middle. That range is so wide because two apps with the same one-sentence description can have wildly different actual scope once you start asking real questions.

## What you are actually paying for

When a developer quotes you a price for an iOS app, that number covers eight or nine distinct kinds of work that look invisible from the outside. Discovery and scoping conversations to figure out what you are actually trying to build. UI and UX design, either by the developer or a subcontracted designer. Setting up the Apple Developer account if you do not have one. Writing the Swift code itself, which is usually the longest single line item. Wiring up any backend services like authentication, file storage, payments, or push notifications. Testing on real devices across the screen sizes Apple still supports. Drafting the App Store listing copy, screenshots, and metadata. Going through Apple's App Review process, which can take anywhere from a few hours to a few weeks and sometimes requires changes. Then ongoing support after launch.

Each of those phases has a different rate, and the actual mix of hours depends on which parts you want done and which parts you already have.

## The actual numbers

Here are real ranges, broken down by app complexity. These assume a developer or small team that knows iOS deeply and is not learning on your project.

A simple utility app with no backend, no user accounts, and no in-app purchases will land between fifteen and thirty thousand dollars. Think a calculator, a converter, a single-purpose tool. [EZ Fuse Tester](/journal/what-we-learned-shipping-ez-fuse), one of our apps, falls in this category. It uses the iPhone's built-in capacitive sensors to test small glass fuses and has no server side at all. Apps like this are the fastest to build and the cheapest to maintain.

A content-driven app with audio, GPS, or media and a moderate level of polish will land between thirty and seventy thousand dollars. Our Spirits of Charleston and Spirits of Savannah apps fall here. They include narrated audio for dozens of stories, GPS-tagged locations, historical photo galleries, offline access, and a one-time purchase paywall. The development cost is driven less by the code and more by content licensing, narration recording, and image rights.

A subscription or community-style app with user accounts, a real backend, push notifications, and ongoing content workflows will land between seventy and one hundred fifty thousand dollars. Churchd, the platform we are building for churches, is in this range. It includes messaging, calendars, attendance tracking, a Bible reader, and member directories. Apps at this tier are not just iOS work. They are iOS plus a backend plus an admin dashboard plus deployment infrastructure, which is closer to a small SaaS company than a single mobile app.

A hardware-paired or sensor-driven app where the iPhone is part of a larger system can run from fifty thousand to several hundred thousand dollars depending on how custom the hardware is. Viking Sensors, our climate monitoring product, falls into this category because the iOS and web software is paired with custom precision sensors. The hardware design and manufacturing add cost lines that do not exist for software-only projects.

## What changes the price the most

Inside any of those ranges, the single biggest factor is whether the app needs a backend. An app that lives entirely on the phone, with no user accounts and no shared data, is dramatically simpler and cheaper than one that has logins, profiles, and synced content. The moment you say "users should be able to log in" the project just doubled in scope, because you have added authentication, user management, password resets, account deletion (which Apple now requires), data persistence, and ongoing server hosting costs.

The second biggest factor is whether the app integrates with third-party services. Stripe for payments, Auth0 or Clerk for login, Mapbox or Google Maps for mapping, OpenAI or Anthropic for AI features. Each integration is straightforward on its own but adds a few thousand dollars to the build and an ongoing monthly cost.

The third biggest factor is design quality. A "we'll figure out the design as we go" app costs less to build and looks like it. A polished, custom-designed app where someone actually thought about typography, motion, and the feel of every interaction costs more and is worth more.

## What Apple takes

Beyond what you pay the developer, Apple charges ninety-nine dollars per year for the Apple Developer Program membership, which is a precondition for shipping on the App Store at all. If your app sells anything, Apple takes a cut of every transaction. The current standard rate is thirty percent on purchases above one million dollars in annual revenue and fifteen percent below that threshold under the Small Business Program. Subscriptions drop to fifteen percent after the user has been subscribed for a year. These rates apply to in-app purchases and subscriptions only. If your business model is selling something on a website and using the app for content delivery, Apple does not take a cut.

There is also the practical cost of testing and submission. Apple requires a real device for proper testing, and the developer needs at least an iPhone and ideally an iPad. App Store screenshots need to be generated at several specific sizes, which usually means renting or borrowing devices or using the Xcode simulator. None of this is much money individually, but it adds up.

## Timeline expectations

A simple utility app from kickoff to App Store live takes four to eight weeks. Most of that time is the development itself, but a week or two is taken up by Apple's review process and the inevitable revision cycle.

A moderate content app takes three to five months from kickoff to launch. The longer timeline is mostly because there is more content to produce and more design iteration before code starts.

A complex subscription app takes six to twelve months. The longer timeline is partly more code, but it is also partly because building a backend, an admin interface, and an iOS app in parallel means more moving pieces to coordinate.

Beyond launch, plan for ongoing work. App Review changes happen with no warning. iOS releases come every fall. Bugs appear that did not show up in testing. Users request features that turn out to be valuable. Budget at least ten percent of the original development cost per year for ongoing maintenance, and more if the app is actively growing.

## How to think about this if you are the buyer

If a quote is significantly below the ranges in this post, ask hard questions about scope, experience, and what is in and out of the contract. If a developer says they can build a custom iOS app with user accounts and a backend for five thousand dollars, what they are quoting is probably a few weeks of work that will leave you with something half built that you then have to pay someone else to finish.

If a quote is significantly above these ranges, ask what extra you are getting. A larger team, a dedicated designer, ongoing managed hosting, twenty-four-seven on-call support, deep integration work, or a custom hardware component all justify higher prices. Branding alone does not.

If you want a realistic estimate for your specific project, the fastest path is a fifteen-minute conversation where someone who has built apps like yours asks you eight or ten questions about what you actually want. After that conversation you should be able to get a written scope and a quote within a few days. That is how we work at WildTech, and how most reputable developers work. Beware anyone who quotes you a price before they have asked any real questions, and equally beware anyone who needs three months and a workshop just to give you a number.`,
  },
  {
    slug: "what-we-learned-shipping-ez-fuse",
    title:
      "What we learned shipping EZ Fuse Tester, the app that turns your iPhone into a fuse tester",
    summary:
      "A short build log for a free iOS utility born from a late-night viral video about capacitive touchscreens. Why we shipped it, how it works, and what App Store users have done with it.",
    date: "2026-01-27",
    readMinutes: 6,
    tags: ["iOS", "Hardware", "Build Log"],
    content: `EZ Fuse Tester started late one night with a viral video. The clip hinted that an iPhone's capacitive touchscreen could detect electrical continuity across a small conductive object, and the idea would not let go. Anyone who has fixed a string of holiday lights, an old radio, or a classic car knows the ritual: somewhere in the device is a tiny glass fuse that may or may not be blown, and finding out means digging out a multimeter, prying each fuse loose, and probing it with the leads in good light. Slow, grumpy work for a question that deserves an instant answer.

The screen on a modern iPhone is essentially a giant capacitive sensor. The question the video planted was simple: could you tell whether a fuse is good by laying it across the screen and seeing what the touch sensor registers?

The answer, after a weekend of prototyping, was yes. EZ Fuse Tester shipped to the App Store free, without ads, and without collecting any data from its users, in the fall of 2024 after a stretch of refinement on the original prototype.

## How it actually works

A standard glass cartridge fuse is a thin filament inside a glass tube with metal end caps. When the fuse is good, the filament is continuous and the metal end caps are connected through it. When the fuse is blown, the filament has melted and the end caps are no longer electrically connected.

The capacitive touch sensor in an iPhone screen detects changes in the local electric field. A continuous piece of conductive material laid across the screen registers as a long, connected touch zone. A broken piece of conductive material registers as two separate touch points. The app uses the multitouch detection capabilities of UIKit to figure out which case it is looking at.

The user opens the app, sees a guide image showing where to place the fuse, lays the fuse across the marked area on the screen, and the app immediately shows either PASS in green or FAIL in red. There is no calibration, no setup, no account, no in-app purchase. It is a single screen that does one thing.

The whole app is a few hundred lines of Swift, weighs less than three megabytes, and has no networking code at all. The privacy policy is one sentence long because there is nothing to disclose.

## Why we shipped it free

A paid version would have made sense. The app saves people a multimeter and a trip to the hardware store. We chose free anyway, for two reasons.

The first reason is that the app is for a moment. You need it when you have a string of broken lights or a dead toaster, and you need it right now. Adding a paywall would add friction to a use case that should be one tap from search result to working app. Free, no account, no data collection means a user can install it, fix their lights, delete it, and move on with their evening, which is exactly the relationship we wanted with the people using it.

The second reason is that EZ Fuse Tester turned out to be the best advertising we ever made for WildTech. People in electrical trades and hobby electronics communities started sharing the app on forums. App Store reviews started showing up from people who fixed Christmas lights, classic car wiring, soldering iron stands, and old radio chassis. Each one of those reviews is a small piece of social proof for the larger business that we never could have bought directly.

## What App Store users have done with it

The most common reviews are some variation of "I was about to throw out my Halloween lights and the app saved them," which fits: rescuing a string of holiday lights is exactly the moment the app was designed for. The second most common review is about cars. Old British cars in particular have a lot of small glass fuses and a fanbase that likes to fix things themselves at home. We get reviews from people who used the app on Land Rovers, MG Midgets, and old Volvos. One reviewer used it to test the fuses in a vintage Sony reel-to-reel tape deck and reported back that the app saved his weekend.

The reviews that always make us smile are from people who were not technical at all. They downloaded the app on the recommendation of someone in their family, used it to fix a lamp or a string of lights, and wrote a review that was more about the relief of not having to drive to a store than anything else.

## What we would do differently

If we built EZ Fuse Tester today we would add support for blade fuses, which are the larger flat fuses found in modern cars. The current version only works with the small glass cartridge fuses, which is mentioned clearly in the App Store description but still generates occasional confusion from someone who tried to test the wrong kind of fuse on it.

We would also add an optional dark mode UI. The current PASS and FAIL screens are bright and high contrast, which works well in the daylight and terrible at three in the morning when your refrigerator just made a strange noise and you are trying to find the bad fuse without waking anyone up.

We probably would not change anything about the business model. Free, no ads, no data collection is the right answer for an app whose job is to save someone twenty minutes of frustration. The goodwill from doing that for free is worth more than the dollar or two we could have charged.

## The bigger lesson

The whole project took about a weekend of focused work plus a couple of evenings of polish before submission. The total cost was the time. (Commissioned as a client project, a utility in this class runs fifteen to thirty thousand dollars; [our honest iOS cost breakdown](/journal/real-cost-of-custom-ios-app) explains where that money goes.) It earns no money. It runs entirely on the phone. It generates no support tickets because there is nothing to support. And it has produced more inbound interest in WildTech than any of our paid marketing experiments combined.

There is a lesson buried in that for any developer or small studio: the projects that pay off are not always the ones you build to make money. Sometimes the right thing to build is the tool you wish existed at the moment you needed it, and then to ship it the way you wish it had been shipped. Free, fast, no nonsense. That is what EZ Fuse Tester is, and it is one of the things we are most proud of having put into the world.`,
  },
  {
    slug: "what-we-build-and-why",
    title: "What we build and why",
    summary:
      "A short note on what WildTech Development exists to do, who we serve best, and what to expect if you reach out.",
    date: "2026-01-05",
    readMinutes: 4,
    tags: ["Founders", "WildTech"],
    content: `Most software studio websites read like marketing brochures. This is meant to be a short personal version. What WildTech Development exists to do, who we serve best, and what to expect if you decide to work with us.

## What this is

WildTech Development is an owner-operated software and hardware studio in Charleston, South Carolina. (Why Charleston? [We wrote a field report on that](/journal/building-software-in-charleston-sc).) We built it because we wanted to do the work we think is worth doing on the terms we think it should be done on. End to end. Honest scoping. Real engineering, not theater. No subscription traps. No surveillance. No deliverables that exist to justify the next phase of an engagement.

We take on a small number of client projects each year. Apps for the App Store, web platforms, integrations, and occasional custom hardware. We also build proprietary products under the WildTech umbrella: Spirits of Charleston, Spirits of Savannah, EZ Fuse Tester, We The People: Your Rights, the church platform Churchd, and the precision climate monitoring product Viking Sensors. Some of those make money. Some are free and exist because we thought they should exist. That is by design.

## Who we serve best

The clients who get the most out of WildTech tend to share three things. They have a real problem they want to solve, not just a desire to "do something with AI" or "build an app." They want to work directly with the person doing the work, not through three layers of agency project management. And they value the discipline of small, honest, well-built things over the bigger-faster-louder approach.

Concretely: a metrology firm that needs a custom monitoring stack. A small congregation that wants a community platform that does not surveil its members. A trade business that needs an iOS app for a specific operational job and does not want to pay a SaaS company a subscription forever. A solo founder with an app idea who wants it built right and shipped to the App Store ([what that actually costs](/journal/real-cost-of-custom-ios-app)). A hardware project that needs both the device and the software around it. These are the engagements where we do our best work.

## What working with us looks like

The first call is free and lasts about thirty minutes. We talk about what you are trying to build and whether we are the right fit. If we both agree it is a fit, we move into a paid discovery phase that produces a written scope and a fixed price or a clearly bounded estimate. After that, build, ship, and ongoing support, in that order.

There are no account managers. No portal you have to log into. No team that turns over halfway through. Direct contact, direct answers.

## How to start

If you have a project you have been turning over and want to talk it through with someone who is going to be honest about whether it is worth building, the contact form is the right next step. If you would rather email directly, info@wildtechdev.com works too.`,
  },
  {
    slug: "building-software-in-charleston-sc",
    title: "Building software from Charleston, SC: a field report",
    summary:
      "Notes from running a small software and hardware studio out of Charleston, South Carolina. What the Lowcountry gets right, where it has to import talent, and why Charleston turns out to be a quietly excellent place to ship a product.",
    date: "2025-12-15",
    readMinutes: 7,
    tags: ["Charleston", "Founders"],
    content: `Most of the writing about software in the American Southeast still treats Charleston, South Carolina as a vacation backdrop instead of a place where people actually build things. That framing is a few years out of date. Charleston has quietly grown a working software economy, and from the seat we occupy on James Island, it is the right place to build a small studio.

This is a field report. Not a rah-rah piece. Just notes from running a one-person software and hardware shop out of Charleston, what shows up in the work because of the city, and what we would tell another developer thinking about doing the same thing.

## What Charleston actually has

The city has an underrated bench of full-stack engineers, iOS developers, embedded folks, designers, and product people. Some of them came in through Boeing and stayed after their first contract. Some grew up here and went to Porter-Gaud or Bishop England or Wando, left for a tech hub like Atlanta or San Francisco, and rotated back when the prospect of raising kids in a real neighborhood started to outweigh the salary delta. A growing number never left at all.

What you have in Charleston is a moderate but high-quality talent pool spread across a small geographic footprint. The downtown peninsula, Mount Pleasant, James Island, West Ashley, Daniel Island, North Charleston, and Summerville are all within a reasonable drive. That density is the city's competitive advantage. You can have coffee with three different working developers between Tuesday morning and Friday afternoon, and they will all show up because nobody is fighting traffic for two hours to do it.

The customer base for owner-operated software work is also better than people assume. There are real businesses here: the metrology and precision measurement industry, the maritime supply chain, the hospitality industry, healthcare networks, churches, and a quietly large set of small manufacturers in the Lowcountry industrial corridor. A studio like ours can serve all of those without ever leaving the metro area, and that is exactly the work we find most rewarding.

## What it does not have

The trade-off is that Charleston is not a venture capital town. If your business model requires raising a Series A in the next eighteen months, you are flying to Atlanta or Charlotte to find lead investors. There are angel investors here, especially in the maritime and hospitality verticals, but the institutional VC scene is thin compared to other Southeast tech hubs.

The other gap is depth in highly specialized roles. Charleston has plenty of competent iOS developers and competent web developers. It has fewer experts in narrow specialties like compiler engineering, low-level systems work, or large-scale ML infrastructure. For most client work that does not matter. For some, you end up bringing in remote specialists, which is fine because remote work is now table stakes everywhere.

## Why this is good for a small studio

The combination of moderate talent depth, real customers, low overhead, and easy access to actual life is exactly what a small studio wants. We can walk to Folly Beach in twenty minutes from the desk. The cost of a serviceable office is a fraction of what it would be in Atlanta or Nashville. Our clients are real people with real budgets, not VC-funded growth experiments. The Charleston technical community is small enough that referrals between developers happen naturally, and large enough that the next project is rarely more than a quarter away.

## What this means for clients

If you are considering hiring a Charleston-based developer for a custom software or hardware project, you have more options than you probably realize. We are one of them ([what we build and why](/journal/what-we-build-and-why) is the short version of our pitch). There are several others. We would not pretend Charleston is the only good place to find this kind of work. We would pretend the opposite: it is a perfectly good place, and proximity matters more than tech hubs like to admit.

If you are in the Charleston metropolitan area and have a software or hardware project you would rather hand to someone local than ship across the country, the contact form is one click away. The intro call is free, and we are likely already in the same area code.`,
  },
];

// Always present newest first, regardless of the source order above.
// ISO date strings sort lexically in chronological order, so this also
// keeps the list correct whenever the post dates get reshuffled.
export const posts: Post[] = [...allPosts].sort((a, b) =>
  b.date.localeCompare(a.date),
);

export function getPostBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

export function getAllSlugs(): string[] {
  return posts.map((p) => p.slug);
}
