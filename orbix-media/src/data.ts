/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ServiceItem, IndustryItem, StatItem, ProcessStep, FeatureItem, ProjectItem } from './types';

export const servicesData: ServiceItem[] = [
  {
    id: 'smm',
    title: 'Social Media Marketing',
    description: 'Grow a loyal community and drive organic engagement across all platforms with data-backed content playbooks.',
    category: 'Marketing',
    icon: 'Share2'
  },
  {
    id: 'instagram',
    title: 'Instagram Marketing',
    description: 'Scale your presence with viral Reels, visually stunning grids, active Stories, and influencer outreach.',
    category: 'Marketing',
    icon: 'Instagram'
  },
  {
    id: 'facebook',
    title: 'Facebook Marketing',
    description: 'Build community, leverage FB Groups, optimize page engagement, and establish local trust.',
    category: 'Marketing',
    icon: 'Facebook'
  },
  {
    id: 'linkedin',
    title: 'LinkedIn Marketing',
    description: 'Establish B2B thought leadership, run executive branding campaigns, and drive high-quality corporate leads.',
    category: 'Marketing',
    icon: 'Linkedin'
  },
  {
    id: 'youtube',
    title: 'YouTube Marketing',
    description: 'Maximize video reach, write high-retention scripts, optimize thumbnails, and master YouTube SEO.',
    category: 'Marketing',
    icon: 'Youtube'
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads',
    description: 'Hyper-targeted advertising on Instagram and Facebook designed for high ROAS and low acquisition costs.',
    category: 'Marketing',
    icon: 'Target'
  },
  {
    id: 'google-ads',
    title: 'Google Ads',
    description: 'Capture high-intent traffic through search, display, and YouTube ad campaigns optimized for immediate conversion.',
    category: 'Marketing',
    icon: 'Search'
  },
  {
    id: 'seo',
    title: 'SEO',
    description: 'Rank for high-value keywords, build domain authority, and generate predictable, free organic search traffic.',
    category: 'Web & Tech',
    icon: 'TrendingUp'
  },
  {
    id: 'local-seo',
    title: 'Local SEO',
    description: 'Dominating local search and Google Maps to bring high-intent customers straight to your local business.',
    category: 'Web & Tech',
    icon: 'MapPin'
  },
  {
    id: 'web-design',
    title: 'Website Design',
    description: 'Bespoke, award-winning UI/UX layouts styled with fluid layouts, dark aesthetics, and conversions in mind.',
    category: 'Web & Tech',
    icon: 'Layout'
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'Lightning-fast, mobile-first websites built using modern front-end technologies for ultimate performance.',
    category: 'Web & Tech',
    icon: 'Code2'
  },
  {
    id: 'branding',
    title: 'Branding',
    description: 'Develop cohesive brand strategies, core values, guidelines, and visual identities that command industry respect.',
    category: 'Creative & Brand',
    icon: 'Sparkles'
  },
  {
    id: 'logo-design',
    title: 'Logo Design',
    description: 'Vector logo design that scales elegantly from favicons to massive billboards, representing your unique core.',
    category: 'Creative & Brand',
    icon: 'Award'
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Eye-catching creatives, brochures, banners, and digital marketing assets designed with flawless precision.',
    category: 'Creative & Brand',
    icon: 'Palette'
  },
  {
    id: 'content-creation',
    title: 'Content Creation',
    description: 'Compelling copywriting, blog articles, and visual assets designed to educate, entertain, and convert.',
    category: 'Creative & Brand',
    icon: 'PenTool'
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    description: 'High-energy, retention-focused video editing for Reels, TikToks, shorts, and professional long-form content.',
    category: 'Creative & Brand',
    icon: 'Video'
  },
  {
    id: 'motion-graphics',
    title: 'Motion Graphics',
    description: 'Animate complex concepts with custom 2D/3D motion graphics, kinetic typography, and custom transitions.',
    category: 'Creative & Brand',
    icon: 'Activity'
  },
  {
    id: 'ai-automation',
    title: 'AI Automation',
    description: 'Integrate intelligent LLM agents, automated lead qualification, smart scheduling, and AI agents into your workflows.',
    category: 'Strategy & AI',
    icon: 'Cpu'
  },
  {
    id: 'marketing-strategy',
    title: 'Marketing Strategy',
    description: 'Complete multi-channel marketing architecture aligned to your immediate MRR and LTV scaling goals.',
    category: 'Strategy & AI',
    icon: 'Compass'
  },
  {
    id: 'email-marketing',
    title: 'Email Marketing',
    description: 'High-converting lifecycle sequences, behavioral abandon flows, and weekly editorial broadcasts that print revenue.',
    category: 'Marketing',
    icon: 'Mail'
  },
  {
    id: 'whatsapp-marketing',
    title: 'WhatsApp Marketing',
    description: 'Unlock 98% open rates with personalized marketing broadcasts, order alerts, and automated chat sequences.',
    category: 'Marketing',
    icon: 'MessageSquare'
  },
  {
    id: 'lead-gen',
    title: 'Lead Generation',
    description: 'Build lists of pre-qualified decisions makers, warm prospects, or direct consumer inquiries matching your ICP.',
    category: 'Marketing',
    icon: 'Users'
  },
  {
    id: 'cro',
    title: 'Conversion Optimization',
    description: 'A/B testing, user session recording analysis, and psychological trigger adjustments to double landing page rates.',
    category: 'Web & Tech',
    icon: 'Gauge'
  }
];

export const industriesData: IndustryItem[] = [
  { id: 'hc', title: 'Healthcare', description: 'Patient-centric funnels, HIPAA-compliant local visibility, and professional reputation systems.', icon: 'HeartPulse' },
  { id: 're', title: 'Real Estate', description: 'Hyper-local lead generation, virtual tour visual assets, and agent authority building.', icon: 'Home' },
  { id: 'rest', title: 'Restaurants', description: 'Mouth-watering content strategy, local Google Maps ranking, and delivery app optimization.', icon: 'Utensils' },
  { id: 'hotel', title: 'Hotels', description: 'Immersive visual storytelling, brand building, and low-fee direct booking marketing campaigns.', icon: 'Building' },
  { id: 'edu', title: 'Education', description: 'Student recruitment marketing, course launch strategies, and educational content production.', icon: 'GraduationCap' },
  { id: 'saas', title: 'SaaS', description: 'Product-led growth support, search engines, high-intent Google Ads, and custom demo funnels.', icon: 'Cloud' },
  { id: 'ai-st', title: 'AI Startups', description: 'Sleek product showcase videos, launch campaigns, and community growth on X, Discord & LinkedIn.', icon: 'Cpu' },
  { id: 'cyber', title: 'Cybersecurity', description: 'Trust-centric content, premium B2B whitepapers, and highly segmented executive lead generation.', icon: 'ShieldAlert' },
  { id: 'ecom', title: 'E-commerce', description: 'High-conversion product videos, Meta ads optimized for high ROAS, and retention email flows.', icon: 'ShoppingBag' },
  { id: 'fashion', title: 'Fashion', description: 'Aesthetic visual direction, influencer seeding programs, and viral Instagram/TikTok campaigns.', icon: 'Shirt' },
  { id: 'beauty', title: 'Beauty', description: 'UGC content creation, micro-influencer strategies, and highly visual product benefit messaging.', icon: 'Sparkles' },
  { id: 'fit', title: 'Fitness', description: 'Before/after transformation funnels, app installs, and personal trainer reputation expansion.', icon: 'Dumbbell' },
  { id: 'fin', title: 'Finance', description: 'Compliance-aware campaigns, investment newsletter growth, and premium authority building.', icon: 'Coins' },
  { id: 'law', title: 'Law Firms', description: 'High-intent search campaigns, professional headshots, and local Google Business profile SEO.', icon: 'Scale' },
  { id: 'manuf', title: 'Manufacturing', description: 'Industrial B2B lead generation, showcase video shoots, and international trade-show support.', icon: 'Factory' },
  { id: 'it', title: 'IT Companies', description: 'Technical recruitment pipelines, expert whitepapers, and case study promotion campaigns.', icon: 'Laptop' },
  { id: 'local-b', title: 'Local Businesses', description: 'Dominating local circles, community sponsorships, and continuous reviews generation pipelines.', icon: 'Store' },
  { id: 'pers-b', title: 'Personal Brands', description: 'Short-form visual editing, weekly podcast production, and premium newsletter monetization.', icon: 'UserCheck' },
  { id: 'creators', title: 'Content Creators', description: 'Sponsor deck production, platform cross-pollination, and custom brand/merch lines development.', icon: 'Clapperboard' }
];

export const whyChooseUsData: FeatureItem[] = [
  {
    id: 'ai-mkt',
    title: 'AI-Powered Marketing',
    description: 'We leverage advanced predictive analytics, smart semantic copywriting tools, and real-time bid managers to execute with a speed and scale standard agencies cannot match.',
    icon: 'Brain'
  },
  {
    id: 'data-dec',
    title: 'Data-Driven Decisions',
    description: 'No guesswork. Every budget allocation, content format, and audience targeting decision is justified by rigorous empirical data and comprehensive attribution testing.',
    icon: 'LineChart'
  },
  {
    id: 'cre-br',
    title: 'Creative Branding',
    description: 'Our award-winning design lab produces visuals and messaging that cut through the noise, leaving a deep, unforgettable impression on your target market.',
    icon: 'Palette'
  },
  {
    id: 'roi-camp',
    title: 'ROI-Focused Campaigns',
    description: 'We measure success in cold hard revenue, recurring client value (LTV), and cash generation—not vanity metrics, fake impressions, or empty followers counts.',
    icon: 'PiggyBank'
  },
  {
    id: 'fast-del',
    title: 'Fast Delivery',
    description: 'Time-to-market is a competitive edge. We move exceptionally fast, shipping high-impact visual assets and ad campaigns in hours rather than weeks.',
    icon: 'Zap'
  },
  {
    id: 'ded-team',
    title: 'Dedicated Team',
    description: 'Gain immediate access to full-stack senior growth experts, visual directors, world-class copywriters, and developers entirely aligned with your business.',
    icon: 'HeartHandshake'
  },
  {
    id: 'trans-rep',
    title: 'Transparent Reporting',
    description: 'Real-time custom dashboards track exact performance metrics, giving you absolute visibility over every single marketing dollar spent and earned.',
    icon: 'Eye'
  },
  {
    id: 'lt-growth',
    title: 'Long-Term Growth Strategy',
    description: 'We build durable client acquisition machines and domain authority that compound over time, ensuring your business stays dominant for years to come.',
    icon: 'BarChart3'
  }
];

export const processStepsData: ProcessStep[] = [
  {
    stepNumber: 1,
    title: 'Discovery & Audit',
    description: 'We perform a comprehensive evaluation of your existing conversion funnels, competitors, target audience, and industry keyword opportunities to build a baseline profile.',
    icon: 'Search'
  },
  {
    stepNumber: 2,
    title: 'Strategy Formulation',
    description: 'We outline a customized multi-channel execution plan, detailing precise budget distribution, content calendar direction, keyword priorities, and core tracking KPIs.',
    icon: 'Workflow'
  },
  {
    stepNumber: 3,
    title: 'Flawless Execution',
    description: 'Our specialists launch your premium ads, deploy high-performance code, publish optimized creatives, and initiate automation models according to the roadmap.',
    icon: 'Rocket'
  },
  {
    stepNumber: 4,
    title: 'Growth & Optimization',
    description: 'We analyze real-time performance, perform continuous split testing, adjust bids, and refine content to consistently lower acquisition costs and drive maximum ROAS.',
    icon: 'Flame'
  }
];

export const featuredProjectsData: ProjectItem[] = [
  {
    id: 'proj1',
    title: 'Next-Gen FinTech UI/UX & Launch',
    category: 'Website Design & Development',
    description: 'A dark, sleek, premium web experience for a fintech product concept, with a clear landing page and a polished dashboard preview.',
    image: '/fintech-web-preview.png',
    gallery: [
      { src: '/fintech-web-preview.png', alt: 'Northstar fintech landing page website concept', caption: 'Desktop website direction' },
      { src: '/fintech-dashboard-preview.png', alt: 'Northstar fintech dashboard interface concept', caption: 'Product dashboard preview' }
    ],
    tags: ['Website Design', 'Product UI', 'Responsive Experience'],

    filters: ['Websites'],
    challenge: 'Fintech products need to feel secure and sophisticated while making complex information easy to scan and act on.',
    approach: 'A dark visual system, clear conversion paths, and considered motion bring the product experience together without adding friction.',
    outcome: 'A polished launch-ready experience designed to build trust and guide visitors toward the next step.',
    deliverables: ['Fintech product website', 'Conversion-focused page structure', 'Responsive UI and motion system']
  },
  {
    id: 'proj2',
    title: 'Apex AI Brand Identity',
    category: 'Brand Identity & Logo Design',
    description: 'Crafted a holistic visual system, logo suite, custom brand fonts, and guidelines representing the cutting edge of modern AI model fine-tuning startups.',
    image: '/apex-ai-brand.png',
    tags: ['Vector Logo', 'Typography', 'Brand Manual'],
    filters: ['Branding'],
    challenge: 'An early-stage AI company needed to look distinct and credible in a crowded, fast-moving category.',
    approach: 'A cohesive identity system pairs a memorable mark with a disciplined typographic and visual language.',
    outcome: 'A flexible brand foundation ready to carry consistently across product, marketing, and launch materials.',
    deliverables: ['Logo suite', 'Typography direction', 'Brand identity guidelines']
  },
  {
    id: 'nomad-brand-concept',
    title: 'NOMAD Cold Brew Brand Concept',
    category: 'Brand Identity & Packaging',
    description: 'A concept identity for a modern cold brew label, bringing a restrained wordmark, warm neutrals, sage accents, and a consistent packaging system together.',
    image: '/nomad-coldbrew-packaging.png',
    gallery: [
      { src: '/nomad-brand-guidelines.png', alt: 'NOMAD Cold Brew visual identity and packaging guidelines board', caption: 'Brand guidelines and visual system' },
      { src: '/nomad-coldbrew-can.png', alt: 'NOMAD Cold Brew can concept on a limestone display', caption: 'Can label and photography direction' },
      { src: '/nomad-coldbrew-packaging.png', alt: 'NOMAD Cold Brew multipack, cans, and takeaway cup concept', caption: 'Packaging applications' }
    ],
    tags: ['Brand Concept', 'Packaging', 'Visual Identity'],
    filters: ['Branding'],
    challenge: 'A new cold brew concept needs a distinctive identity that feels calm, premium, and easy to recognize across packaging.',
    approach: 'A bold wordmark, warm white materials, sage accents, and natural product photography establish one consistent visual language.',
    outcome: 'A cohesive concept system shows how the identity can extend from its guidelines into can, carton, and takeaway-cup applications.',
    deliverables: ['Wordmark and visual direction', 'Color and typography guidelines', 'Can and multipack packaging concepts']
  },
  {
    id: 'proj3',
    title: 'Aura Skincare Omnichannel',
    category: 'Social Media & Influencer Campaigns',
    description: 'Scaled organic Instagram and TikTok views to over 4.2 Million in 90 days, coordinating highly targeted creator gifting and aesthetic UGC content loops.',
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    tags: ['TikTok Sensation', 'UGC Content', 'Organic Viral'],
    filters: ['Creative Development'],
    challenge: 'A skincare launch needed a steady stream of authentic creative that could earn attention across short-form video platforms.',
    approach: 'Creator gifting and UGC-led storytelling gave the campaign a repeatable content engine tailored to social discovery.',
    outcome: 'The campaign reached more than 4.2 million Instagram and TikTok views in 90 days.',
    deliverables: ['Creator gifting campaign', 'UGC content direction', 'Instagram and TikTok rollout']
  },
  {
    id: 'proj4',
    title: 'Zenith SaaS Acquisition Campaign',
    category: 'Paid Advertising (Meta & Google Ads)',
    description: 'Designed and executed full-funnel Meta and Search ad assets, driving 14,000+ trial signups in 60 days with a staggering 340% increase in ROAS.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    tags: ['Meta Ads', 'Search Engine Ads', 'Copywriting Scaling'],
    filters: ['Creative Development'],
    challenge: 'A growing SaaS product needed a more intentional acquisition funnel that connected paid clicks with a clear trial signup.',
    approach: 'Full-funnel Meta and search creative aligned the ad message, landing experience, and signup action.',
    outcome: 'The campaign generated 14,000+ trial signups in 60 days and increased return on ad spend by 340%.',
    deliverables: ['Meta and search ad creative', 'Funnel and landing-page direction', 'Campaign copy and optimization']
  },
  {
    id: 'proj5',
    title: 'Prism Real Estate Sales Portal',
    category: 'Landing Pages & Funnels',
    description: 'Created a high-converting, single-screen interactive marketing page for a premium luxury real estate project, securing 380+ pre-sales registrations.',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80',
    tags: ['Tailwind', 'High-Intent Funnel', 'Framer Motion'],
    filters: ['Websites'],
    challenge: 'A premium property launch needed a focused digital destination to explain the opportunity and capture qualified interest.',
    approach: 'A concise, single-screen page prioritizes the property story and a direct registration journey across devices.',
    outcome: 'The campaign page supported more than 380 pre-sale registrations.',
    deliverables: ['Responsive property landing page', 'Registration funnel', 'Interactive page experience']
  },
  {
    id: 'proj6',
    title: 'Aero Logistics Motion Graphics',
    category: 'Creative Design & Videography',
    description: 'A 3D animated explainer video utilizing kinetic typography and custom illustrations, explaining complex supply chains inside of 60 seconds.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=800&q=80',
    tags: ['Motion Design', 'Scriptwriting', 'Audio Integration'],
    filters: ['Creative Development'],
    challenge: 'A complex logistics offering can be difficult to communicate quickly to customers and partners.',
    approach: 'A short animated explainer uses motion, custom visuals, and kinetic type to make the core story easier to follow.',
    outcome: 'A concise, reusable explainer asset built to support product education and campaign use.',
    deliverables: ['60-second explainer concept', 'Motion graphics direction', 'Script and audio integration']
  },
  {
    id: 'proj7',
    title: 'Hyper-Scale Ecom Q4 Campaign',
    category: 'Marketing Campaigns',
    description: 'A holistic, end-to-end multi-channel Black Friday strategy coordinating SMS broadcasts, Meta ads, custom landing pages, and email flows.',
    image: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=800&q=80',
    tags: ['E-Commerce Masterclass', 'SMS Flows', 'Meta Ads'],
    filters: ['Creative Development'],
    challenge: 'A seasonal retail moment calls for coordinated messaging across paid, owned, and onsite channels.',
    approach: 'A connected Black Friday plan aligned SMS, paid social, landing-page creative, and email around one promotion.',
    outcome: 'A coordinated Q4 campaign framework designed to keep the offer consistent from first touch through follow-up.',
    deliverables: ['Black Friday campaign strategy', 'SMS and email flows', 'Paid-social and landing-page creative']
  },
  {
    id: 'proj8',
    title: 'CraftHunt Mobile Shopping App',
    category: 'Applications & Software',
    description: 'A mobile-first shopping concept for handmade goods, with product discovery, a featured shipping promotion and clear product categories.',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-dXUAb3hD1qF5LfLPa7YBv9zJ4HwDhK.png',
    gallery: [
      { src: '/crafthunt-browse.png', alt: 'CraftHunt handmade marketplace product browsing screen', caption: 'Discover handmade goods' },
      { src: '/crafthunt-product.png', alt: 'CraftHunt handmade ceramic mug product detail screen', caption: 'Explore product details' },
      { src: '/crafthunt-categories.png', alt: 'CraftHunt mobile app craft category discovery screen', caption: 'Browse craft categories' }
    ],
    tags: ['Mobile Application', 'E-commerce', 'Product Discovery'],
    filters: ['Applications', 'Software'],
    challenge: 'Independent makers needed a friendly mobile-first way to discover handcrafted products and understand the value of the marketplace.',
    approach: 'A product-led shopping concept puts discovery, curated categories, and a shipping promotion within easy reach.',
    outcome: 'A clearer mobile shopping journey that brings product browsing and promotional messaging into one cohesive experience.',
    deliverables: ['Mobile shopping UI concept', 'Product discovery flow', 'Category and promotion surfaces']
  }
];

export const statisticsData: StatItem[] = [
  {
    id: 'stat1',
    value: 26,
    suffix: '+',
    label: 'Projects Completed',
    description: 'High-performing web platforms, branding overhauls, and scaled campaigns.',
    icon: 'Briefcase'
  },
  {
    id: 'stat2',
    value: 18,
    suffix: '+',
    label: 'Happy Clients',
    description: 'Sustained B2B partnerships, local business leaders, and hyper-scale startups.',
    icon: 'Smile'
  },
  {
    id: 'stat3',
    value: 100,
    suffix: '%',
    label: 'Commitment',
    description: 'We operate as an extension of your board, entirely aligned with your output.',
    icon: 'Heart'
  },
  {
    id: 'stat4',
    value: 360,
    suffix: '°',
    label: 'Marketing Solutions',
    description: 'Unifying design, paid strategies, high-speed code, and intelligent AI models.',
    icon: 'Globe'
  }
];
