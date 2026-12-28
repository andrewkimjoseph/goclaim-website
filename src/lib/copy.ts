import { isPublicGoClaimPeriod } from "@/lib/goClaimSchedule";

export const APP_URL = "https://app.goclaim.xyz";
export const OPEN_GOCLAIM_LABEL = "Open GoClaim";
export const VIEW_STATS_LABEL = "View stats";
export const READ_FAQS_LABEL = "Read FAQs";
export const ACCOUNT_CREATION_PAUSED_NOTE =
  "GoClaim is not registering new accounts at the moment. Existing accounts are unaffected.";
export const PUBLIC_GOCLAIMS_END_NOTE = "Public GoClaims end after 31 December 2026.";
export const PUBLIC_GOCLAIMS_STOPPED_NOTE = "Public GoClaims stopped after 31 December 2026.";

export const HERO_TAGLINE = "Your UBI, on autopilot.";

export function getHeroSubtitle(now: Date = new Date()): string {
  if (isPublicGoClaimPeriod(now)) {
    return `GoClaim claims GoodDollar daily and sends G$ straight to your wallet. ${PUBLIC_GOCLAIMS_END_NOTE}`;
  }
  return PUBLIC_GOCLAIMS_STOPPED_NOTE;
}

export const ABOUT_SUBTITLE = "Autopilot GoodDollar UBI for verified humans on Celo.";

export function getAboutBlurb(now: Date = new Date()): string {
  if (isPublicGoClaimPeriod(now)) {
    return `GoClaim is a decentralized app that claims your daily GoodDollar UBI for you. After a one-time setup, a smart account runs in the background — no daily check-ins needed. ${PUBLIC_GOCLAIMS_END_NOTE}`;
  }
  return `GoClaim claimed daily GoodDollar UBI for verified humans on Celo. ${PUBLIC_GOCLAIMS_STOPPED_NOTE}`;
}

export function getSteps(now: Date = new Date()) {
  return [
    { title: "Connect", description: "Connect the wallet where you receive GoodDollar." },
    {
      title: "Link",
      description: "One quick approval links your GoClaim smart account to GoodDollar.",
    },
    {
      title: "Earn",
      description: isPublicGoClaimPeriod(now)
        ? `G$ is claimed daily and sent to your wallet automatically. ${PUBLIC_GOCLAIMS_END_NOTE}`
        : PUBLIC_GOCLAIMS_STOPPED_NOTE,
    },
  ] as const;
}

export function getWhyGoClaim(now: Date = new Date()) {
  if (isPublicGoClaimPeriod(now)) {
    return [
      {
        title: "Set it once",
        description: "A one-time GoodDollar link, then nothing to remember.",
      },
      {
        title: "Daily at 12:00 UTC",
        description: `Claims run every day through 31 December 2026 and land in your wallet right after.`,
      },
      {
        title: "Your wallet, your G$",
        description: "G$ goes straight to the verified wallet you connected.",
      },
    ] as const;
  }

  return [
    { title: "Set it once", description: "A one-time GoodDollar link, then nothing to remember." },
    { title: "Claims stopped", description: PUBLIC_GOCLAIMS_STOPPED_NOTE },
    {
      title: "Your wallet, your G$",
      description: "G$ goes straight to the verified wallet you connected.",
    },
  ] as const;
}

export const TRUST_TITLE = "Your wallet stays yours";
export const TRUST_BLURB =
  "You sign in with a free message and approve one on-chain link. GoClaim operates a dedicated smart account that claims on your behalf — agent keys are encrypted at rest.";

export const BUILT_WITH = [
  {
    name: "Celo",
    href: "https://celo.org",
    description: "Fast, low-cost blockchain for real-world payments",
  },
  {
    name: "GoodDollar",
    href: "https://gooddollar.org",
    description: "Verified-human UBI and identity on Celo",
  },
  {
    name: "ERC-4337 smart accounts",
    description: "Gas-efficient automated claiming",
  },
] as const;

export type FaqEntry = { q: string; a: string };

const ACCOUNT_CREATION_FAQ_Q = "Can I create a new GoClaim account?";
const SETUP_FAQ_Q = "How does setup work?";

function getBaseFaqs(now: Date): FaqEntry[] {
  const publicClaimsOpen = isPublicGoClaimPeriod(now);

  return [
    {
      q: "What is GoClaim?",
      a: publicClaimsOpen
        ? `GoClaim claims your daily GoodDollar UBI and sends G$ to your wallet automatically. ${PUBLIC_GOCLAIMS_END_NOTE}`
        : `${PUBLIC_GOCLAIMS_STOPPED_NOTE} You can still open GoClaim to view your claim history.`,
    },
    {
      q: "Who can use it?",
      a: "Anyone with a GoodDollar-verified root wallet on Celo. Linked wallets won't work.",
    },
    {
      q: "How does setup work?",
      a: "Connect your wallet, sign in, then link your GoClaim smart account to GoodDollar once.",
    },
    {
      q: "When are claims made?",
      a: publicClaimsOpen
        ? "Every day at 12:00 PM UTC through 31 December 2026. G$ is sent to your wallet right after each claim."
        : PUBLIC_GOCLAIMS_STOPPED_NOTE,
    },
    {
      q: "Where does my G$ go?",
      a: "Straight to the root wallet you connected — where you receive GoodDollar.",
    },
    {
      q: "What is the smart account?",
      a: "A GoClaim-managed account on Celo that claims UBI on your behalf after one GoodDollar approval.",
    },
    {
      q: "Do I need to come back every day?",
      a: publicClaimsOpen
        ? "No. After setup, GoClaim handles daily claims automatically through 31 December 2026."
        : "Public GoClaims have stopped. Open GoClaim anytime to see your claim history.",
    },
    {
      q: "Is sign-in free?",
      a: "Yes. Sign-in uses a free wallet message. You only pay gas for the one-time GoodDollar link.",
    },
  ];
}

export function getFaqs(accountCreationEnabled: boolean, now: Date = new Date()): FaqEntry[] {
  const accountCreationFaq: FaqEntry = {
    q: ACCOUNT_CREATION_FAQ_Q,
    a: accountCreationEnabled
      ? "Yes. Connect your GoodDollar-verified root wallet on Celo, sign in, and complete the one-time setup."
      : `${ACCOUNT_CREATION_PAUSED_NOTE} You can still sign in and finish setup if you already have a GoClaim account.`,
  };

  const faqs = getBaseFaqs(now).map((faq) => {
    if (faq.q === SETUP_FAQ_Q && !accountCreationEnabled) {
      return {
        ...faq,
        a: "If you already have a GoClaim account: connect your wallet, sign in, then link your GoClaim smart account to GoodDollar once. New account registration is paused at the moment.",
      };
    }
    return faq;
  });

  const whoCanUseIndex = faqs.findIndex((faq) => faq.q === "Who can use it?");
  faqs.splice(whoCanUseIndex + 1, 0, accountCreationFaq);
  return faqs;
}
