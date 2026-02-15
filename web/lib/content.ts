import type { BrandProfile, ContentPack, WizardData } from "@/lib/types";

export const APP_NAME = "ContentClaw";

export const landingCopy = {
  nav: [
    { label: "Features", href: "#features" },
    { label: "Use Cases", href: "#use-cases" },
    { label: "FAQ", href: "#faq" }
  ],
  announcement:
    "Now send weekly content packs to Telegram for quick team approval.",
  hero: {
    headline: "Your OpenClaw Content Agent,\nRunning in 60 Seconds",
    subhead:
      "Plan, review, and publish weekly content in one place.",
    primaryCta: { label: "Start onboarding", href: "/setup" },
    prompts: [
      "Generate 7 IG captions for my Abuja restaurant, plus 3 Reels scripts.",
      "Repurpose my podcast transcript into a 5-post startup founder series.",
      "Create a promo campaign for our weekend offer with captions and CTA variants.",
      "Write a weekly content pack for a fitness coach targeting busy professionals."
    ],
    prompt:
      "Generate 7 IG captions for my Abuja restaurant, plus 3 Reels scripts"
  },
  setupSteps: [
    {
      title: "Tell us about your business",
      body: "Add your audience, offers, and preferred writing style once.",
      detail: "No repeated instructions every week."
    },
    {
      title: "Get your weekly content plan",
      body: "Receive captions, short video scripts, and promo text in one place.",
      detail: "Everything is ready for review."
    },
    {
      title: "Review, approve, and share",
      body: "Make quick edits, approve with your team, then send or export.",
      detail: "Less back-and-forth, faster publishing."
    }
  ],
  features: [
    {
      title: "Weekly Distribution Pack",
      body: "A full weekly plan with daily post ideas and clear direction.",
      benefit: "You stop planning from scratch every Monday."
    },
    {
      title: "Brand Voice Memory",
      body: "Your preferred tone and style stay consistent across every post.",
      benefit: "Your content sounds consistent across channels."
    },
    {
      title: "Repurpose Links / Text",
      body: "Turn blogs, transcripts, and notes into social posts in minutes.",
      benefit: "One source becomes many usable assets."
    },
    {
      title: "Approval Workflow",
      body: "Review everything in one place and request changes before publishing.",
      benefit: "Fewer mistakes, cleaner team alignment."
    },
    {
      title: "Export to Google Doc",
      body: "Share your content plan as a clean document for team or client review.",
      benefit: "Delivery is client-friendly, not messy."
    },
    {
      title: "Telegram Delivery",
      body: "Send your weekly pack to Telegram so your team can review on mobile.",
      benefit: "Approvals keep moving even when you are away from your desk."
    }
  ],
  useCases: {
    small_business: {
      label: "Small Business",
      summary: "Run weekly content without hiring a full in-house content team.",
      tasks: [
        "Create seven local captions for this week with clear calls to action.",
        "Turn your product FAQ into three short video scripts.",
        "Write promo copy for weekend bundles and story posts."
      ],
      outputs: ["7 weekly captions", "3 reels scripts", "1 promo set"]
    },
    creator: {
      label: "Creator",
      summary: "Turn one long piece of content into a full week of social posts.",
      tasks: [
        "Turn a video transcript into carousel slides and thread copy.",
        "Write strong hooks that match your voice.",
        "Prepare sales and nurture posts for your next launch."
      ],
      outputs: ["Repurposed content stack", "Hook bank", "Conversion posts"]
    },
    startup: {
      label: "Startup",
      summary: "Keep your message clear while your team ships quickly.",
      tasks: [
        "Turn launch notes into a simple weekly content plan.",
        "Create thought-leadership posts for product and hiring.",
        "Write update copy for social, email, and in-app messages."
      ],
      outputs: ["Weekly content calendar", "Multi-channel updates", "Brand-consistent tone"]
    }
  },
  bottomCta: {
    headline: "Make weekly content simple and repeatable.",
    subhead:
      "Set up your business profile once, get your first weekly pack, and review it with your team.",
    button: { label: "Create my workspace", href: "/setup" }
  },
  footer: {
    tagline:
      "ContentClaw helps small teams plan, write, review, and share weekly content from one place.",
    links: [
      { label: "How it works", href: "#features" },
      { label: "Use cases", href: "#use-cases" },
      { label: "FAQ", href: "#faq" },
      { label: "Start setup", href: "/setup" }
    ],
    note: "Powered by OpenClaw for faster content creation."
  }
};

export const defaultWizardData: WizardData = {
  agent_name: "",
  agent_persona: "professional",
  custom_persona: "",
  focuses: ["weekly_packs", "repurpose", "promo_campaigns"],
  telegram_token: "",
  telegram_connected: false,
  brand: {
    business_name: "",
    niche: "",
    location: "",
    audience: [],
    tone: "professional",
    tone_custom: "",
    offers: [{ name: "", price: "" }],
    do_not_say: [],
    links: { instagram: "", website: "" }
  }
};

export const defaultBrandProfile: BrandProfile = {
  schema_version: 1,
  business_name: "Apex Kitchen",
  niche: "Casual dining",
  location: "Abuja",
  audience: ["young professionals", "families"],
  tone: "friendly",
  offers: [
    { name: "Lunch Combo", price: 12 },
    { name: "Weekend Family Box", price: 28 }
  ],
  do_not_say: ["cheap", "limited quality"],
  links: {
    instagram: "https://instagram.com/apexkitchen",
    website: "https://apexkitchen.example"
  }
};

export const mockPacks: ContentPack[] = [
  {
    schema_version: 1,
    id: "pk_001",
    week_of: "2026-02-16",
    platforms: ["instagram", "tiktok"],
    assets: {
      captions: [
        {
          day: "Monday",
          caption:
            "New week, new flavor. Start lunch with our combo platter and fresh citrus tea.",
          hashtags: ["#AbujaEats", "#LunchPlans", "#ContentClaw"]
        },
        {
          day: "Wednesday",
          caption:
            "Midweek reset: three chef picks under 20 minutes, plated and ready.",
          hashtags: ["#MidweekMeals", "#RestaurantMarketing"]
        },
        {
          day: "Friday",
          caption:
            "Weekend starts here. Family box is live and packed for four hungry people.",
          hashtags: ["#WeekendOffer", "#FoodInAbuja"]
        }
      ],
      reels_scripts: [
        {
          title: "Lunch Rush Hook",
          hook: "Need lunch in 20 minutes?",
          script:
            "Show prep to plate in 3 shots, highlight speed + freshness, end on close-up pour.",
          cta: "Comment MENU to get today’s picks"
        },
        {
          title: "Family Box Reveal",
          hook: "Dinner solved in one box.",
          script:
            "Open each section of the box, mention value stack, finish with pickup timestamp.",
          cta: "Tap link in bio to reserve tonight"
        }
      ],
      promo_copy: {
        headline: "Weekend Family Box Is Back",
        body: "One order, four meals, and zero stress. Pre-order before 5PM for priority pickup.",
        cta: "Reserve now"
      }
    },
    meta: { model: "openclaw-content-v1", generated_at: "2026-02-14T10:15:00Z" },
    status: "draft"
  },
  {
    schema_version: 1,
    id: "pk_002",
    week_of: "2026-02-09",
    platforms: ["instagram"],
    assets: {
      captions: [
        {
          day: "Tuesday",
          caption: "Our chefs just dropped three spicy specials. Swipe to choose your favorite.",
          hashtags: ["#SpicySpecial", "#FoodReels"]
        }
      ],
      reels_scripts: [
        {
          title: "Specials Teaser",
          hook: "Spice level: choose your fighter",
          script: "Pan over three dishes and add text overlays with heat levels.",
          cta: "Save this for your next order"
        }
      ],
      promo_copy: {
        headline: "Chef Specials Week",
        body: "Fresh weekly menu tested and approved by our regulars.",
        cta: "Visit us today"
      }
    },
    meta: { model: "openclaw-content-v1", generated_at: "2026-02-07T08:20:00Z" },
    status: "approved"
  }
];
