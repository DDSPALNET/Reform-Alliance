/**
 * Central Content Store — The Reform Alliance
 *
 * Manages all editorial copy, imagery, statistics, pillars, programmes,
 * leadership roles, events, and articles directly within project files.
 */

export const MEDIA_ASSETS = {
  heroCivicLeaders: '/src/assets/images/hero_civic_leaders_1796129908798.jpg',
  aboutDialogue: '/src/assets/images/about_community_dialogue_1796129909677.jpg',
  empowermentWorkshop:
    '/src/assets/images/pillar_empowerment_workshop_1796129909479.jpg',
  communityOutreach:
    '/src/assets/images/pillar_community_outreach_1796129910123.jpg',
  newsCivicEngagement:
    '/src/assets/images/news_civic_engagement_1796129909518.jpg',
  newsKwaraGovernance:
    '/src/assets/images/news_kwara_governance_1796129910256.jpg',
} as const;

export interface StatItem {
  id: string;
  value: string;
  label: string;
  context: string;
  requiresVerification: boolean;
  verificationNote?: string;
}

export const HOME_STATISTICS: StatItem[] = [
  {
    id: 'national-reach',
    value: '36 + FCT',
    label: 'National Reach',
    context:
      'Structured across Nigeria’s 36 States and the Federal Capital Territory',
    requiresVerification: true,
    verificationNote:
      'Secretariat check: verify active state chapter coverage before public release.',
  },
  {
    id: 'active-members',
    value: '1,000+',
    label: 'Active Members',
    context:
      'Citizens committed to civic discipline, service, and ethical leadership',
    requiresVerification: true,
    verificationNote:
      'Secretariat check: confirm verified register count prior to publication.',
  },
  {
    id: 'core-values',
    value: '6',
    label: 'Core Values',
    context:
      'Unity, Integrity, Accountability, Discipline, Respect, and Service',
    requiresVerification: false,
  },
];

export interface CoreValueItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconName:
    | 'Handshake'
    | 'ShieldCheck'
    | 'Scale'
    | 'Clock'
    | 'MessageSquareHeart'
    | 'HeartHandshake';
}

export const CORE_VALUES: CoreValueItem[] = [
  {
    id: 'unity',
    number: '01',
    title: 'Unity',
    description:
      'We reject tribalism, religious bigotry, and sectional division. Every Nigerian is welcomed with equal dignity.',
    iconName: 'Handshake',
  },
  {
    id: 'integrity',
    number: '02',
    title: 'Integrity',
    description:
      'No falsehoods, propaganda, or character assassination. We speak with verified facts and moral courage.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'accountability',
    number: '03',
    title: 'Accountability',
    description:
      'Every member and coordinator accounts for duties, resources, and public commitments with openness.',
    iconName: 'Scale',
  },
  {
    id: 'discipline',
    number: '04',
    title: 'Discipline',
    description:
      'We respect agreed processes, leadership structures, and time—showing reliability in civic work.',
    iconName: 'Clock',
  },
  {
    id: 'respect',
    number: '05',
    title: 'Respect',
    description:
      'We challenge ideas rigorously while treating every human being with courtesy and fairness.',
    iconName: 'MessageSquareHeart',
  },
  {
    id: 'service',
    number: '06',
    title: 'Service',
    description:
      'Leadership is measured by tangible contribution to community upliftment, never personal gain.',
    iconName: 'HeartHandshake',
  },
];

export interface ActivitySummary {
  id: string;
  title: string;
  description: string;
  pillarAnchor: string;
  iconName: 'BookOpenCheck' | 'Compass' | 'Users' | 'FileText' | 'Sparkles';
}

export const WHAT_WE_DO_SUMMARY: ActivitySummary[] = [
  {
    id: 'civic-education',
    title: 'Civic Education & Democratic Literacy',
    description:
      'Equipping citizens across wards and campuses with practical knowledge of constitutional rights, public budgets, and peaceful civic participation.',
    pillarAnchor: 'pillar-civic-education',
    iconName: 'BookOpenCheck',
  },
  {
    id: 'leadership-training',
    title: 'Ethical Leadership Incubation',
    description:
      'Training emerging youth and community leaders in governance ethics, public administration, and disciplined team coordination.',
    pillarAnchor: 'pillar-leadership-development',
    iconName: 'Compass',
  },
  {
    id: 'community-development',
    title: 'Community Service & Outreach',
    description:
      'Mobilising volunteers for monthly ward clean-ups, school mentorship, health awareness, and local infrastructure advocacy.',
    pillarAnchor: 'pillar-community-development',
    iconName: 'Users',
  },
  {
    id: 'policy-research',
    title: 'Policy Research & Accountability',
    description:
      'Producing independent field briefs—including the Kwara Goldmines Thesis—to guide evidence-based local development.',
    pillarAnchor: 'pillar-accountability-research',
    iconName: 'FileText',
  },
  {
    id: 'youth-women-empowerment',
    title: 'Youth & Women Empowerment',
    description:
      'Creating equitable leadership pathways, civic mentorship, and enterprise skills support for women and young Nigerians.',
    pillarAnchor: 'pillar-empowerment',
    iconName: 'Sparkles',
  },
];

export interface PillarItem {
  id: string;
  number: string;
  title: string;
  summary: string;
  focusAreas: string[];
  image?: string;
  imageAlt?: string;
}

export const SIX_PILLARS: PillarItem[] = [
  {
    id: 'pillar-civic-education',
    number: 'PILLAR 01',
    title: 'Civic Education & Voter Awareness',
    summary:
      'We build informed citizenship by translating constitutional provisions, local governance responsibilities, and civic duties into accessible community workshops.',
    focusAreas: [
      'Non-partisan voter literacy and civic rights clinics',
      'Local budget comprehension and townhall preparation',
      'Multilingual community civic handbooks',
    ],
    image: MEDIA_ASSETS.newsCivicEngagement,
    imageAlt:
      'Young Nigerian citizens participating in an open civic literacy session',
  },
  {
    id: 'pillar-leadership-development',
    number: 'PILLAR 02',
    title: 'Leadership Development & Character Formation',
    summary:
      'Nigeria’s renewal requires leaders shaped by integrity and competence before assuming public responsibility.',
    focusAreas: [
      'Quarterly Reform Leadership Bootcamps across geopolitical zones',
      'Ethical governance and conflict-resolution seminars',
      'Ward-to-National coordinator mentorship pipelines',
    ],
    image: MEDIA_ASSETS.heroCivicLeaders,
    imageAlt:
      'Emerging Nigerian leaders reviewing governance priorities together',
  },
  {
    id: 'pillar-community-development',
    number: 'PILLAR 03',
    title: 'Community Service & Grassroots Impact',
    summary:
      'We model practical patriotism through regular, visible community service projects that address everyday neighbourhood challenges.',
    focusAreas: [
      'Monthly Community Service Days across active wards',
      'Public school civic clubs and learning material drives',
      'Environmental sanitation and drainage clearance partnerships',
    ],
    image: MEDIA_ASSETS.communityOutreach,
    imageAlt:
      'Volunteers conducting neighbourhood environmental and community outreach',
  },
  {
    id: 'pillar-accountability-research',
    number: 'PILLAR 04',
    title: 'Public Accountability & Policy Research',
    summary:
      'Rather than trading unverified rumours, our Policy & Research Directorate conducts disciplined field verification and publishes actionable briefs.',
    focusAreas: [
      'The Kwara Goldmines Thesis and state resource mapping',
      'Public project tracking and service-delivery scorecards',
      'Constructive policy memoranda for state and local institutions',
    ],
    image: MEDIA_ASSETS.newsKwaraGovernance,
    imageAlt:
      'Policy researchers reviewing regional development and resource maps',
  },
  {
    id: 'pillar-empowerment',
    number: 'PILLAR 05',
    title: 'Youth & Women Empowerment',
    summary:
      'Sustainable development is impossible when women and young people remain excluded from civic decision-making and economic skills.',
    focusAreas: [
      'Women in Civic Leadership mentorship circles',
      'Digital and workplace readiness workshops for young Nigerians',
      'Inclusive representation across all chapter committees',
    ],
    image: MEDIA_ASSETS.empowermentWorkshop,
    imageAlt:
      'Nigerian youths and women collaborating at an empowerment workshop',
  },
  {
    id: 'pillar-national-unity',
    number: 'PILLAR 06',
    title: 'National Unity & Ethical Culture',
    summary:
      'We intentionally bridge ethnic, religious, and regional divides through shared civic service and respectful inter-community dialogue.',
    focusAreas: [
      'Cross-regional chapter exchange dialogues',
      'Anti-hate-speech and fact-verification pledges',
      'National Youth Reform Summit convenings',
    ],
    image: MEDIA_ASSETS.aboutDialogue,
    imageAlt:
      'Diverse community representatives seated together in civic dialogue',
  },
];

export const KWARA_GOLDMINES_RESEARCH = {
  subtitle: 'Featured Policy Research Initiative',
  title: 'The Kwara Goldmines Thesis',
  relatedArticleSlug: 'kwara-goldmines-thesis-unlocking-accountable-local-wealth',
  introductionPlaceholder:
    'The Kwara Goldmines Thesis examines how agricultural corridors, solid mineral endowments, and small-scale enterprise across Kwara State’s senatorial districts can drive transparent local employment and state revenue growth when paired with community-level accountability.',
  findingsPlaceholder:
    'Field scoping by The Reform Alliance Policy & Research Desk highlights the need for community benefit agreements, environmental safeguards around artisanal mining corridors, and open public tracking of local infrastructure allocations.',
  methodologyAreas: [
    'Local Government Value-Chain & Mineral Mapping',
    'Community Benefit & Environmental Safeguards Review',
    'Youth & Women Artisan Enterprise Inclusion',
    'Sub-National Revenue Transparency Benchmarks',
  ],
  documents: [
    {
      id: 'kwara-scoping-brief',
      title: 'Kwara Goldmines — Scoping Brief',
      description:
        'Summary of research objectives, LGA scope, and governance indicators.',
      format: 'PDF Brief',
      status: 'Available via Research Desk',
      downloadUrl: '',
    },
    {
      id: 'kwara-field-checklist',
      title: 'Community Accountability Field Checklist',
      description:
        'Structured citizen verification guide for local infrastructure and resource projects.',
      format: 'PDF Guide',
      status: 'Available via Research Desk',
      downloadUrl: '',
    },
  ],
};

export interface ProgrammeItem {
  id: string;
  title: string;
  cadence: string;
  description: string;
  category: EventCategory;
  image: string;
  imageAlt: string;
}

export const PROGRAMMES: ProgrammeItem[] = [
  {
    id: 'prog-civic-dialogue',
    title: 'Monthly Civic Dialogue Series',
    cadence: 'Monthly · State & Hybrid',
    description:
      'Non-partisan townhalls bringing citizens, policy analysts, and local stakeholders together around practical governance solutions.',
    category: 'Civic Dialogue',
    image: MEDIA_ASSETS.aboutDialogue,
    imageAlt: 'Community leaders and citizens in a townhall dialogue',
  },
  {
    id: 'prog-leadership-bootcamp',
    title: 'Reform Leadership Bootcamp',
    cadence: 'Quarterly · Regional Cohorts',
    description:
      'Intensive leadership formation in civic ethics, communication discipline, project execution, and public accountability.',
    category: 'Leadership Bootcamp',
    image: MEDIA_ASSETS.heroCivicLeaders,
    imageAlt: 'Young civic leaders collaborating at a leadership bootcamp',
  },
  {
    id: 'prog-voter-education',
    title: 'Civic & Voter Literacy Drive',
    cadence: 'Continuous · Wards & Campuses',
    description:
      'Grassroots education focused on constitutional responsibilities, informed voting, and peaceful democratic participation.',
    category: 'Voter Education',
    image: MEDIA_ASSETS.newsCivicEngagement,
    imageAlt: 'Citizens participating in a civic and voter literacy drive',
  },
  {
    id: 'prog-community-service',
    title: 'Ward Community Service Day',
    cadence: 'Monthly · Local Chapters',
    description:
      'Hands-on environmental sanitation, school outreach, and neighbourhood support led by chapter volunteers.',
    category: 'Community Service',
    image: MEDIA_ASSETS.communityOutreach,
    imageAlt: 'Volunteers carrying out local community service outreach',
  },
  {
    id: 'prog-youth-summit',
    title: 'National Reform Youth Summit',
    cadence: 'Annual · National Convening',
    description:
      'Our flagship national gathering uniting youth and women builders from all 36 states and the FCT.',
    category: 'Reform Youth Summit',
    image: MEDIA_ASSETS.empowermentWorkshop,
    imageAlt: 'Youth delegates collaborating at a national empowerment summit',
  },
];

export const MEMBERSHIP_BENEFITS: string[] = [
  'Structured leadership training and ethical mentorship across chapters',
  'Active participation in grassroots community service and civic initiatives',
  'Access to policy research working groups and non-partisan briefings',
  'Nationwide network of disciplined builders across 36 states and the FCT',
  'Opportunities to serve within functional directorates and ward teams',
  'A values-driven environment free from partisan noise and tribal bias',
];

export const MEMBERSHIP_CONTENT = {
  headline: 'BECOME A BUILDER, NOT A SPECTATOR.',
  subheading:
    'Join disciplined Nigerians across all 36 states and the FCT committed to character, civic service, and accountable national development.',
  steps: [
    {
      step: 'STEP 01',
      title: 'Review Our Values & Caveat',
      description:
        'Read our six core values and Terms of Membership to confirm your alignment with a non-partisan civic movement.',
    },
    {
      step: 'STEP 02',
      title: 'Submit Your Introduction',
      description:
        'Complete the 11-point member introduction template with your state, LGA, ward, profession, and skills you can contribute.',
    },
    {
      step: 'STEP 03',
      title: 'Connect With Your Chapter',
      description:
        'Our Membership Directorate connects you with your State and LGA Coordinator for orientation and active service.',
    },
  ],
  commitments: [
    'Uphold Unity, Integrity, Accountability, Discipline, Respect, and Service at all times.',
    'Reject tribalism, religious bigotry, misinformation, and partisan campaign abuse.',
    'Contribute your time, intellect, and verified skills toward community development.',
    'Maintain confidentiality of internal Secretariat and chapter deliberations.',
    'Verify facts rigorously before sharing public reports or civic claims.',
  ],
  skillsList: [
    'Writing / Research',
    'Community Mobilisation',
    'Civic Education Facilitation',
    'Legal / Policy Analysis',
    'Media & Graphic Design',
    'Public Speaking / Moderation',
    'Project Coordination',
    'Data & Monitoring',
    'Health / Education Outreach',
  ],
  introductionFields: [
    'Full Name',
    'State',
    'LGA',
    'Ward',
    'Town',
    'Age Range',
    'Profession',
    'Skills You Can Offer',
    'Why You Joined',
    'What You Want to Contribute',
    'Who Referred You',
  ],
  pledge:
    'I pledge my integrity, discipline, and active service to The Reform Alliance—to place unity above division, truth above propaganda, and national development above personal gain. Together, we reform. Together, we rise.',
};

export interface DirectorateItem {
  name: string;
  focus: string;
}

export const DIRECTORATES: DirectorateItem[] = [
  {
    name: 'Civic Education & Literacy',
    focus:
      'Designs community workshops, constitutional guides, and voter literacy curricula.',
  },
  {
    name: 'Policy & Research',
    focus:
      'Leads field verification, governance scorecards, and the Kwara Goldmines Thesis.',
  },
  {
    name: 'Membership & Mobilisation',
    focus:
      'Coordinates member onboarding, chapter directories, and state coordinator support.',
  },
  {
    name: 'Leadership & Training',
    focus:
      'Delivers quarterly leadership bootcamps and coordinator ethics formation.',
  },
  {
    name: 'Community Service & Outreach',
    focus:
      'Organises monthly ward clean-ups, school visits, and humanitarian relief drives.',
  },
  {
    name: 'Media & Public Communications',
    focus:
      'Publishes verified Secretariat statements, editorial essays, and civic campaigns.',
  },
  {
    name: 'Youth & Women Inclusion',
    focus:
      'Advances equitable leadership pathways and empowerment workshops nationwide.',
  },
  {
    name: 'Ethics, Compliance & Finance',
    focus:
      'Upholds conduct standards, member privacy, and transparent stewardship.',
  },
];

export interface LeadershipPlaceholder {
  id: string;
  initials: string;
  directorate: string;
  fullName: string;
  officialRole: string;
  state: string;
}

export const SECRETARIAT_LEADERSHIP: LeadershipPlaceholder[] = [
  {
    id: 'lead-sec-gen',
    initials: 'SG',
    directorate: 'Central Secretariat',
    fullName: 'Secretariat Coordinator Role',
    officialRole: 'National Coordinating Secretariat',
    state: 'FCT Abuja',
  },
  {
    id: 'lead-policy',
    initials: 'PR',
    directorate: 'Policy & Research',
    fullName: 'Directorate Lead Role',
    officialRole: 'Research & Governance Analysis',
    state: 'Kwara / National',
  },
  {
    id: 'lead-membership',
    initials: 'MM',
    directorate: 'Membership & Mobilisation',
    fullName: 'Directorate Lead Role',
    officialRole: 'State & LGA Chapter Coordination',
    state: 'Lagos / National',
  },
];

export type EventCategory =
  | 'Civic Dialogue'
  | 'Leadership Bootcamp'
  | 'Voter Education'
  | 'Community Service'
  | 'Reform Youth Summit';

export interface EventRecord {
  id: string;
  title: string;
  category: EventCategory;
  status: 'upcoming' | 'past';
  description: string;
  dateDisplay: string;
  venueOrPlatform: string;
  image: string;
  imageAlt: string;
  reportSummary?: string;
  registrationUrl?: string;
}

export const EVENTS_LIST: EventRecord[] = [
  {
    id: 'evt-civic-dialogue-q2',
    title: 'National Civic Dialogue: Citizen Role in Local Accountability',
    category: 'Civic Dialogue',
    status: 'upcoming',
    description:
      'An interactive civic forum examining practical tools citizens can use to track local primary healthcare, schools, and road maintenance.',
    dateDisplay: 'Schedule Confirmed by Secretariat',
    venueOrPlatform: 'Hybrid · Abuja & State Chapter Viewing Hubs',
    image: MEDIA_ASSETS.aboutDialogue,
    imageAlt: 'Community representatives gathered for a civic townhall dialogue',
  },
  {
    id: 'evt-leadership-cohort',
    title: 'Reform Leadership Bootcamp — Ethical Governance Cohort',
    category: 'Leadership Bootcamp',
    status: 'upcoming',
    description:
      'A structured training intensive for ward coordinators, campus leads, and emerging civic organisers focused on ethics and public delivery.',
    dateDisplay: 'Schedule Confirmed by Secretariat',
    venueOrPlatform: 'Regional Training Centres & Online Cohort',
    image: MEDIA_ASSETS.heroCivicLeaders,
    imageAlt: 'Emerging leaders participating in a governance workshop',
  },
  {
    id: 'evt-voter-literacy-campaign',
    title: 'Know Your Civic Rights & Voter Literacy Clinic',
    category: 'Voter Education',
    status: 'upcoming',
    description:
      'Practical community sessions covering constitutional duties, local government functions, and peaceful democratic participation.',
    dateDisplay: 'Rolling Ward Schedule',
    venueOrPlatform: 'State & LGA Chapter Community Centres',
    image: MEDIA_ASSETS.newsCivicEngagement,
    imageAlt: 'Nigerian youths in an outdoor civic engagement clinic',
  },
  {
    id: 'evt-ward-service-archive',
    title: 'Q1 National Community Service & Ward Clean-Up Day',
    category: 'Community Service',
    status: 'past',
    description:
      'Coordinated ward volunteers cleared drainage routes, painted school reading corners, and hosted civic ethics talks for students.',
    dateDisplay: 'Completed · Q1 2026',
    venueOrPlatform: 'Participating State Chapters Nationwide',
    image: MEDIA_ASSETS.communityOutreach,
    imageAlt: 'Volunteers working together during Community Service Day',
    reportSummary:
      'Chapter teams mobilised local artisans, teachers, and youth volunteers across participating wards, documenting service outcomes without partisan branding.',
  },
  {
    id: 'evt-youth-summit-archive',
    title: 'Reform Youth & Women Empowerment Summit',
    category: 'Reform Youth Summit',
    status: 'past',
    description:
      'Cross-regional convening equipping young Nigerians and women leaders with civic advocacy, enterprise, and leadership tools.',
    dateDisplay: 'Completed · 2026 Convening',
    venueOrPlatform: 'National Coordinating Hub & Livestream',
    image: MEDIA_ASSETS.empowermentWorkshop,
    imageAlt: 'Youth and women participants collaborating at empowerment summit',
    reportSummary:
      'Delegates adopted practical commitments on mentorship continuity, anti-misinformation verification, and ward-level community service.',
  },
];

export type NewsCategory =
  | 'Press Releases'
  | 'Policy Insights'
  | 'Event Reports'
  | 'Opinion Pieces';

export interface ArticleRecord {
  slug: string;
  title: string;
  category: NewsCategory;
  publishedDate: string;
  readTime: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  author: string;
  authorRole: string;
  featured?: boolean;
  bodyParagraphs: string[];
  researchSection?: {
    heading: string;
    notice: string;
    editableBody: string;
    keyQuestions: string[];
  };
}

export const NEWS_ARTICLES: ArticleRecord[] = [
  {
    slug: 'reform-begins-with-us-national-civic-charter',
    title: 'Reform Begins With Us: Advancing Disciplined Citizenship Across Nigeria',
    category: 'Press Releases',
    publishedDate: 'April 2026',
    readTime: '4 min read',
    featured: true,
    excerpt:
      'The Reform Alliance outlines its non-partisan framework for civic education, ethical leadership formation, and grassroots community service across Nigeria.',
    image:
      'https://reformalliance.ng/images/blog/why-civic-discipline-must-precede-national-renewal.jpg',
    imageAlt:
      'Nigerian civic leaders collaborating during a movement strategy briefing',
    author: 'Central Secretariat',
    authorRole: 'The Reform Alliance',
    bodyParagraphs: [
      'Across Nigeria’s 36 states and the Federal Capital Territory, citizens share an urgent aspiration for institutions that work reliably, communities that feel safe, and public leadership anchored in integrity.',
      'The Reform Alliance was established around a clear conviction: lasting reform begins with the character, discipline, and active engagement of citizens themselves. Rather than operating as a political party or partisan echo chamber, our movement builds everyday civic capacity.',
      'Through our six operational pillars—spanning civic education, leadership incubation, community service, independent policy research, youth and women empowerment, and national unity—chapters are translating public frustration into structured local action.',
      'We invite citizens from every background who value unity over division and verified truth over propaganda to step forward as builders.',
    ],
  },
  {
    slug: 'kwara-goldmines-thesis-unlocking-accountable-local-wealth',
    title: 'The Kwara Goldmines Thesis: Unlocking Accountable Local Wealth',
    category: 'Policy Insights',
    publishedDate: 'March 2026',
    readTime: '6 min read',
    excerpt:
      'An introduction to our flagship sub-national research initiative examining mineral governance, agricultural corridors, and transparent local development.',
    image:
      'https://reformalliance.ng/images/blog/field-notes-kwara-goldmines-and-inclusive-local-growth.jpg',
    imageAlt:
      'Policy researchers reviewing Kwara state development maps and briefs',
    author: 'Policy & Research Directorate',
    authorRole: 'Research Desk',
    bodyParagraphs: [
      'Sub-national economic resilience depends on whether states and local government areas can steward natural endowments transparently while expanding opportunities for local residents.',
      'The Kwara Goldmines Thesis brings together volunteer economists, legal researchers, and community observers to study how agricultural processing, solid mineral regulation, and youth enterprise can reinforce public revenue without displacing host communities.',
      'Instead of publishing speculative commentary, our researchers verify local realities directly alongside stakeholders and compile constructive briefs accessible to citizens and civic institutions alike.',
    ],
    researchSection: {
      heading: 'Kwara Goldmines Thesis — Research Framework',
      notice:
        'Published by the Policy & Research Directorate based on structured field scoping and public-interest governance benchmarks.',
      editableBody:
        'This ongoing thesis evaluates how clear community benefit frameworks, environmental oversight, and local value-chain investment can turn resource potential in Kwara State into measurable civic and economic progress.',
      keyQuestions: [
        'How can host communities participate meaningfully in environmental and social oversight?',
        'What local value-addition steps retain skilled jobs for youth and women inside LGAs?',
        'How can sub-national revenue reporting be made clear enough for everyday citizens to track?',
      ],
    },
  },
  {
    slug: 'women-and-youth-at-the-centre-of-community-renewal',
    title: 'Women and Youth at the Centre of Community Renewal',
    category: 'Event Reports',
    publishedDate: 'March 2026',
    readTime: '4 min read',
    excerpt:
      'Highlights from our regional empowerment workshops equipping emerging leaders with practical civic, project, and enterprise skills.',
    image:
      'https://reformalliance.ng/images/blog/women-and-youth-at-the-centre-of-community-renewal.jpg',
    imageAlt:
      'Diverse Nigerian women and youth engaged in an empowerment workshop',
    author: 'Youth & Women Inclusion Directorate',
    authorRole: 'Programme Report',
    bodyParagraphs: [
      'Across recent chapter workshops, women professionals, students, tradespeople, and young civic organisers came together to examine practical barriers to community leadership.',
      'Participants worked through real-world modules on local budget literacy, team accountability, project planning, and fact-checked public communication.',
      'Every cohort concluded with concrete 90-day community action pledges—ranging from neighbourhood literacy mentoring to ward sanitation coordination.',
    ],
  },
  {
    slug: 'why-fact-verification-is-a-patriotic-duty',
    title: 'Why Fact Verification Is a Patriotic Civic Duty',
    category: 'Opinion Pieces',
    publishedDate: 'February 2026',
    readTime: '3 min read',
    excerpt:
      'In an era of rapid rumour and polarisation, disciplined citizens strengthen national unity by refusing to amplify unverified claims.',
    image:
      'https://reformalliance.ng/images/blog/why-fact-verification-is-a-patriotic-duty.jpg',
    imageAlt: 'Citizens discussing verified civic information outdoors',
    author: 'The Reform Alliance Editorial',
    authorRole: 'Civic Culture Series',
    bodyParagraphs: [
      'Public trust erodes quickly when sensational claims outpace evidence. Across social media and community groups, unverified rumours routinely inflame regional or religious tensions while distracting from real accountability work.',
      'Within The Reform Alliance, integrity is not an abstract ideal—it is an operational rule. Members are expected to cross-check public figures, quote primary sources accurately, and critique policies without attacking human dignity.',
      'Accountable governance grows stronger when citizens themselves model honesty in public discourse.',
    ],
  },
];

export const NIGERIAN_STATES: string[] = [
  'Abia',
  'Adamawa',
  'Akwa Ibom',
  'Anambra',
  'Bauchi',
  'Bayelsa',
  'Benue',
  'Borno',
  'Cross River',
  'Delta',
  'Ebonyi',
  'Edo',
  'Ekiti',
  'Enugu',
  'FCT Abuja',
  'Gombe',
  'Imo',
  'Jigawa',
  'Kaduna',
  'Kano',
  'Katsina',
  'Kebbi',
  'Kogi',
  'Kwara',
  'Lagos',
  'Nasarawa',
  'Niger',
  'Ogun',
  'Ondo',
  'Osun',
  'Oyo',
  'Plateau',
  'Rivers',
  'Sokoto',
  'Taraba',
  'Yobe',
  'Zamfara',
];
