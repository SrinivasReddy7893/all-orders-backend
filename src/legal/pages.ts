/**
 * The public legal pages. They describe what the code actually does: when
 * data handling changes, change the Privacy Policy in the same commit.
 */
import { LegalPage, contact, list, table } from "./layout";
import { OWNER } from "./owner";

const GOOGLE_POLICY = "https://developers.google.com/terms/api-services-user-data-policy";
const GOOGLE_ACCESS = "https://myaccount.google.com/permissions";

const privacy: LegalPage = {
  slug: "privacy",
  title: "Privacy Policy",
  nav: "Privacy",
  lead: () =>
    `All Orders gathers your online orders from your email into one list. This page says what
we collect, why, who else handles it, and how you delete it. "We" means ${OWNER.company}.`,
  short: () => [
    ["What we read", "With your permission, order and delivery emails in the Gmail accounts you connect. Read-only."],
    ["What we keep", "Your phone number and the order details found in those emails, not full messages or attachments."],
    ["Ads and selling", "No ads. We do not sell your data."],
    ["Your control", "Remove a mailbox or delete your account in the app, whenever you like."],
  ],
  sections: () => [
    {
      id: "collect",
      title: "What we collect",
      gist: "Only what is needed to sign you in and show your orders.",
      html: table(
        ["Data", "Why we need it", "Kept until"],
        [
          ["Phone number", "To sign you in with a one-time code", "You delete your account"],
          ["Name and email address, if you add them", "To show on your account", "You delete your account"],
          ["Connected Gmail addresses (up to three) and Google access keys, encrypted", "To read your order emails", "You remove the mailbox or delete your account"],
          ["Order details: shop, item names, amount, status, dates, order and tracking numbers, courier, tracking link, email subject lines, a short preview, and which mailbox", "To list, search and total your orders", "You remove the mailbox or delete your account"],
          ["Changes you make, such as marking an order delivered", "To keep your list correct", "You delete the order's mailbox or your account"],
          ["Sign-in sessions", "To keep you signed in", "30 days without use, sign-out, or account deletion"],
          ["Server logs, which can include your Gmail address and, when something fails, your IP address", "To run, secure and fix the service", "The logs are rotated"],
        ]
      ),
    },
    {
      id: "gmail",
      title: "Your Gmail data",
      gist: "Read-only, used for your orders and nothing else.",
      html: `<p>We ask for read-only access. When you connect Gmail, Google asks you to approve:</p>
${list([
  "<b>Read your email</b> (<code>gmail.readonly</code>), to find and read order and delivery messages.",
  "<b>Your email address and basic profile</b>, to show which mailbox is connected.",
])}
<p>We search for messages that look like order or delivery updates, read those messages and
save the order details listed above. Messages from banks and lenders that we recognise are
skipped.</p>
<p>All Orders' use and transfer to any other app of information received from Google APIs
will adhere to the <a href="${GOOGLE_POLICY}">Google API Services User Data Policy</a>,
including the Limited Use requirements.</p>
<h3>We never</h3>
${list([
  "Send, delete or change your email. Our access does not allow it.",
  "Use your Gmail data for advertising, or sell it.",
  "Use your email to train artificial intelligence or machine-learning models.",
  "Let our staff read your email, unless you ask us to for support, security requires it, or the law does.",
])}
<p>You can end our access in the app, or in your <a href="${GOOGLE_ACCESS}">Google Account permissions</a>.</p>`,
    },
    {
      id: "use",
      title: "How we use data",
      gist: "To run the app you asked for.",
      html: list([
        "Show your orders, their status and delivery dates, and your spending.",
        "Sign you in and keep your account secure.",
        "Fix faults and answer your support requests.",
        "Meet legal duties.",
      ]),
    },
    {
      id: "sharing",
      title: "Who else handles data",
      gist: "Only the companies needed to run the service.",
      html: `${table(
        ["Who", "What they get", "Why"],
        [
          ["Google", "Your sign-in approval and our requests for your order emails", "Gmail access"],
          [OWNER.hosting, "The data we store", "Runs our servers and database"],
          [OWNER.smsProvider, "Your phone number and sign-in code", "Sends the code"],
          ["Shop websites", "Your device's IP address", "The app loads some shop logos straight from them"],
        ]
      )}
<p>We may also disclose data if the law requires it, to protect people or the service, or as
part of a merger or sale of the business, with your consent where Google's policy or the law
requires it. The app contains no advertising or analytics kits.</p>`,
    },
    {
      id: "keep",
      title: "How long we keep it",
      gist: "Until you remove it.",
      html: list([
        "Removing a mailbox deletes the orders found only in that mailbox and asks Google to end our access.",
        "Deleting your account removes your data from our live systems at once.",
        "Sign-in codes expire after 5 minutes.",
        `Deleted data can remain in backups for up to ${OWNER.backupDays} days.`,
      ]),
    },
    {
      id: "security",
      title: "Security",
      gist: "Keys are encrypted or scrambled, and connections are protected.",
      html: `<p>Google access keys are encrypted. Sign-in codes and session keys are stored only
as hashes. The released app talks to our servers over an encrypted connection. No service can
promise perfect security. If a breach affects your data, we will tell you and the authorities
as the law requires.</p><p>Our servers and database are with ${OWNER.hosting}.</p>`,
    },
    {
      id: "rights",
      title: "Your rights and choices",
      gist: "See, correct, delete, or withdraw consent.",
      html: `${table(
        ["You can", "How"],
        [
          ["Delete your account", 'In the app: Account → Delete account. See <a href="/legal/delete-account">how deletion works</a>'],
          ["Withdraw consent for Gmail", `Remove the mailbox in the app, or use your <a href="${GOOGLE_ACCESS}">Google Account permissions</a>`],
          ["Get a copy or a summary of your data", `Email ${OWNER.email}`],
          ["Correct your data", `Edit it in the app where you can, or email ${OWNER.email}`],
          ["Name someone to act for you if you die or cannot act", `Email ${OWNER.email}`],
          ["Complain", `Write to our grievance officer. If we do not resolve it, you can complain to the Data Protection Board of India`],
        ]
      )}`,
    },
    {
      id: "children",
      title: "Children",
      html: `<p>All Orders is for people aged 18 or older. We do not knowingly collect data from
children. If you believe a child has an account, tell us and we will delete it.</p>`,
    },
    {
      id: "changes",
      title: "Changes to this policy",
      html: `<p>We will update the version and date above. We will tell you in the app before an
important change takes effect, and ask for your consent again where the law requires it.</p>`,
    },
    { id: "contact", title: "Contact and grievances", html: contact() },
  ],
};

const terms: LegalPage = {
  slug: "terms",
  title: "Terms of Use",
  nav: "Terms",
  lead: () =>
    `These terms are an agreement between you and ${OWNER.company} for using All Orders. By
signing in, you accept them and the <a href="/legal/privacy">Privacy Policy</a>.`,
  short: () => [
    ["What it is", "A list of your orders, built from your emails. It is not a shop, courier or bank."],
    ["Accuracy", "Details are read automatically and can be wrong. Check with the shop when it matters."],
    ["Price", "Free today. Any paid plan will be shown before you pay."],
    ["Leaving", "Delete your account in the app at any time."],
  ],
  sections: () => [
    {
      id: "service",
      title: "What All Orders does",
      gist: "It organises order information; the shop's records come first.",
      html: `<p>All Orders reads order emails from the mailboxes you connect and shows them as a list
with statuses, delivery dates and spending totals. You can also record what happened to an
order. It is not a shop, courier, bank or payment service, and it is not affiliated with the
shops whose orders it shows.</p>`,
    },
    {
      id: "account",
      title: "Your account",
      gist: "Be 18 or older and use only what is yours.",
      html: list([
        "You must be 18 or older.",
        "Connect only phone numbers and mailboxes that are yours, or that you are allowed to use.",
        "Keep your phone and sign-in codes safe, and tell us if someone else has used your account.",
      ]),
    },
    {
      id: "data",
      title: "Your data and permission",
      gist: "Your data stays yours.",
      html: `<p>You own your emails and order information. You allow us to read, store and process
it only to provide the service, as the <a href="/legal/privacy">Privacy Policy</a> describes.
That permission ends when you remove the mailbox or delete your account, apart from backups
until they expire.</p>`,
    },
    {
      id: "others",
      title: "Google, shops and couriers",
      gist: "Their own terms apply to their services.",
      html: `<p>Gmail access depends on Google and follows Google's terms. Shop and courier links
open their own services, under their terms. We do not control them and are not responsible for
what they do, change or stop.</p>`,
    },
    {
      id: "accuracy",
      title: "Accuracy",
      gist: "Treat it as a helper, not the official record.",
      html: `<p>Order details can be missing, late or wrong, and shops do not always email updates.
Check the shop or courier before relying on a status, date or amount, for example for a return
or a claim. Spending totals are for your information and are not financial or tax advice.</p>`,
    },
    {
      id: "use",
      title: "Acceptable use",
      html: `<p>Do not:</p>${list([
        "Access another person's account or mailbox without permission.",
        "Attack, overload, scrape or reverse engineer the service, except where the law allows it.",
        "Use the service for anything unlawful.",
      ])}`,
    },
    {
      id: "price",
      title: "Price",
      html: `<p>The app is currently free. If we add paid plans, we will show the price, what it
includes, renewal and refund terms before you pay.</p>`,
    },
    {
      id: "ending",
      title: "Suspending or ending use",
      gist: "You can leave at any time.",
      html: `<p>You can delete your account in the app, which also deletes your data as described in
the Privacy Policy. We may suspend or close an account that breaks these terms or puts the
service or others at risk. We will tell you why, unless the law or security prevents it.</p>`,
    },
    {
      id: "liability",
      title: "Our responsibility",
      gist: "The service is provided as it is; your legal rights remain.",
      html: `<p>The service is provided as it is, without a promise that it will always be available
or free of mistakes. To the extent the law allows, we are not responsible for indirect losses,
or for losses caused by missing or wrong order information. Nothing here limits rights you have
under consumer law, or liability that cannot legally be limited.</p>`,
    },
    {
      id: "changes",
      title: "Changes to the service or terms",
      html: `<p>We may change the service or these terms. We will tell you in the app before an
important change takes effect. If you do not agree, you can delete your account.</p>`,
    },
    {
      id: "law",
      title: "Law and disputes",
      html: `<p>These terms follow the laws of India. Courts in ${OWNER.courtsCity} have
jurisdiction, subject to your rights under consumer law. Please contact us first so we can try
to resolve a problem. If one part of these terms cannot be enforced, the rest still applies.</p>`,
    },
    { id: "contact", title: "Contact and grievances", html: contact() },
  ],
};

const deletion: LegalPage = {
  slug: "delete-account",
  title: "Delete your account",
  nav: "Delete account",
  lead: () => "How to remove your All Orders account and the data saved for it.",
  sections: () => [
    {
      id: "app",
      title: "In the app",
      gist: "The quickest way. It takes effect at once.",
      html: `<ol><li>Open All Orders and sign in.</li><li>Go to <b>Account</b>.</li>
<li>Under Legal, tap <b>Delete account</b>.</li><li>Confirm twice.</li></ol>`,
    },
    {
      id: "email",
      title: "Without the app",
      html: `<p>Email ${OWNER.email} from an address you have connected, or include your registered
phone number. We may ask you to prove the account is yours.</p>`,
    },
    {
      id: "removed",
      title: "What happens to your data",
      gist: "Your account data is deleted; your Gmail is untouched.",
      html: table(
        ["Data", "What happens"],
        [
          ["Phone sign-in, name and email", "Deleted at once"],
          ["Orders and their history", "Deleted at once"],
          ["Connected mailboxes and access keys", "Deleted at once, and we ask Google to end our access"],
          ["Sessions and sign-in codes", "Deleted at once"],
          ["Backups", `Removed within ${OWNER.backupDays} days`],
          ["Server logs", "May keep your Gmail address or IP address until they are rotated"],
          ["Your emails", "Stay in your Gmail, unchanged"],
        ]
      ),
    },
    {
      id: "mailbox",
      title: "Only want to remove one mailbox?",
      html: `<p>In the app, go to <b>Account</b>, tap the mailbox and choose <b>Remove mailbox</b>.
Orders found only there are deleted. Deleting your account cannot be undone.</p>`,
    },
    { id: "contact", title: "Contact", html: contact() },
  ],
};

export const LEGAL_PAGES: LegalPage[] = [privacy, terms, deletion];
