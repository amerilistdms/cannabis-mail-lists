export type ContentBlock =
  | { type: "heading"; text: string }
  | { type: "paragraph"; text: string }
  | { type: "lead"; text: string }
  | { type: "list"; items: string[] }
  | { type: "callout"; text: string }
  | { type: "image"; src: string; alt: string };

export type Post = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  seoDescription?: string;
  image: string;
  content: ContentBlock[];
};

export const posts: Post[] = [
  {
    slug: "cbd-email-list-marketing-for-wellness-brands",
    category: "CBD Email Marketing",
    title: "CBD Email List Marketing: How Wellness Brands Reach Opt-In Buyers",
    image: "/images/blog/article-hero3.jpg",
    excerpt:
      "CBD brands face the same ad-platform limits as cannabis retailers, but email still opens a direct path to wellness buyers. Learn how a targeted CBD email list helps you reach opt-in consumers without wasting spend on broad audiences.",
    seoDescription:
      "Use a CBD email list to reach opt-in wellness buyers, improve deliverability, and grow CBD brand sales with compliant, targeted email marketing.",
    content: [
      {
        type: "heading",
        text: "Why CBD Brands Need a Better Path Than Paid Social Alone",
      },
      {
        type: "paragraph",
        text: "CBD oils, gummies, topicals, and supplements sit in a gray zone for many digital ad networks. Campaigns get rejected, audiences get narrowed, and cost-per-click climbs while response rates fall. For wellness brands that already know who buys CBD, a [CBD email list](/list-options#cbd-users-list) creates a direct, measurable channel that does not depend on platform policy changes.",
      },
      {
        type: "paragraph",
        text: "Unlike interruptive ads, permission-based email reaches people who have already shown interest in CBD and alternative wellness products—so your creative spends more time in the inbox and less time fighting for attention in a feed.",
      },
      {
        type: "heading",
        text: "What Makes a CBD Email List Different From a Generic Consumer File",
      },
      {
        type: "paragraph",
        text: "A generic wellness or supplement file is not the same as a cannabis-adjacent CBD audience. Buyers who respond to CBD offers often share lifestyle, health, and purchase indicators that a broad consumer database never captures. That is why marketers who specialize in [cannabis audience data categories](/list-options) separate CBD buyers from recreational cannabis users, dispensary shoppers, and medical audiences.",
      },
      {
        type: "lead",
        text: "A strong CBD email marketing file typically lets you select:",
      },
      {
        type: "list",
        items: [
          "CBD product buyers: consumers associated with oils, capsules, edibles, topicals, and other CBD purchases.",
          "Wellness and alternative health affinity: households interested in natural remedies, recovery, sleep, and lifestyle wellness offers.",
          "Geographic cannabis markets: state, county, city, or ZIP targeting aligned with where your brand can legally sell and ship.",
          "Demographics and lifestyle filters: age, income, and interest indicators that match your best existing customers.",
          "Lookalike prospects: modeled audiences built from your current buyer file using [audience profiling and modeling](/services).",
        ],
      },
      {
        type: "image",
        src: "/images/blog/article-mid.jpg",
        alt: "CBD brand marketer reviewing opt-in email audience segments",
      },
      {
        type: "heading",
        text: "Opt-In Leads Protect Deliverability and Brand Trust",
      },
      {
        type: "paragraph",
        text: "Email performance in cannabis-adjacent categories is fragile. Filters already treat the industry with extra scrutiny, so unverified addresses and non-permissioned contacts can sink a sender reputation quickly. Opt-in email leads—contacts compiled with consent to receive offers—improve inbox placement and keep engagement metrics healthier over time.",
      },
      {
        type: "callout",
        text: "If a provider cannot explain how CBD interest was identified and whether records are permission-based, treat that file as a risk—not an opportunity.",
      },
      {
        type: "paragraph",
        text: "Understanding [how cannabis industry data gets compiled](/blog/how-cannabis-industry-data-gets-compiled) helps you ask better questions before you buy: source mix, refresh cadence, verification method, and suppression of opted-out or invalid addresses.",
      },
      {
        type: "heading",
        text: "Campaign Ideas That Convert CBD and Wellness Buyers",
      },
      {
        type: "lead",
        text: "Use your CBD email list for offers that match how these consumers actually shop:",
      },
      {
        type: "list",
        items: [
          "New product launches: introduce tinctures, sleep gummies, or topicals with education-first copy and a clear first-order incentive.",
          "Replenishment and subscription offers: remind buyers when it is time to reorder and make recurring delivery the easiest option.",
          "Seasonal wellness campaigns: align messaging with stress, recovery, travel, or holiday wellness routines.",
          "Bundle and loyalty promotions: reward repeat CBD purchasers with exclusive bundles rather than one-size-fits-all discounts.",
          "Cross-channel follow-up: support email with postal outreach when you also maintain a cannabis mailing list for the same market.",
        ],
      },
      {
        type: "heading",
        text: "Keep CBD Email Marketing Compliant and Measurable",
      },
      {
        type: "paragraph",
        text: "Compliance is part of performance. Follow state rules for CBD advertising claims, keep creative adult-focused, and include a clear unsubscribe in every send. Pair that discipline with tracking: unique promo codes, dedicated landing pages, and segment-level reporting so you know which ZIP Codes and buyer types respond.",
      },
      {
        type: "list",
        items: [
          "Start with a focused test: one state or a cluster of ZIP Codes before a national drop.",
          "Lead with value, not hype: product benefits, usage tips, and transparent offers outperform vague lifestyle copy.",
          "Suppress and refresh: remove hard bounces and unsubscribes after every campaign.",
          "Compare segments: CBD buyers vs. broader cannabis users to see which file drives lower cost per order.",
        ],
      },
      {
        type: "image",
        src: "/images/blog/article-idea.jpg",
        alt: "Planning a compliant CBD email marketing campaign",
      },
      {
        type: "heading",
        text: "When to Combine CBD Email With Other Cannabis Audiences",
      },
      {
        type: "paragraph",
        text: "Some brands sell only CBD. Others sit next to dispensary traffic, medical cannabis interest, or lifestyle cannabis consumers. In those cases, email works best when you match the offer to the segment—rather than blasting one creative to every cannabis-interested contact. A [targeted cannabis email list](/blog/how-to-reach-cannabis-consumers-with-a-targeted-cannabis-email-list) strategy keeps CBD messaging separate from recreational or medical campaigns so relevance stays high.",
      },
      {
        type: "heading",
        text: "Get Free CBD Audience Counts for Your Market",
      },
      {
        type: "paragraph",
        text: "As a division of [AmeriList](/about), Cannabis Email Lists helps CBD and wellness brands reach verified, opt-in consumers through email, postal, and custom audience solutions.",
      },
      {
        type: "paragraph",
        text: "[Request free counts today](/contact#contact-form) to see how many CBD buyers and wellness-interested households are available in your target geography.",
      },
      {
        type: "callout",
        text: "Ready to grow with permission-based CBD email marketing? Ask AmeriList for counts, selects, and campaign recommendations tailored to your brand.",
      },
    ],
  },
  {
    slug: "multichannel-cannabis-marketing-direct-mail-and-email",
    category: "Multichannel Cannabis Marketing",
    title: "Multichannel Cannabis Marketing: How Direct Mail and Email Drive Dispensary Growth",
    image: "/images/blog/multichannel-direct-mail-hero.jpg",
    excerpt:
      "Relying on a single acquisition channel makes cannabis growth unpredictable. Discover how dispensaries and CBD brands combine targeted postal mailers with opt-in email campaigns to increase response rates and bypass digital ad restrictions.",
    seoDescription:
      "Combine cannabis direct mail and opt-in email lists to boost dispensary traffic, reach CBD buyers, and outperform restricted digital ad channels.",
    content: [
      {
        type: "heading",
        text: "Why Single-Channel Cannabis Campaigns Hit a Ceiling",
      },
      {
        type: "paragraph",
        text: "Dispensaries, CBD brands, and cannabis delivery services face a unique marketing hurdle: major social and search networks restrict paid cannabis ads, and even approved digital placements suffer from rising costs and banner fatigue. Relying on one channel leaves too many qualified prospects unreached.",
      },
      {
        type: "paragraph",
        text: "That is why experienced cannabis marketers are shifting to [multichannel marketing solutions](/services) that coordinate physical direct mail with permission-based email outreach using the same verified audience file.",
      },
      {
        type: "heading",
        text: "Build Precision Around Your Trade Area and Buyer Segments",
      },
      {
        type: "paragraph",
        text: "Effective multichannel outreach starts with disciplined segmentation. Rather than blanketing an entire metro area, you can filter [cannabis audience data categories](/list-options) by geography, purchasing indicators, and lifestyle affinity.",
      },
      {
        type: "lead",
        text: "High-performing segments for dispensaries and wellness brands include:",
      },
      {
        type: "list",
        items: [
          "Local dispensary trade areas: target households within driving or delivery distance of your storefront by ZIP Code, city, or county.",
          "Active dispensary shoppers: reach consumers with retail cannabis engagement indicators for grand openings, loyalty perks, and seasonal promotions.",
          "CBD and alternative wellness buyers: connect with households already purchasing CBD oils, gummies, topicals, and supplements.",
          "Medical cannabis audiences: tailor compliant messaging for patient-focused clinics, caregivers, and medical brands.",
          "Lookalike prospect households: expand beyond your current customer list using audience profiling and modeling.",
        ],
      },
      {
        type: "heading",
        text: "How Direct Mail and Email Reinforce Each Other",
      },
      {
        type: "paragraph",
        text: "A physical postcard earns immediate visibility in the home, while a follow-up from a [targeted cannabis email list](/blog/how-to-reach-cannabis-consumers-with-a-targeted-cannabis-email-list) makes it effortless to click, browse menus, or claim an offer on mobile.",
      },
      {
        type: "callout",
        text: "When a consumer sees your brand in the mailbox and again in their inbox a few days later, recognition climbs—and acquisition costs drop.",
      },
      {
        type: "lead",
        text: "A simple three-step cadence to test in your market:",
      },
      {
        type: "list",
        items: [
          "Touch 1 (Direct Mail): drop a clean, adult-focused postcard with a dedicated QR code or first-visit promo code.",
          "Touch 2 (Opt-In Email): send a matching email offer 48 to 72 hours after mail delivery to capture immediate digital clicks.",
          "Touch 3 (Measure & Optimize): compare redemptions by ZIP Code and audience segment, then scale the top-performing neighborhoods.",
        ],
      },
      {
        type: "heading",
        text: "Why Verified Data Protects Your Marketing Budget",
      },
      {
        type: "paragraph",
        text: "Multichannel campaigns only work when postal and email records are clean, deduplicated, and current. Knowing [how cannabis industry data gets compiled](/blog/how-cannabis-industry-data-gets-compiled) helps you avoid outdated lists that waste postage and hurt email deliverability.",
      },
      {
        type: "paragraph",
        text: "With [data enhancement and audience modeling](/services), you can also append missing contact channels to your existing customer file—turning postal-only buyers into multichannel prospects.",
      },
      {
        type: "heading",
        text: "Launch Your Next Campaign With Verified Counts",
      },
      {
        type: "paragraph",
        text: "Backed by more than two decades of direct marketing expertise at [AmeriList](/about), Cannabis Email Lists helps dispensaries, CBD companies, and agencies reach verified cannabis consumers nationwide.",
      },
      {
        type: "paragraph",
        text: "[Request free counts for your market](/contact#contact-form) to see how many qualified households and opt-in email leads are available in your target area.",
      },
    ],
  },
  {
    slug: "how-to-reach-cannabis-consumers-with-a-targeted-cannabis-email-list",
    category: "Cannabis Email Marketing",
    title: "How to Reach Cannabis Consumers With a Targeted Cannabis Email List",
    image: "/images/blog/article-hero2.jpg",
    excerpt:
      "Marketing a cannabis or CBD brand isn’t like marketing most products. Many major ad platforms restrict cannabis advertising, and broad campaigns waste budget on people who will never buy.",
    content: [
      {
        type: "heading",
        text: "How to Reach Cannabis Consumers With a Targeted Cannabis Email List",
      },
      {
        type: "paragraph",
        text: "Marketing a cannabis or CBD brand isn’t like marketing most products. Many major ad platforms restrict cannabis advertising, and broad campaigns waste budget on people who will never buy. That’s why more brands are turning to a targeted cannabis email list to reach consumers directly.",
      },
      {
        type: "heading",
        text: "Why Cannabis Brands Struggle With Traditional Advertising",
      },
      {
        type: "paragraph",
        text: "Dispensaries, CBD companies and cannabis accessory brands often find their ads rejected or limited on social media and search platforms. Even when ads run, targeting options are restricted, so you can’t always reach the people most likely to respond.",
      },
      {
        type: "paragraph",
        text: "Email gives you a direct line to the consumer. With the right cannabis mailing list, your message lands in front of people who have already shown interest in cannabis, CBD or wellness products.",
      },
      {
        type: "heading",
        text: "Who You Can Reach With Cannabis Email Lists",
      },
      {
        type: "lead",
        text: "A quality cannabis email list lets you choose the audience that fits your offer:",
      },
      {
        type: "list",
        items: [
          "Cannabis users: consumers interested in cannabis products and lifestyle brands.",
          "CBD buyers: a CBD email list helps wellness and CBD brands reach people who already purchase CBD products.",
          "Dispensary shoppers: consumers who visit dispensaries, ideal for promoting new locations, deals and loyalty programs.",
          "Medical marijuana patients: an audience for brands and services focused on the medical cannabis market.",
          "Cannabis investors and enthusiasts: people following the industry, useful for cannabis businesses, events and financial offers.",
        ],
      },
      {
        type: "image",
        src: "/images/blog/article-mid.jpg",
        alt: "Marketer reviewing cannabis audience targeting data on a laptop",
      },
      {
        type: "heading",
        text: "Opt-In Email Leads Get Better Results",
      },
      {
        type: "paragraph",
        text: "Not all email lists are equal. Opt-in email leads come from consumers who have agreed to receive offers, which means better deliverability and stronger engagement. Sending to verified contacts also protects your sender reputation, so more of your emails reach the inbox instead of spam.",
      },
      {
        type: "heading",
        text: "Tips for a Successful Cannabis Email Campaign",
      },
      {
        type: "list",
        items: [
          "Choose a focused audience. A campaign to dispensary shoppers in a specific state will outperform a broad national send.",
          "Lead with value. Discounts, new product launches and educational content work well with cannabis consumers.",
          "Keep it compliant. Follow your state’s cannabis advertising rules and include a clear unsubscribe option in every email.",
          "Test and track. Watch opens, clicks and conversions, and adjust your subject lines and offers based on the results.",
        ],
      },
      {
        type: "image",
        src: "/images/blog/article-idea.jpg",
        alt: "Creative cannabis campaign planning and ideas graphic",
      },
      {
        type: "heading",
        text: "Combine Email With Direct Mail",
      },
      {
        type: "paragraph",
        text: "For even better response rates, pair your email campaign with cannabis direct mail. A postcard followed by an email reinforces your message and gives consumers two chances to respond.",
      },
      {
        type: "heading",
        text: "Get Started Today",
      },
      {
        type: "paragraph",
        text: "Cannabis Email Lists helps cannabis and CBD brands reach the right consumers with targeted, opt-in data. Request your free counts today to see how many cannabis consumers you can reach in your market.",
      },
      {
        type: "callout",
        text: "Ready to reach qualified cannabis consumers? Contact AmeriList for free counts, pricing options, and campaign recommendations.",
      },
    ],
  },
  {
    slug: "how-cannabis-industry-data-gets-compiled",
    category: "Cannabis Industry Data",
    title: "How Cannabis Industry Data Gets Compiled",
    image: "/images/blog/article-hero.jpg",
    excerpt:
      "If you're buying a cannabis email list, the first question worth asking is where the records came from. Most providers answer it vaguely, and the answer matters more in this industry than in almost any other.",
    content: [
      {
        type: "heading",
        text: "How Cannabis Industry Data Is Compiled",
      },
      {
        type: "paragraph",
        text: "If you're buying a cannabis email list, the first question worth asking is where the records came from. Most providers answer it vaguely, and the answer matters more in this industry than in almost any other.",
      },
      {
        type: "paragraph",
        text: "Cannabis is federally illegal and state-regulated, which means the usual data sources either don't apply or apply unevenly. A national consumer database that works fine for retail or insurance doesn't map cleanly onto an industry where legal status, licensing structure, and public record availability change at every state line.",
      },
      {
        type: "paragraph",
        text: "So here is how cannabis industry data actually gets compiled, source by source, and what each one is worth.",
      },
      {
        type: "heading",
        text: "State License Registries",
      },
      {
        type: "paragraph",
        text: "This is the foundation of most legitimate cannabis B2B data.",
      },
      {
        type: "paragraph",
        text: "Every state with a legal market licenses its operators, and most publish those licenses as public record. That gives you a verified list of who is legally operating, what they're licensed to do, and where.",
      },
      {
        type: "lead",
        text: "Cannabis license data typically breaks down by type:",
      },
      {
        type: "list",
        items: [
          "Cultivation",
          "Manufacturing and processing",
          "Distribution",
          "Retail and dispensary",
          "Testing laboratories",
          "Delivery services",
          "Microbusiness",
        ],
      },
      {
        type: "paragraph",
        text: "The value is that it's authoritative. A licensed dispensary in Colorado is a licensed dispensary — not an inference from a website scrape or a directory listing that went stale three years ago.",
      },
      {
        type: "callout",
        text: "The limitation is that license registries give you the business, not the person. Most publish a business name, address, license number, and status. Some include a contact name. Very few include an email address.",
      },
      {
        type: "paragraph",
        text: "Turning a registry into a usable dispensary email list requires a second step, and that's where compilation quality diverges sharply between providers.",
      },
      {
        type: "heading",
        text: "Business Registration and Corporate Filings",
      },
      {
        type: "paragraph",
        text: "Secretary of State filings add the corporate layer that license data omits: registered agents, officers, formation dates, and parent company relationships.",
      },
      {
        type: "paragraph",
        text: "That matters in cannabis specifically because of how ownership is structured. Multi-state operators frequently hold licenses under separate LLCs in each state, and a license registry alone won't reveal that fourteen entities report to the same corporate parent. Corporate filings connect them.",
      },
      {
        type: "paragraph",
        text: "For anyone selling into MSOs rather than independents, this is where the targeting actually happens.",
      },
      {
        type: "image",
        src: "/images/blog/article-mid.jpg",
        alt: "Hands typing on a laptop with data overlays",
      },
      {
        type: "heading",
        text: "Trade Shows and Industry Events",
      },
      {
        type: "paragraph",
        text: "Cannabis has an unusually dense event calendar — MJBizCon, Hall of Flowers, regional expos, cultivation conferences. Attendee and exhibitor data from these events is a common source for cannabis business leads.",
      },
      {
        type: "paragraph",
        text: "Quality varies enormously. Exhibitor lists are usually reliable and often published openly. Attendee data is a different matter: it depends on what the registrant consented to, whether the organizer licenses it, and how it was collected. Some is properly permissioned. Some isn't, and gets resold several times before reaching an end buyer.",
      },
      {
        type: "callout",
        text: "Ask directly whether event-sourced records came with distribution rights attached.",
      },
      {
        type: "heading",
        text: "Industry Publications and Subscriptions",
      },
      {
        type: "paragraph",
        text: "Trade publications, newsletters, and research subscriptions generate opt-in data from people who work in the sector and identified themselves as such.",
      },
      {
        type: "paragraph",
        text: "This is generally the highest-intent source in a cannabis industry database. Someone who subscribed to a cultivation trade journal has told you their role, their interests, and their willingness to receive email — three things a scraped record can never confirm.",
      },
      {
        type: "paragraph",
        text: "The tradeoff is volume. Subscription-sourced data is smaller than compiled data and skews toward the segment of the industry that reads trade press.",
      },
      {
        type: "heading",
        text: "Company Websites and Directories",
      },
      {
        type: "paragraph",
        text: "Web-sourced data fills gaps that public records leave open — contact names, direct emails, role titles, company size indicators.",
      },
      {
        type: "paragraph",
        text: "It's also where quality problems concentrate. Scraped data has no verification behind it and decays quickly. In an industry with cannabis's turnover, it decays faster than most: businesses close, licenses lapse, and staff move between operators constantly.",
      },
      {
        type: "callout",
        text: "A provider using web sources should be running verification on top of them. One using web sources as the verification is selling you guesses.",
      },
      {
        type: "image",
        src: "/images/blog/article-idea.jpg",
        alt: "Data, analysis, and idea neon graphic",
      },
      {
        type: "heading",
        text: "Consumer Data: A Separate Question Entirely",
      },
      {
        type: "paragraph",
        text: "Everything above concerns B2B — reaching businesses in the cannabis supply chain.",
      },
      {
        type: "paragraph",
        text: "Consumer cannabis data is a different category with different problems. Sources include survey and questionnaire responses, purchase-behavior modelling, lifestyle and interest indicators, and loyalty programme data where dispensaries have licensed it.",
      },
      {
        type: "lead",
        text: "Two things to understand:",
      },
      {
        type: "list",
        items: [
          "Much of it is inferred rather than confirmed — a \"cannabis consumer\" flag frequently comes from modelling rather than a direct statement of use.",
          "The regulatory picture around marketing to cannabis consumers is considerably tighter than around B2B, with age-verification requirements and state-specific advertising restrictions that vary widely.",
        ],
      },
      {
        type: "paragraph",
        text: "If someone offers you a consumer cannabis file, ask specifically how the cannabis affinity was determined.",
      },
      {
        type: "heading",
        text: "What Happens After Compilation",
      },
      {
        type: "paragraph",
        text: "Raw compiled data isn't a usable cannabis mailing list. The processing between compilation and delivery is what separates providers.",
      },
      {
        type: "lead",
        text: "Deduplication across sources.",
      },
      {
        type: "paragraph",
        text: "The same dispensary appears in a license registry, a trade show exhibitor list, and three directories. Merging those into one record without losing detail is non-trivial.",
      },
      {
        type: "lead",
        text: "License status verification.",
      },
      {
        type: "paragraph",
        text: "Cannabis businesses lose licenses, get suspended, and close at higher rates than most industries. A record valid at compilation may not be valid at delivery.",
      },
      {
        type: "lead",
        text: "Email verification.",
      },
      {
        type: "paragraph",
        text: "Confirming addresses are deliverable before the file ships, rather than letting your bounce rate discover it afterward. This is what separates verified cannabis contacts from a name dump.",
      },
      {
        type: "lead",
        text: "Suppression.",
      },
      {
        type: "paragraph",
        text: "Removing addresses that have opted out, complained, or been flagged.",
      },
      {
        type: "lead",
        text: "Enhancement.",
      },
      {
        type: "paragraph",
        text: "Appending firmographics — employee count, revenue estimate, license type, years operating — that make real targeting possible.",
      },
      {
        type: "heading",
        text: "What to Ask Your Provider",
      },
      {
        type: "lead",
        text: "Before you buy a cannabis email list, ask:",
      },
      {
        type: "list",
        items: [
          "Which sources make up this file, and in what proportion?",
          "How recently was license status verified?",
          "Are email addresses verified, and by what method?",
          "How often is the file refreshed?",
          "What suppression is applied?",
          "Can I select by license type, state, and business size?",
          "What are the usage terms?",
        ],
      },
      {
        type: "paragraph",
        text: "A provider who compiled the data themselves answers these easily. One reselling a file they bought often can't.",
      },
      {
        type: "heading",
        text: "Why It Matters More in Cannabis",
      },
      {
        type: "paragraph",
        text: "In most industries, poor data costs you response rate. In cannabis it costs more than that.",
      },
      {
        type: "paragraph",
        text: "The regulatory environment is unforgiving, the platforms are restrictive, and sending to bad addresses in an industry already treated with suspicion by filtering systems compounds quickly. Cannabis senders start from a harder position on deliverability than most, and a poorly compiled list makes that worse rather than better.",
      },
      {
        type: "callout",
        text: "Knowing where your data came from isn't due diligence for its own sake. It's the difference between a campaign that reaches licensed operators who can actually buy from you, and one that quietly burns your sending reputation on addresses that stopped being real two years ago.",
      },
      {
        type: "paragraph",
        text: "Whether you're looking for cannabis consumer email lists, marijuana mailing lists, CBD buyer audiences, or custom audience targeting solutions, our team is here to help. Contact AmeriList today!",
      },
    ],
  },
];

export function getPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
