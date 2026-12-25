export const PORTRAIT_URL =
  "https://www.internetsociety.org/wp-content/uploads/2025/06/Pranav-Dwivedi.jpg";
export const PORTRAIT_FALLBACK_URL =
  "https://www.internetsociety.org/wp-content/uploads/2025/06/Pranav-Dwivedi-150x150.jpg";

export const LINKS = {
  linkedin: "https://www.linkedin.com/pub/pranav-dwivedi/70/921/735",
  about: "https://about.me/pranavdwivedi",
  x: "https://x.com/pranavdwivedi_",
  instagram: "https://instagram.com/pranavdwivedi_",
  facebook: "https://www.facebook.com/pranav.indian",
  email: "pranav.rayons@gmail.com",
};

export const NAV_ITEMS = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Journey", href: "#journey" },
  { label: "Writing", href: "#writing" },
];

export const STATS = [
  { value: "140M", suffix: "", label: "citizens served by UP’s digital PDS reforms" },
  { value: "80K", suffix: "+", label: "fair-price shops brought onto digital systems" },
  { value: "1,600", suffix: "", label: "people trained to recognise deepfakes" },
  { value: "50", suffix: "+", label: "founders mentored outside India’s metros" },
];

export type ProjectCategory = "Governance" | "AI & society" | "Ecosystems";

export type Project = {
  id: string;
  number: string;
  year: string;
  title: string;
  organisation: string;
  category: ProjectCategory;
  summary: string;
  detail: string;
  outcome: string;
  outcomeLabel: string;
  tags: string[];
  link?: string;
  linkLabel?: string;
};

export const PROJECTS: Project[] = [
  {
    id: "pds",
    number: "01",
    year: "2017—2020",
    title: "Digitising the public distribution system",
    organisation: "Government of Uttar Pradesh",
    category: "Governance",
    summary:
      "Taking digital infrastructure out of the control room and into ration shops across Uttar Pradesh.",
    detail:
      "As part of the state team, Pranav worked on Aadhaar seeding, point-of-sale machines in fair-price shops, GPS tracking of grain and ration-card portability. The programme combined Direct Benefit Transfer with digital supply-chain reform at a population scale.",
    outcome: "80,000+",
    outcomeLabel: "fair-price shops connected",
    tags: ["Digital public infrastructure", "DBT", "Last-mile delivery"],
    link: "https://www.linkedin.com/pulse/how-uttar-pradesh-government-using-technology-food-delivery-dwivedi",
    linkLabel: "Read Pranav’s account",
  },
  {
    id: "yashoda",
    number: "02",
    year: "2025—Present",
    title: "Yashoda AI",
    organisation: "National Commission for Women · Future Shift Labs",
    category: "AI & society",
    summary:
      "A national AI-literacy drive helping women navigate artificial intelligence, cybersecurity and digital safety.",
    detail:
      "As Convener, Pranav helps lead Yashoda AI—Your AI Sakhi for Shaping Horizons with Digital Awareness. Launched in Bareilly in May 2025, the initiative brings practical AI, privacy, cyber-safety and responsible-use learning to women, students and communities, especially beyond major urban centres.",
    outcome: "National",
    outcomeLabel: "AI-literacy mission for women",
    tags: ["AI literacy", "Gender inclusion", "Digital safety"],
    link: "https://m.thewire.in/article/ptiprnews/the-national-commission-for-women-launches-yashoda-ai-first-of-its-kind-ai-literacy-drive-for-women",
    linkLabel: "Read the launch report",
  },
  {
    id: "deepfake",
    number: "03",
    year: "2024",
    title: "Deepfake resilience in Shrawasti",
    organisation: "Shrawasti Police · UP State Forensic Science Laboratory",
    category: "AI & society",
    summary:
      "Building practical deepfake awareness among police, officials, journalists and citizens during a critical election year.",
    detail:
      "Pranav designed and led the Shrawasti deepfake-detection and awareness programme between March and June 2024. Sessions moved beyond theory to recognition, verification and response—equipping public institutions and local communities to handle synthetic media.",
    outcome: "≈1,600",
    outcomeLabel: "participants trained",
    tags: ["Responsible AI", "Forensics", "Public awareness"],
    link: "https://www.linkedin.com/in/pranav-dwivedi/",
    linkLabel: "View project on LinkedIn",
  },
  {
    id: "policy",
    number: "04",
    year: "2018—Present",
    title: "Startup, electronics & deep-tech policy",
    organisation: "StartinUP · iStart Rajasthan · MeitY",
    category: "Ecosystems",
    summary:
      "Connecting policy intent with the institutions, capital and first customers that technology ventures need.",
    detail:
      "Pranav has worked on startup and electronics policy with Uttar Pradesh’s StartinUP and Rajasthan’s iStart. Since 2025, his work has included supporting MeitY on startup, deep-tech and Global Capability Centre policy, with a focus on implementation rather than policy on paper.",
    outcome: "3 states+",
    outcomeLabel: "startup policy & implementation work",
    tags: ["Deep tech", "Startup policy", "GCCs"],
    link: "https://about.me/pranavdwivedi",
    linkLabel: "Read the profile",
  },
  {
    id: "mentoring",
    number: "05",
    year: "Ongoing",
    title: "Mentoring beyond the metros",
    organisation: "Atal Innovation Mission · State startup ecosystems",
    category: "Ecosystems",
    summary:
      "Helping founders in Tier 2 and Tier 3 India turn promising ideas into durable institutions and businesses.",
    detail:
      "Across Uttar Pradesh, Rajasthan, Gujarat and Maharashtra, Pranav has mentored founders on strategy, public-sector engagement, go-to-market choices and ecosystem access. His work as a Mentor of Change and state startup mentor centres on entrepreneurs often left outside the main networks of capital and advice.",
    outcome: "50+",
    outcomeLabel: "founders mentored outside metros",
    tags: ["Founder mentoring", "Regional India", "Go-to-market"],
    link: "https://quantumuniversity.edu.in/genesis/mentors",
    linkLabel: "View mentor profile",
  },
];

export type Milestone = {
  period: string;
  title: string;
  organisation: string;
  description: string;
  current?: boolean;
};

export const MILESTONES: Milestone[] = [
  {
    period: "2027—2028",
    title: "Fellow",
    organisation: "Tech Diplomacy Global Institute",
    description:
      "Joining a global fellowship contributing to technology-diplomacy capacity across AI, cybersecurity, quantum and space.",
    current: true,
  },
  {
    period: "2025—Present",
    title: "Startup, deep-tech & GCC policy",
    organisation: "Supporting MeitY, Government of India",
    description:
      "Working on the policy and implementation questions shaping India’s next generation of technology companies.",
    current: true,
  },
  {
    period: "2025",
    title: "Mid Career Fellow",
    organisation: "Internet Society",
    description:
      "Selected for a global cohort working towards an open, inclusive and trustworthy Internet.",
  },
  {
    period: "2021—2024",
    title: "Manager, Open Research",
    organisation: "Taylor & Francis Group",
    description:
      "Worked on open research at the intersection of scholarly publishing, knowledge access and research policy.",
  },
  {
    period: "2019—2021",
    title: "Consultant, Infrastructure & Governance Advisory",
    organisation: "KPMG",
    description:
      "Advised on infrastructure and governance assignments alongside public-sector and ecosystem work.",
  },
  {
    period: "2017—2021",
    title: "Public policy & food-system reform",
    organisation: "Government of Uttar Pradesh",
    description:
      "Worked with the Food & Civil Supplies leadership on public distribution reform, digital supply chains and Direct Benefit Transfer.",
  },
  {
    period: "2016—2019",
    title: "Curator",
    organisation: "Youth Ideas",
    description:
      "Built a dialogue platform connecting young changemakers, policy leaders and public institutions.",
  },
  {
    period: "2011—2019",
    title: "Founder",
    organisation: "Rayons Enlightening Humanity Society",
    description:
      "Led grassroots work spanning environmental campaigns, student mobilisation and social entrepreneurship.",
  },
];

export type Article = {
  title: string;
  source: string;
  date: string;
  year: string;
  category: "Technology" | "Governance" | "Research" | "Society";
  excerpt: string;
  url: string;
  featured?: boolean;
};

export const ARTICLES: Article[] = [
  {
    title: "India Doesn’t Need A Palantir. It Needs Things That Built It",
    source: "Swarajya",
    date: "28 Jul 2026",
    year: "2026",
    category: "Technology",
    excerpt:
      "Why India’s digital public infrastructure offers a different—and more durable—model than outsourcing the state’s cognitive infrastructure to a private vendor.",
    url: "https://swarajyamag.com/technology/india-doesnt-need-a-palantir-it-needs-things-that-built-it",
    featured: true,
  },
  {
    title: "One Nation, One Subscription can turbocharge India’s R&D",
    source: "Moneycontrol",
    date: "11 Dec 2024",
    year: "2024",
    category: "Research",
    excerpt:
      "How pooled access to global journals and research tools could free up university resources, strengthen industry–academia collaboration and widen participation in Indian research.",
    url: "https://www.moneycontrol.com/news/opinion/one-nation-one-subscription-model-to-easily-access-global-research-can-turbocharge-india-s-r-d-12887420.html",
  },
  {
    title: "How Uttar Pradesh is using technology to transform food delivery",
    source: "LinkedIn",
    date: "19 Mar 2020",
    year: "2020",
    category: "Governance",
    excerpt:
      "A first-hand account of the technology and implementation choices behind Uttar Pradesh’s public distribution system reforms.",
    url: "https://www.linkedin.com/pulse/how-uttar-pradesh-government-using-technology-food-delivery-dwivedi",
  },
  {
    title: "AI and Dalit Social Mobility in India",
    source: "Oxford Internet Institute",
    date: "26 Mar 2025",
    year: "2025",
    category: "Research",
    excerpt:
      "A Global Southing workshop contribution towards Asian-informed theories and methods for equitable digital development.",
    url: "https://www.oii.ox.ac.uk/news-events/events/global-southing-internet-and-data-studies-workshop/",
  },
  {
    title: "Youth Ideas: A dialogue platform for young changemakers",
    source: "LinkedIn",
    date: "24 Sep 2016",
    year: "2016",
    category: "Society",
    excerpt:
      "The case for informal but meaningful dialogue between young people, policymakers, government and public leaders.",
    url: "https://www.linkedin.com/pulse/youth-ideas-dialouge-platform-young-changemakers-pranav-dwivedi",
  },
  {
    title: "Demonetization in India: The after effects",
    source: "LinkedIn",
    date: "14 Nov 2016",
    year: "2016",
    category: "Governance",
    excerpt:
      "An early commentary on the political and economic consequences of one of India’s most consequential policy decisions.",
    url: "https://www.linkedin.com/pulse/demonetization-india-after-affects-pranav-dwivedi",
  },
];

export const RECOGNITIONS = [
  {
    period: "2027—28",
    title: "Fellow",
    organisation: "Tech Diplomacy Global Institute",
  },
  {
    period: "2025",
    title: "Mid Career Fellow",
    organisation: "Internet Society",
    link: "https://www.internetsociety.org/fellowships/mid-career/2025-fellows/",
  },
  {
    period: "2016",
    title: "Award for Excellence",
    organisation: "Indian Youth Forum",
  },
  {
    period: "2015",
    title: "REX Karmveer Chakra",
    organisation: "iCONGO · Instituted in partnership with the United Nations",
  },
];

export const EDUCATION = [
  {
    school: "Indian Institute of Management, Lucknow",
    credential: "Advanced Program in Leadership in the Digital Era",
  },
  {
    school: "NMIMS, Mumbai",
    credential: "Executive MBA · 2019—2021",
  },
  {
    school: "MJP Rohilkhand University",
    credential: "PG Diploma in Entrepreneurship Development",
  },
  {
    school: "Dr. A.P.J. Abdul Kalam Technical University",
    credential: "Bachelor of Technology · 2009—2013",
  },
];
