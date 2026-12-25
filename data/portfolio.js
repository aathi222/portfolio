/**
 * Portfolio Content — Aathidyavarman R
 * Light-theme editorial portfolio:
 * - Primary focus: Curated Top 7 In-Site UI/UX Case Studies & 6 Live Websites
 * - Separated secondary section: Brand Identity & Logo Work (with PDFs)
 */

export const PORTFOLIO_DATA = {
  profile: {
    name: "Aathidyavarman R",
    initials: "AR",
    role: "UI/UX & Web Designer",
    experienceYears: "Nearly 5 Years",
    availability: "",
    headline: "Turning ideas into meaningful digital experiences.",
    subheadline:
      "UI/UX & Web Designer with nearly 5 years of experience crafting user-centric interfaces, scalable Figma design systems, and live conversion-focused websites.",
    email: "aathivarman4@gmail.com",
    behanceUrl: "https://www.behance.net/aathidyavarman",
  },

  /**
   * 01. CURATED TOP 7 — Full In-Site UI/UX Case Studies
   * Categories: "Web UI/UX" | "SaaS" | "Mobile App"
   */
  uiuxCaseStudies: [
    {
      id: "preventing-heritage-home",
      slug: "preventing-heritage-home",
      title: "Preventing Heritage Home — Estate Care Web Experience",
      category: "Web UI/UX",
      role: "Lead UI/UX & Web Designer",
      scope: "UX Strategy · Visual Direction · Responsive Web UI",
      summary:
        "Editorial estate-care web platform designed to help heritage bungalow owners explore maintenance plans, track site inspections, and schedule property audits.",
      inBriefHeadline: "One calm digital destination for remote heritage estate care.",
      problem:
        "Heritage bungalow owners—often living remotely from their hill-station properties—struggled to evaluate maintenance retainers or trust remote inspection workflows from scattered brochures.",
      painPoints: [
        "Lack of transparent inspection tracking and proof of on-site maintenance.",
        "Dense, non-digital service descriptions that failed to build immediate owner confidence.",
        "No clear online path to request an initial site audit or compare care tiers.",
      ],
      principles: [
        {
          title: "Trust above the fold",
          subtitle: "Proof before pitch",
          detail: "Owners see verified estate metrics (50+ Heritage Estates, 100% On-Time Care, 0 Damage Guarantee) before reading service tiers.",
        },
        {
          title: "Visual proof of care",
          subtitle: "Geotagged transparency",
          detail: "Live photo inspection cues replace vague promises with tangible evidence of ongoing property stewardship.",
        },
        {
          title: "Dual-speed entry",
          subtitle: "Browse or book",
          detail: "Visitors can either explore maintenance plans at their own pace or jump straight into scheduling a site audit.",
        },
      ],
      uxApproach:
        "Structured the page around immediate emotional resonance and trust signals—pairing atmospheric property imagery with crisp trust metrics and dual primary actions.",
      architectureSteps: [
        {
          step: "01. Map owner concerns",
          detail: "Identified seasonal monsoon damage, remote anxiety, and unclear retainers as the top barriers for heritage property owners.",
        },
        {
          step: "02. Frame hero & trust strip",
          detail: "Placed clear value proposition, estate-care badge, and dual CTAs ('Explore Services' & 'Schedule Site Audit') above the fold.",
        },
        {
          step: "03. Design inspection proof",
          detail: "Introduced geotagged live inspection cards to visually verify maintenance checks in misty hill conditions.",
        },
        {
          step: "04. Streamline audit funnel",
          detail: "Reduced service comparison and site-audit booking into a clean, guided inquiry experience.",
        },
      ],
      solution:
        "Crafted a high-contrast desktop and mobile web interface with warm action highlights against calm misty photography, clear service cards, and a transparent process timeline.",
      impact: [
        "Clear service discovery",
        "Guided site audit booking",
        "High-trust visual hierarchy",
      ],
      outcomesDetail: [
        "Unified scattered estate-care offerings into one scannable web journey.",
        "Elevated owner confidence with geotagged inspection storytelling and measurable guarantees.",
        "Delivered responsive desktop and mobile breakpoints ready for production build.",
      ],
      reflection:
        "When designing for high-value remote services, reassurance is the product. Putting real proof—live site photos and clear guarantees—at the center of the layout removes hesitation faster than any marketing copy.",
      deliverables: ["UX Strategy", "Information Architecture", "Visual Direction", "Responsive Web UI", "Interactive Prototype"],
      toolsUsed: ["Figma", "Photoshop", "Prototyping"],
      image: "/assets/behance/preventing-heritage-home-website-uiux-design.webp",
      behanceUrl: "https://www.behance.net/gallery/258781629/Preventing-Heritage-Home-Website-UIUX-Design",
    },
    {
      id: "healthhub",
      slug: "healthhub",
      title: "HealthHub — Online Doctor Consultation & Booking",
      category: "Web UI/UX",
      role: "Product & UI/UX Designer",
      scope: "Web & Mobile UX · Booking Engine · Telehealth · Real-Time Admin",
      summary:
        "Connected healthcare booking experience for Dr. Anita Ramesh (25+ years experience, 20k+ patients)—unifying patient discovery, multi-hospital appointment scheduling, real-time doctor availability controls, and automated Google Meet links across desktop and mobile.",
      inBriefHeadline: "Care that fits her calendar, and yours—bridging patient booking and real-time doctor control.",
      problem:
        "Consulting across multiple hospitals (Kauvery Hospital and Apollo Clinic) alongside remote teleconsultations meant every appointment previously began with manual WhatsApp threads ('Is Wednesday free?') and callbacks taking up to 9 hours. The doctor needed a unified product to manage slots across locations without clashes, while patients needed transparent self-serve booking.",
      painPoints: [
        "Patients couldn't discover live open slots online, forcing phone tag and long callback waits.",
        "Managing multiple hospital timetables alongside online consults in one diary invited clashes.",
        "Doctors lacked an independent real-time tool to update slots, mark leave, and auto-send Google Meet links.",
      ],
      principles: [
        {
          title: "Four-layer progressive flow",
          subtitle: "Mode, Day, Time, Commit",
          detail: "The booking popup mirrors how patients decide: pick Online Consult or Doctor Visit, scan a 7-day strip, choose Morning/Afternoon/Evening slots, and see the fee upfront.",
        },
        {
          title: "Doctor-controlled availability",
          subtitle: "Real-time venue & leave rules",
          detail: "Doctors independently add time slots or block dates per hospital or across all venues—changes sync live to the patient booking view so booked or blocked slots disappear instantly.",
        },
        {
          title: "Zero-touch telehealth",
          subtitle: "Automated Google Meet links",
          detail: "Confirmed online bookings automatically create Google Calendar conferenceData links with instant confirmation emails sent to both patient and doctor.",
        },
      ],
      uxApproach:
        "Connected both sides of care into one dual-sided product: mapping a 7-stage booking journey for patients and remote families while giving the doctor independent, rule-driven availability controls that reflect immediately across desktop and mobile.",
      architectureSteps: [
        {
          step: "01. Seamless doctor discovery",
          detail: "Surfaced Dr. Anita Ramesh's 25+ years experience, 20k+ patients treated, hospital venues, and direct Online / In-Clinic booking actions right upfront.",
        },
        {
          step: "02. Simplified appointment booking",
          detail: "Built a calm 4-layer booking window (Mode -> 7-day strip -> Morning/Afternoon/Evening slots -> Upfront fee) reachable from any page in 3 steps.",
        },
        {
          step: "03. Doctor-controlled availability",
          detail: "Designed real-time /admin/timeslots and /admin/blocking tools so the doctor can update venue hours and mark unavailable dates with instant live sync.",
        },
        {
          step: "04. Consistent cross-device flow",
          detail: "Unified desktop and mobile ergonomics with automated Google Meet link generation and email notifications for both patient and doctor.",
        },
      ],
      solution:
        "Delivered a connected healthcare platform (dranitaramesh.com) balancing calm clinical credibility and thumb-friendly mobile booking on the patient side with real-time slot governance, automated Google Meet generation, and a planned AI support assistant on the clinic side.",
      impact: [
        "3 steps from Book to booked",
        "Real-time doctor slot control",
        "0 Meet links sent by hand",
      ],
      outcomesDetail: [
        "For Patients: Easier doctor credential discovery, transparent real-time slot availability, and hassle-free 3-step self-serve booking without 9-hour callbacks.",
        "For Doctors: Full independent control to manage schedules, auto-group sessions, and block venue dates in real time without hospital clashes.",
        "Across Desktop & Mobile: Consistent responsive experience with automated Google Meet link creation and instant confirmation alerts on both sides.",
      ],
      reflection:
        "Healthcare products succeed when both sides win clarity. Patients don't think in hospital rosters—they think 'when can I see her?'—while doctors need effortless control to keep those slots accurate in real time.",
      deliverables: ["Web & Mobile UX", "Doctor Discovery", "4-Layer Booking Flow", "Real-Time Admin Portal", "Telehealth Integration"],
      toolsUsed: ["Figma", "Interactive Prototyping", "UX Research"],
      image: "/assets/case-studies/healthhub/cover.webp",
      gallery: [
        {
          src: "/assets/case-studies/healthhub/context.webp",
          caption: "01 · Multi-venue context: Online Consults, Kauvery Hospital & Apollo Clinic",
        },
        {
          src: "/assets/case-studies/healthhub/challenge.webp",
          caption: "02 · The Challenge: replacing 9-hour manual WhatsApp coordination threads",
        },
        {
          src: "/assets/case-studies/healthhub/journey.webp",
          caption: "03 · Remote family journey map from discovery to Google Meet consultation",
        },
        {
          src: "/assets/case-studies/healthhub/booking-anatomy.webp",
          caption: "04 · Anatomy of the 4-layer booking window: Mode, Day, Time & Commit",
        },
        {
          src: "/assets/case-studies/healthhub/telehealth.webp",
          caption: "05 · Automated Google Calendar & hangoutsMeet link pipeline upon payment",
        },
        {
          src: "/assets/case-studies/healthhub/admin-scheduling.webp",
          caption: "06 · Clinic admin system for rule-based time slots & scoped venue blocking",
        },
        {
          src: "/assets/case-studies/healthhub/assistant.webp",
          caption: "07 · Future AI assistant concept answering clinic fees & venue timings live",
        },
      ],
      behanceUrl: "https://www.behance.net/gallery/258025283/HealthHub-Online-Doctor-Consultation-Booking",
    },
    {
      id: "belme-saas",
      slug: "belme-saas",
      title: "Belme — SaaS Team Communication Platform",
      category: "SaaS",
      role: "Product & UI/UX Designer",
      scope: "SaaS Product Design · Interactive Prototypes · Usability Testing",
      summary:
        "Unified cross-platform SaaS workspace combining team chat, smart call controls, calendar scheduling, and work-hour rules into one coherent interface.",
      inBriefHeadline: "Chat, calls, and scheduling—governed without context switching.",
      problem:
        "Small teams lacked a unified communication platform for chat, calls, and scheduling—forcing constant app switching across messaging, calendars, and missed-call follow-ups.",
      painPoints: [
        "Fragmented communication across separate messaging, calling, and calendar tools.",
        "Complex call-forwarding and silent-hour rules buried inside technical menus.",
        "Difficulty managing office hours, automated SMS replies, and team group updates cleanly.",
      ],
      principles: [
        {
          title: "One persistent rail",
          subtitle: "Predictable core navigation",
          detail: "Home, Chat, Calendar, and Contacts remain anchored in a compact cyan left rail so switching contexts takes one click.",
        },
        {
          title: "Plain-language rules",
          subtitle: "Human-readable telephony controls",
          detail: "Silent Call ring delays, Auto Sleep, Caller Popup, and Work Hours explain their exact behavior inline right below each switch.",
        },
        {
          title: "Validate before build",
          subtitle: "Prototype-driven MVP scope",
          detail: "Interactive prototypes allowed teams to test live chat, group threads, and call rules before engineering commitment.",
        },
      ],
      uxApproach:
        "Conducted user interviews and observation studies across small teams first, then structured the workspace around a persistent left navigation rail unifying Chats, Call Logs, Events, V-Card sharing, and plain-English Belme Settings.",
      architectureSteps: [
        {
          step: "01. Interview & empathize with teams",
          detail: "Captured workflow pain points around juggling work hours, client follow-up calls, and group messaging threads.",
        },
        {
          step: "02. Map information architecture",
          detail: "Consolidated Contacts, Direct Chat, Group Channels, Events/Calendar, and Settings under one scalable SaaS hierarchy.",
        },
        {
          step: "03. Simplify Smart Call & Work Hours",
          detail: "Turned complex Silent Call timers, Auto Sleep, Caller Popups, and weekday schedules into scannable toggle cards.",
        },
        {
          step: "04. Deliver full web & settings UI",
          detail: "Designed complete end-to-end screens including onboarding, call activity dashboard, group info drawers, and automated reply templates.",
        },
      ],
      solution:
        "Delivered a high-clarity SaaS communication workspace pairing crisp cyan-blue brand accents with modular preference controls, unified call-and-chat panels, and lightweight event scheduling.",
      impact: [
        "Defined MVP via prototypes",
        "Reduced task-flow friction",
        "Cross-platform SaaS UI",
      ],
      outcomesDetail: [
        "Consolidated scattered team messaging, call tracking, and scheduling into one cohesive web workspace.",
        "Simplified technical call-handling rules (Silent Call rings, Auto Sleep, Office Time) into self-explanatory toggles.",
        "Established consistent component patterns across chat threads, group drawers, contact sync, and working-hour settings.",
      ],
      reflection:
        "SaaS productivity tools succeed when power controls feel effortless. Explaining what each toggle does directly under the switch removed setup confusion and sharpened the product's MVP.",
      deliverables: ["User Research", "Information Architecture", "SaaS Web UI", "Settings & Call Rules", "Interactive Prototypes"],
      toolsUsed: ["Figma", "Interactive Prototyping", "Usability Testing"],
      image: "/assets/case-studies/belme-saas/chat-hero.webp",
      gallery: [
        {
          src: "/assets/case-studies/belme-saas/dashboard-calls.webp",
          caption: "01 · Unified Home workspace combining incoming call activity with live conversation pane",
        },
        {
          src: "/assets/case-studies/belme-saas/group-chat.webp",
          caption: "02 · Three-pane Group Chat workspace with member roles & shared media summary",
        },
        {
          src: "/assets/case-studies/belme-saas/settings-laptop.webp",
          caption: "03 · Belme Settings: Silent Call ring delay, Auto Sleep & Caller Popup controls",
        },
        {
          src: "/assets/case-studies/belme-saas/working-hours.webp",
          caption: "04 · Day-by-day Work Hours rules & automated message response scheduling",
        },
        {
          src: "/assets/case-studies/belme-saas/events-list.webp",
          caption: "05 · Integrated Events & appointment list inside the unified SaaS shell",
        },
      ],
      behanceUrl: "https://www.behance.net/gallery/231223605/SaaS-Communication-Platform",
    },
    {
      id: "style-spot-app",
      slug: "style-spot-app",
      title: "Style Spot — Dress Rental Mobile App UX",
      category: "Mobile App",
      role: "Product & Mobile UI/UX Designer",
      scope: "UX Research · User Personas · Journey Map · Mobile UI Design",
      summary:
        "Occasion-wear dress rental mobile concept enabling users to discover curated Bridal, Party, Formal, and Ethnic outfits, verify fit confidently, and schedule doorstep rental dates cleanly.",
      inBriefHeadline: "Luxury occasion outfits accessible without full retail purchase or closet clutter.",
      problem:
        "Shoppers attending weddings, galas, and formal events often spend heavily on outfits worn only once—while facing limited size confidence, unclear garment quality standards, and inflexible rental workflows.",
      painPoints: [
        "High cost of purchasing occasion-specific dresses worn for a single event.",
        "Uncertainty around accurate sizing, true garment fit, and cleaning hygiene before ordering.",
        "Fragmented browsing and confusing multi-day rental calendar pickers on mobile.",
      ],
      principles: [
        {
          title: "Occasion-led discovery",
          subtitle: "Bridal, Party, Formal & Ethnic",
          detail: "Category pills and curated spotlight banners (like Tuxedos & Bridal edits) align directly with how shoppers think about upcoming events.",
        },
        {
          title: "Transparent sizing & hygiene",
          subtitle: "Confidence before checkout",
          detail: "Clear size availability, close-up fabric detail, and cleanliness/quality assurance cues remove rental hesitation.",
        },
        {
          title: "Guided rental calendar",
          subtitle: "Clear date & return scheduling",
          detail: "A dedicated Schedule screen connects Bag selection directly to delivery timing, address verification, and return expectations.",
        },
      ],
      uxApproach:
        "Applied a four-stage UX framework (Empathize, Define, Ideate, Design)—interviewing event-goers to build 3 personas (Sarah, Alex, Maya), empathy maps, and an 8-stage rental journey map before designing the teal-accented UI in Avenir typography.",
      architectureSteps: [
        {
          step: "01. Empathize via questionnaire",
          detail: "Uncovered 4 key insights: occasion-driven demand, desire for wide variety, strict sizing confidence, and spotless garment cleanliness.",
        },
        {
          step: "02. Define 3 user personas",
          detail: "Synthesized needs across Sarah (Marketing Associate), Alex (University Student), and Maya (Homemaker) into an end-to-end 8-step Journey Map.",
        },
        {
          step: "03. Architect end-to-end user flow",
          detail: "Mapped onboarding -> category catalog -> outfit detail & sizing -> rental bag -> date scheduler -> address & payment.",
        },
        {
          step: "04. Craft teal editorial mobile UI",
          detail: "Designed the Splash, Onboarding, Home Catalog, Product Detail, Bag, Schedule, Address, and Payment screens with #008080 teal accents.",
        },
      ],
      solution:
        "Delivered a refined editorial fashion-rental mobile UI balancing clean #F1F1F1 light surfaces and #0D0D0D high-contrast typography with signature #008080 teal CTAs and a seamless 8-screen booking flow.",
      impact: [
        "Validated 8-stage rental flow",
        "Research-backed 3 personas",
        "Complete design & style guide",
      ],
      outcomesDetail: [
        "Translated user interview insights into dedicated size, occasion-category, and return-schedule touchpoints.",
        "Built a cohesive component & color system (#008080 teal, Avenir hierarchy) across Splash to Payment checkout.",
        "Documented full UX research artifact covering personas, empathy maps, journey mapping, and final screens.",
      ],
      reflection:
        "Renting occasion wear is an emotional, time-sensitive decision. Putting fit clarity and rental-date scheduling right inside the primary checkout rhythm turns hesitation into excitement.",
      deliverables: ["User Research", "Personas & Empathy Maps", "User Journey Map", "Mobile UI Design", "Design System"],
      toolsUsed: ["Figma", "UX Research", "UI Systems"],
      image: "/assets/behance/style-spot-dress-rental-app.jpg",
      pdfUrl: "/assets/case-studies/style-spot/style-spot-case-study.pdf",
      behanceUrl: "https://www.behance.net/aathidyavarman",
    },
    {
      id: "smartpay-app",
      slug: "smartpay-app",
      title: "Smartpay — UPI Payments & Subscriptions App",
      category: "Mobile App",
      role: "Product Designer",
      scope: "Personal Project · Product Design · Mobile App",
      summary: "Pay people and keep track of your subscriptions in one UPI app.",
      inBriefHeadline: "One payment is easy. Keeping up with all of them isn’t.",
      problem:
        "UPI apps are good at sending money once. I designed Smartpay around three questions that come up when payments repeat, or don’t go through.",
      painPoints: [
        "When is the next one due? Renewals arrive one at a time, on different days.",
        "What has it cost me? A list of transactions makes you add it up yourself.",
        "Did my money go? A payment that hangs leaves you guessing.",
      ],
      principles: [
        {
          title: "Put the four money actions first",
          subtitle: "Send, Request, Bank Transfer, Scan QR",
          detail: "Subscriptions start below the first screen, so people scroll to reach them. I accepted that because sending and scanning come first.",
        },
        {
          title: "Give each subscription its own page",
          subtitle: "Next payment, total and history",
          detail: "The next payment, the total so far and every past payment sit together. Nobody has to search a list and add it up.",
        },
        {
          title: "Say what happened to the money first",
          subtitle: "Pending and failed payments",
          detail: "Pending opens with “Please don’t pay again”. Failed says “No money left your account” before it gives the reason.",
        },
      ],
      uxApproach:
        "Home opens with the balance and four actions: Send, Request, Bank Transfer and Scan QR. People, bills and subscriptions follow. There are four tabs, with Scan in the middle, and Profile opens from the photo at the top of Home.",
      architectureSteps: [
        {
          step: "01. Find what version 1 missed",
          detail: "My first version only showed payments that worked. It had no name check, no UPI PIN, and no screen for pending or failed payments.",
        },
        {
          step: "02. Add a check and an approval",
          detail: "Two steps now sit between entering an amount and sending it: check the name, then approve with a UPI PIN or Face ID.",
        },
        {
          step: "03. Design for payments that don’t go through",
          detail: "Pending shows what’s done, what’s happening and the latest date it settles. Failed offers another way to pay.",
        },
        {
          step: "04. Fix the small things people trip on",
          detail: "Continue replaces Pay, the button stays off at ₹0, and Delete takes the place of a comma that did nothing useful.",
        },
      ],
      solution:
        "Version 2: check, approve, done. You enter the amount, see the bank’s name for the receiver, approve, and then see who was paid, how much and when.",
      impact: [
        "Every payment ends with a clear answer",
        "Name check before you pay",
        "Subscriptions with their own page",
      ],
      outcomeHeadline: "Every payment ends with a clear answer.",
      outcomesDetail: [
        "Catch the wrong person before the money goes: the name on the receiver’s bank account is the largest text after the amount.",
        "Approval is clear, and people choose how. The PIN screen repeats the receiver, amount and account, and “Use UPI PIN instead” is always there with Face ID.",
        "Pending payments show a settlement date, because RBI rules say money that can’t reach the other person must be returned by the next day.",
        "Scan, request, transfer and pay bills from Home. Alerts puts what needs you above what’s already done.",
      ],
      nextSteps: [
        "Test it with five people. Can they spot a wrong name? Do they know what to do when a payment is pending?",
        "Let people stop a subscription. Add Pause and Cancel, approved with the UPI PIN.",
        "Use the same steps everywhere. Paying a subscription still skips the check and approval. It should work like sending money.",
      ],
      deliverables: ["Information Architecture", "User Flow", "Mobile UI Design", "Payment States", "Visual Style"],
      toolsUsed: ["Figma"],
      image: "/assets/case-studies/smartpay-app/cover.webp",
      gallery: [
        {
          src: "/assets/case-studies/smartpay-app/app-structure.webp",
          caption: "01 · Four tabs, with Scan in the middle. Everyday tasks sit on Home",
        },
        {
          src: "/assets/case-studies/smartpay-app/home.webp",
          caption: "02 · Put the four money actions first. People, bills and subscriptions follow",
        },
        {
          src: "/assets/case-studies/smartpay-app/subscriptions.webp",
          caption: "03 · Give each subscription its own page: next payment, total so far and every past payment",
        },
        {
          src: "/assets/case-studies/smartpay-app/everyday-tasks.webp",
          caption: "04 · Everyday jobs around sending: Scan QR, Request money, Bank transfer, Bill payments and Alerts",
        },
        {
          src: "/assets/case-studies/smartpay-app/version-1.webp",
          caption: "05 · My first version only showed payments that worked: no check, no approval, no bad news",
        },
        {
          src: "/assets/case-studies/smartpay-app/payment-flow.webp",
          caption: "06 · Version 2: enter the amount, check the name, approve, done",
        },
        {
          src: "/assets/case-studies/smartpay-app/user-flow.webp",
          caption: "07 · User flow from Home to paid, pending or failed",
        },
        {
          src: "/assets/case-studies/smartpay-app/check-name.webp",
          caption: "08 · Catch the wrong person before the money goes",
        },
        {
          src: "/assets/case-studies/smartpay-app/approve.webp",
          caption: "09 · Make approval clear, and let people choose UPI PIN or Face ID",
        },
        {
          src: "/assets/case-studies/smartpay-app/pending-failed.webp",
          caption: "10 · Say what happened to the money first: pending and failed payments",
        },
        {
          src: "/assets/case-studies/smartpay-app/small-fixes.webp",
          caption: "11 · Before and after: Continue replaces Pay, and Delete replaces the comma",
        },
        {
          src: "/assets/case-studies/smartpay-app/visual-style.webp",
          caption: "12 · One strong colour, one friendly typeface: Gilroy with indigo, lavender, amber and coral",
        },
      ],
      behanceUrl: "https://www.behance.net/gallery/220441099/Online-Bill-Payment-App",
    },
    {
      id: "music-app",
      slug: "music-app",
      title: "Music App — Keep the Song in Reach",
      category: "Mobile App",
      role: "Product & Interaction Designer",
      scope: "Personal Project · Product & Interaction Design · Mobile App",
      summary:
        "A music streaming app that keeps the song in reach. The mini-player stays in the same place on every tab.",
      inBriefHeadline: "Music plays while you do something else.",
      problem:
        "You open a music app for a few seconds, do one thing and leave. Every extra screen between you and the song gets in the way.",
      painPoints: [
        "Pause it now. Someone is talking to you and the music has to stop.",
        "Skip this one. The next song is wrong for the moment.",
        "Find that song. You know half the title and want it playing.",
      ],
      principles: [
        {
          title: "Start with a mood, not a feed",
          subtitle: "Genres, then what you were playing",
          detail: "Four coloured genre tiles come first. New suggestions sit at the bottom of the screen. I accepted that so the music you already know comes first.",
        },
        {
          title: "The song follows you",
          subtitle: "A mini-player on every tab",
          detail: "Cover, title, like and pause sit just above the tabs, in the same place on every tab. Tap it anywhere to open the full player.",
        },
        {
          title: "Small tools, close to the song",
          subtitle: "Queue, sleep timer, add to playlist",
          detail: "See and reorder what’s next, pick a time to stop, or add the song to a playlist while the cover stays in view behind the sheet.",
        },
      ],
      uxApproach:
        "Three tabs, Home, Search and Library, with the player above them all. Profile opens from the photo on Home. Whether you search or pick a genre, every route ends with the song playing.",
      architectureSteps: [
        {
          step: "01. Find what version 1 missed",
          detail: "My first version lost the song. The mini-player was only on Home, so on Search and Library there was no way to pause.",
        },
        {
          step: "02. Replace the placeholder text",
          detail: "Every song was called “Lorem Ipsum”, so long titles were never tested. Now they’re cut with an ellipsis and every row stays the same height.",
        },
        {
          step: "03. Show where the controls went",
          detail: "One tap, and the small cover becomes the big one in 350 ms. Closing is the same in reverse, and Reduce motion swaps movement for a short fade.",
        },
        {
          step: "04. Help when things go wrong",
          detail: "A typo offers a likely match, then songs you already play. With no signal, saved songs come first and still play.",
        },
      ],
      solution:
        "The song now follows you. The mini-player sits on Home, Search, Library and inside playlists, and opens into a full player with the queue, sleep timer and playlists one tap away.",
      impact: [
        "The song stays in reach on every tab",
        "Search that handles typos",
        "Saved songs play offline",
      ],
      outcomeHeadline: "Every route ends with the song playing.",
      outcomesDetail: [
        "Leave the player and the song stays in the mini-player on every tab.",
        "The best search match comes first with its own play button, so one tap is enough.",
        "Offline, saved songs still play. The rest fade back until you’re online.",
        "The active tab is easier to read: contrast against the background went from 3.8:1 to 8.9:1.",
      ],
      nextSteps: [
        "Test it with five people. Can they pause from Search? Can they open the player and get back to where they were?",
        "Show the whole title. A cut title needs a way to be read in full, such as a slow scroll in the player.",
        "Try it without looking. Name every button for screen readers, and check the order they’re read in.",
      ],
      deliverables: ["Information Architecture", "User Flow", "Mobile UI Design", "Motion Design", "Visual Style", "Original Cover Art"],
      toolsUsed: ["Figma"],
      image: "/assets/case-studies/music-app/cover.webp",
      gallery: [
        {
          src: "/assets/case-studies/music-app/app-structure.webp",
          caption: "01 · Three tabs, with the player above them all",
        },
        {
          src: "/assets/case-studies/music-app/home.webp",
          caption: "02 · Start with a mood, not a feed: genre tiles first, then the music you were already playing",
        },
        {
          src: "/assets/case-studies/music-app/version-1.webp",
          caption: "03 · My first version lost the song. Before and after: Search now has the mini-player and real titles",
        },
        {
          src: "/assets/case-studies/music-app/mini-player.webp",
          caption: "04 · The song now follows you on Home, Search, Library and inside a playlist",
        },
        {
          src: "/assets/case-studies/music-app/opening-player.webp",
          caption: "05 · One tap, and the cover grows into the full player in 350 ms",
        },
        {
          src: "/assets/case-studies/music-app/user-flow.webp",
          caption: "06 · User flow from opening the app to the song playing, and what you can do next",
        },
        {
          src: "/assets/case-studies/music-app/player-tools.webp",
          caption: "07 · Small tools, close to the song: queue, sleep timer and add to playlist",
        },
        {
          src: "/assets/case-studies/music-app/search-help.webp",
          caption: "08 · Help when the search goes wrong: the best match first, and suggestions for a typo",
        },
        {
          src: "/assets/case-studies/music-app/long-titles-offline.webp",
          caption: "09 · Design for long titles and lost signal",
        },
        {
          src: "/assets/case-studies/music-app/visual-style.webp",
          caption: "10 · Dark screens, bright covers: Poppins, teal on near-black, and original cover art",
        },
      ],
      behanceUrl: "https://www.behance.net/aathidyavarman",
    },
    {
      id: "food-delivery-app",
      slug: "food-delivery-app",
      title: "Food Delivery App — Street Food Ordering Mobile UI/UX",
      category: "Mobile App",
      role: "Solo UX Designer",
      scope: "UX Research · Storyboards · Wireframes · Usability Study · Hi-Fi UI",
      summary:
        "End-to-end Google UX Certificate mobile case study designed to help busy users discover local street-food stalls, inspect detailed dishes & extras, and order online with live map tracking.",
      inBriefHeadline: "From local street-food cravings to doorstep delivery tracking in one intuitive flow.",
      problem:
        "Amidst today's fast-paced schedules, busy individuals who crave street food lack time to travel or cook—yet most delivery apps overlook smaller local food stalls, detailed dish photos, and extras customization.",
      painPoints: [
        "Confusion choosing dishes when nearby stalls lack clear food photos and customer reviews.",
        "Cluttered checkout and missing saved-address/payment shortcuts delaying repeat orders.",
        "Anxiety after placing an order without clear confirmation feedback and live tracking status.",
      ],
      principles: [
        {
          title: "Visual food discovery",
          subtitle: "Rich dish photography & tags",
          detail: "Nearest Restaurants and Best Sellers pair vibrant food photography with delivery estimates, ratings, and Veg/Non-Veg filters.",
        },
        {
          title: "Tested cart simplification",
          subtitle: "Usability-study iteration",
          detail: "Early cart screens hid quantity tweaks and promo codes; post-study iterations surfaced clear item cards, promo entry, and transparent tax breakdowns.",
        },
        {
          title: "Reassuring live tracking",
          subtitle: "Map + clear order milestones",
          detail: "Combining a live route map with ETA countdown, courier contact, and Order Confirmed / Prepared / In Progress steps removes post-order uncertainty.",
        },
      ],
      uxApproach:
        "Executed the complete human-centered design lifecycle—user research, persona Archana & her 5-step Journey Map, Big-Picture Storyboards, paper-to-digital wireframes, moderated usability testing refinements, and high-fidelity mobile mockups.",
      architectureSteps: [
        {
          step: "01. Empathize & map user journey",
          detail: "Documented persona Archana's end-to-end journey (Search nearby stalls -> Check details -> Select -> Enter info -> Pay) to spot emotional friction.",
        },
        {
          step: "02. Sketch big-picture storyboards",
          detail: "Visualized real-world ordering scenarios where users quickly reorder trusted snacks with saved addresses and payment methods.",
        },
        {
          step: "03. Wireframe & run usability studies",
          detail: "Redesigned Cart quantity cards and changed static confirmation popups into actionable 'Added to cart / Check out now' prompts after user testing.",
        },
        {
          step: "04. Craft warm coral Hi-Fi screens",
          detail: "Delivered Home, Product Detail (Details / Ingredients / Reviews tabs), Cart, Success celebration, and Live Order Tracking map UI.",
        },
      ],
      solution:
        "Delivered a warm, appetizing mobile food-ordering experience featuring illustrated onboarding, restaurant & dish discovery, streamlined cart checkout, order confirmation feedback, and live delivery map tracking.",
      impact: [
        "Usability-validated checkout",
        "Full Google UX lifecycle",
        "Real-time map tracking",
      ],
      outcomesDetail: [
        "Improved Cart page clarity and post-add confirmation modals directly from structured usability study feedback.",
        "Completed full UX documentation: User Journey Map, Storyboards, Wireframes, and Before/After Usability Comparisons.",
        "Designed cohesive high-fidelity flows spanning Onboarding, Discovery, Product Page, Cart, Success, and Order Tracking.",
      ],
      reflection:
        "Usability testing caught friction I never noticed in wireframes—especially around how the cart displays item totals and what happens immediately after adding an item. Observing real users turned guesswork into clear fixes.",
      deliverables: ["UX Research", "Journey Map & Storyboard", "Wireframes", "Usability Study", "High-Fidelity Mobile UI"],
      toolsUsed: ["Figma", "Google UX Process", "Usability Testing"],
      image: "/assets/behance/food-deliver-app.png",
      gallery: [
        {
          src: "/assets/case-studies/food-delivery-app/overview.jpg",
          caption: "01 · Project Overview: Online street-food ordering goal & onboarding direction",
        },
        {
          src: "/assets/case-studies/food-delivery-app/journey-map.jpg",
          caption: "02 · User Journey Map highlighting stall search, photo clarity & checkout pain points",
        },
        {
          src: "/assets/case-studies/food-delivery-app/storyboard.webp",
          caption: "03 · Big-picture storyboard illustrating busy everyday ordering scenarios",
        },
        {
          src: "/assets/case-studies/food-delivery-app/wireframe.jpg",
          caption: "04 · Digital wireframe detailing Product info, Required choices & Related dishes",
        },
        {
          src: "/assets/case-studies/food-delivery-app/usability-cart.jpg",
          caption: "05 · Before & After Usability Study iteration streamlining Cart layout",
        },
        {
          src: "/assets/case-studies/food-delivery-app/hifi-home-product.jpg",
          caption: "06 · High-Fidelity Home & Product pages with ratings, delivery ETA & filters",
        },
        {
          src: "/assets/case-studies/food-delivery-app/hifi-cart-success.jpg",
          caption: "07 · High-Fidelity Cart summary with promo field & Order Success screen",
        },
        {
          src: "/assets/case-studies/food-delivery-app/order-tracking.jpg",
          caption: "08 · Live Order Tracking view showing route map, courier info & status steps",
        },
      ],
      behanceUrl: "https://www.behance.net/aathidyavarman",
    },
  ],

  /**
   * 02. FEATURED PRODUCT — Self-Initiated & Shipped Web App (HueFont)
   */
  huefont: {
    id: "huefont",
    name: "HueFont",
    domain: "huefont.in",
    url: "https://www.huefont.in/",
    badge: "LIVE PRODUCT · DESIGNED & DEVELOPED",
    headline: "Every font and colour on any website—measured from the rendered page.",
    subheadline:
      "A free visual brand-inspector web app I designed and built end-to-end. Paste any public URL and HueFont opens it in a real headless browser to extract rendered typefaces, type scale, coverage-weighted colour palettes, logos, and ready-to-paste code tokens.",
    role: "Product Design & Full-Stack Development",
    stack: ["Next.js", "TypeScript", "Fastify API", "Playwright", "GSAP", "CSS & Tailwind Tokens"],
    features: [
      {
        title: "Rendered Fonts",
        detail: "Detects Google, Adobe, self-hosted & system typefaces actually rendering on screen with every active weight.",
      },
      {
        title: "Measured Type Scale",
        detail: "Captures computed font size, weight, line-height & letter-spacing across headings, body, links & buttons.",
      },
      {
        title: "Coverage-Weighted Palette",
        detail: "Ranks colours by visible page area, merges near-identical shades & preserves the site's own CSS variable names.",
      },
      {
        title: "One-Click Brand Kit ZIP",
        detail: "Exports palette.css, palette.tailwind.css, palette.json, typography.css, fonts.json & extracted SVGs/logos.",
      },
    ],
    previewFonts: {
      family: "Plus Jakarta Sans",
      source: "Google Fonts · Weights 300 to 800",
      weights: [300, 400, 600, 800],
    },
    previewPalette: [
      { hex: "#FAFAFA", share: 41, flex: 4.1, label: "Background" },
      { hex: "#0B5598", share: 24, flex: 2.4, label: "Primary" },
      { hex: "#081C5A", share: 18, flex: 1.8, label: "Deep" },
      { hex: "#10B981", share: 9, flex: 0.9, label: "Status" },
      { hex: "#111111", share: 8, flex: 0.8, label: "Ink" },
    ],
    previewTypeScale: [
      { role: "H1", spec: "3.85rem · 700", px: 28 },
      { role: "H2", spec: "2.35rem · 600", px: 20 },
      { role: "Body", spec: "1rem · 400", px: 14 },
    ],
    exportSamples: [
      {
        key: "css",
        label: "palette.css",
        code: `:root {\n  --background: #FAFAFA;\n  --primary: #0B5598;\n  --deep: #081C5A;\n  --accent: #10B981;\n  --ink: #111111;\n}`,
      },
      {
        key: "tailwind",
        label: "Tailwind",
        code: `@theme {\n  --color-background: #FAFAFA;\n  --color-primary: #0B5598;\n  --color-deep: #081C5A;\n  --color-accent: #10B981;\n  --color-ink: #111111;\n}`,
      },
      {
        key: "json",
        label: "JSON tokens",
        code: `{\n  "background": { "hex": "#FAFAFA", "share": 0.41 },\n  "primary":    { "hex": "#0B5598", "share": 0.24 },\n  "deep":       { "hex": "#081C5A", "share": 0.18 },\n  "accent":     { "hex": "#10B981", "share": 0.09 }\n}`,
      },
      {
        key: "type",
        label: "typography.css",
        code: `.h1 {\n  font-family: "Plus Jakarta Sans", sans-serif;\n  font-size: 62px;\n  font-weight: 700;\n  line-height: 1.08;\n}`,
      },
    ],
  },

  /**
   * 03. CO-EQUAL PRIMARY FOCUS — Live Websites Designed (with Studio Mockup Images)
   */
  liveWebsites: [
    {
      id: "tea-talkies",
      name: "Tea Talkies",
      domain: "teatalkies.com",
      url: "https://teatalkies.com/",
      sector: "F&B · Cinema-Themed Cafe Chain",
      role: "Web & UI/UX Design",
      description:
        "Playful, conversion-focused web experience showcasing signature combos, franchise opportunities, and store locations across Chennai.",
      highlights: ["Visual Storytelling", "Menu & Franchise Flow", "Mobile Responsive"],
      mockupImage: "/assets/mockups/tea-talkies-mockup.webp",
    },
    {
      id: "spectrum-energies",
      name: "Spectrum Energies",
      domain: "spectrumenergies.in",
      url: "https://spectrumenergies.in/",
      sector: "Renewable & Solar EPC",
      role: "Web & UI Design",
      description:
        "Clean sustainability website featuring an interactive solar savings calculator, turnkey EPC solutions, and commercial inquiry funnels.",
      highlights: ["Solar Calculator UX", "Clean Grid Hierarchy", "Lead Funnel"],
      mockupImage: "/assets/mockups/spectrum-energies-mockup.webp",
    },
    {
      id: "vishnumaya-direct",
      name: "Vishnumaya Direct",
      domain: "vishnumayadirect.com",
      url: "https://vishnumayadirect.com/",
      sector: "Cultural & Spiritual Services Portal",
      role: "UI/UX & Web Design",
      description:
        "Accessible service portal guiding visitors cleanly through traditional offerings, rituals, and direct consultation booking.",
      highlights: ["Guided Service Discovery", "Clear Navigation", "Accessible Typography"],
      mockupImage: "/assets/mockups/vishnumaya-direct-mockup.webp",
    },
    {
      id: "srj-energy",
      name: "SRJ Energy Technologies",
      domain: "srjenergytech.com",
      url: "https://srjenergytech.com/",
      sector: "EV Battery Packs & Smart BMS",
      role: "Web & UI/UX Design",
      description:
        "Product-forward corporate web experience presenting high-performance lithium-ion battery packs and intelligent BMS technology for EVs.",
      highlights: ["Technical Storytelling", "Product Showcase", "B2B Lead Flow"],
      mockupImage: "/assets/mockups/srj-energy-mockup.webp",
    },
    {
      id: "airmatics",
      name: "Airmatics",
      domain: "airmatics.in",
      url: "https://www.airmatics.in/",
      sector: "Clean Air Tech & Industrial Systems",
      role: "Web & UI Design",
      description:
        "Structured B2B product website showcasing pulse-plasma air sanitizing technologies and industrial compressor systems.",
      highlights: ["Product Catalog UX", "Clear Spec Hierarchy", "Conversion CTAs"],
      mockupImage: "/assets/mockups/airmatics-mockup.webp",
    },
    {
      id: "innorec",
      name: "Innorec Engineering Constructions",
      domain: "innorec.in",
      url: "https://innorec.in/",
      sector: "Civil & Turnkey Construction",
      role: "End-to-End Website Design",
      description:
        "Authoritative engineering website presenting turnkey residential, commercial, and industrial construction capabilities.",
      highlights: ["Trust-Focused Layout", "Service Architecture", "Responsive Design"],
      mockupImage: "/assets/mockups/innorec-mockup.webp",
    },
  ],

  /**
   * 03. WHAT I DO BEST — Skills & Design Toolkits (Nikola Radeski-inspired sticky stack)
   */
  capabilities: [
    {
      number: "01",
      tag: "Strategy & Discovery",
      title: "Product Strategy & UX Research",
      description:
        "Understanding users, business goals and product challenges to identify meaningful design opportunities.",
      items: [
        "User Research & Stakeholder Interviews",
        "Product Design & Scope Alignment",
        "Usability Testing & Heuristic Reviews",
        "Competitive Audits & Problem Framing",
      ],
    },
    {
      number: "02",
      tag: "User Focused",
      title: "User Experience Design",
      description:
        "Creating intuitive user journeys, information architecture, wireframes and interaction flows.",
      items: [
        "Information Architecture & User Flows",
        "Low-Fidelity Wireframes",
        "Task Flow Optimization",
        "Figma · Penpot · Adobe XD",
      ],
    },
    {
      number: "03",
      tag: "Visual Precision",
      title: "User Interface Design",
      description:
        "Designing visually engaging, accessible and consistent interfaces for web and mobile platforms.",
      items: [
        "Web & Mobile UI Systems",
        "Typography & Color Theory",
        "Responsive Multi-Breakpoint Layouts",
        "Figma · Adobe XD · Penpot",
      ],
    },
    {
      number: "04",
      tag: "Scalable Foundations",
      title: "Design Systems",
      description:
        "Building reusable components, design tokens and scalable design foundations that maintain consistency.",
      items: [
        "Reusable Component Libraries",
        "Design Tokens & Variant Architecture",
        "Developer Handoff Documentation",
        "30% Reduction in Dev Rework",
      ],
    },
    {
      number: "05",
      tag: "Motion & Flows",
      title: "Prototyping & Interaction Design",
      description:
        "Bringing ideas to life through interactive prototypes and thoughtful micro-interactions.",
      items: [
        "High-Fidelity Interactive Prototypes",
        "Micro Animations & Transitions",
        "Framer · Figma Prototyping",
        "After Effects · Premiere Pro",
      ],
    },
    {
      number: "06",
      tag: "Web & Brand Craft",
      title: "Web & Visual Design",
      description:
        "Creating engaging websites, landing pages, brand assets and digital experiences.",
      items: [
        "Conversion-Focused Websites & Landing Pages",
        "Front-End Knowledge (HTML & CSS)",
        "Photoshop · Illustrator · InDesign · Canva",
        "Brand Assets & Visual Direction",
      ],
    },
  ],

  /**
   * 04. SEPARATED SECONDARY SECTION — Brand Identity, Logo & Graphic Work
   */
  brandWorks: [
    {
      id: "threat-owls",
      title: "Threat Owls",
      category: "Brand Identity & Guidelines",
      year: "Brand Identity",
      summary:
        "Cybersecurity emblem and full brand guideline system built around a sharp owl mark, Vibrant Orange (#FF5309), and clean corporate stationery.",
      story:
        "Defined safe-space rules (70px/35px lockup), Gotham & Inter typography, mono/reversed logo marks, business cards, and envelopes.",
      palette: ["#FF5309", "#FFA900", "#111111", "#2F3E46"],
      typography: "Gotham & Inter",
      deliverables: ["Owl Emblem", "Brand Guidelines", "Business Cards & Envelopes"],
      coverImage: "/assets/behance/threat-owls-brand-identity-guidelines.jpg",
      pdfUrl: "/assets/pdfs/threat-owls-brand-guidelines.pdf",
      behanceUrl: "https://www.behance.net/gallery/256764929/Threat-Owls-Brand-Identity-Guidelines",
      galleryImages: [
        {
          src: "/assets/behance/threat-owls-brand-identity-guidelines.jpg",
          caption: "Threat Owls Brand Identity Showcase",
        },
      ],
    },
    {
      id: "safegrey",
      title: "SafeGrey",
      category: "Logo System & Brand Guidelines",
      year: "Brand Identity",
      summary:
        "Geometric shield-maze and keyhole monogram paired with a high-contrast crimson (#D41F34), black, and white identity system.",
      story:
        "Built complete logo lockups, misuse rules, primary/secondary color tokens, Inter typography hierarchy, and physical business card collateral.",
      palette: ["#D41F34", "#000000", "#FFFFFF", "#FEE2E5"],
      typography: "Inter (Light — Bold)",
      deliverables: ["Logo System", "Brand Guidelines v1.0", "Visiting Card Mockups"],
      coverImage: "/assets/safegrey-card-red.webp",
      pdfUrl: "/assets/pdfs/safegrey-brand-guidelines.pdf",
      galleryImages: [
        { src: "/assets/safegrey-card-red.webp", caption: "SafeGrey Crimson & Charcoal Business Card" },
        { src: "/assets/safegrey-card-dark.webp", caption: "SafeGrey Dark & Light Card Lockups" },
      ],
    },
    {
      id: "satz-dance",
      title: "Satz Dance Studio",
      category: "Logo Design & Environmental Signage",
      year: "Logo & Signage",
      summary:
        "Expressive movement mark uniting the letters S-A-T-Z, the Tamil letter 'ச', and the silhouette of Nataraja (Lord of Dance).",
      story:
        "Developed full brand presentation, color & monochrome variations, storefront light-board signage, and digital billing/stationery collateral.",
      palette: ["#F37021", "#161616", "#FFFFFF"],
      typography: "Custom Brush Script + Geometric Sans",
      deliverables: ["Primary Logo Mark", "Brand Story Presentation", "Light Board Signage"],
      coverImage: "/assets/satz-logo-primary.webp",
      pdfUrl: "/assets/pdfs/satz-brand-presentation.pdf",
      galleryImages: [
        { src: "/assets/satz-logo-primary.webp", caption: "Satz Dance Studio Primary Logo" },
        { src: "/assets/satz-brand-story.webp", caption: "Symbolism: S-A-T-Z, Tamil 'ச' & Nataraja Form" },
        { src: "/assets/satz-lightboard.webp", caption: "Storefront Light Board Signage Mockup" },
      ],
    },
    {
      id: "style-spot-brand",
      title: "Style Spot — Brand Identity",
      category: "Visual Identity & Campaign Posters",
      year: "Brand Identity",
      summary:
        "Fresh apparel identity, shopping-bag monogram, and campaign poster visual direction crafted for a modern fashion brand.",
      story:
        "Designed the custom wordmark, icon badge, store poster visuals, and cohesive digital brand touchpoints.",
      palette: ["#2D7A78", "#38BDF8", "#18181B", "#FFFFFF"],
      typography: "Editorial Serif + Condensed Display",
      deliverables: ["Brand Logo", "Campaign Poster", "Retail Visuals"],
      coverImage: "/assets/behance/style-spot-brand-identity.webp",
      behanceUrl: "https://www.behance.net/gallery/209680787/Style-Spot-Brand-Identity",
      galleryImages: [
        {
          src: "/assets/behance/style-spot-brand-identity.webp",
          caption: "Style Spot Retail Campaign & Brand Identity",
        },
      ],
    },
    {
      id: "planytics-ai",
      title: "Planytics AI",
      category: "Brand Identity & Visual Guidelines",
      year: "Brand System",
      summary:
        "Dynamic geometric 'P' mark symbolizing information flow across manufacturers, distributors, and retailers with system intelligence.",
      story:
        "Authored 10-page identity system covering clear-space geometry (1/4X grid), True Blue & Orange palette, Red Hat Text UI type, and Azonix wordmark.",
      palette: ["#213256", "#FDB614", "#131313", "#1F9AA5"],
      typography: "Red Hat Text & Azonix Wordmark",
      deliverables: ["Iconic Symbol", "Clear-Space Grid", "Color Pairings & Don'ts"],
      coverImage: "",
      pdfUrl: "/assets/pdfs/planytics-ai-brand-guidelines.pdf",
      brandMarkText: "PLANYTICS AI",
      brandSpecVariant: "planytics",
    },
  ],

  tools: [
    "Figma",
    "Adobe XD",
    "Penpot",
    "Framer",
    "Photoshop",
    "Illustrator",
    "InDesign",
    "Premiere Pro",
    "After Effects",
    "Canva",
    "HTML & CSS",
  ],
};
