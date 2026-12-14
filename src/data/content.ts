export interface VideoAsset {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  poster?: string;
  duration: string;
  category: string;
  description: string;
}

export interface CaseStudy {
  slug: string;
  opCode: string;
  client: string;
  title: string;
  category: string;
  summary: string;
  heroVideo: VideoAsset;
  heroThumbnail: string;
  heroImage: string;
  specs: { label: string; value: string }[];
  deliverables: string[];
  sections: {
    heading: string;
    tag: string;
    description: string;
    videos: VideoAsset[];
  }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  callsign: string;
  image: string | null;
  bio: string;
}

export const SITE_INFO = {
  name: 'ConOps',
  fullName: 'Concept of Operations',
  tagline: 'Strategy in every frame.',
  coordinates: '30.4383° N, 84.2807° W',
  address: {
    street: '1196 Capital Circle NE',
    suite: 'Suite C',
    cityStateZip: 'Tallahassee, FL 32308',
  },
  contacts: [
    { name: 'Vy Nguyen', email: 'vy@conops.media', role: 'Executive Producer' },
    { name: 'Zach Malik', email: 'zach@conops.media', role: 'Tactical Operations' },
  ],
};

export const CAPABILITIES = [
  {
    code: 'CAP-01',
    title: 'Real Operators & Gear Advisors',
    description:
      'We put the right personnel in front of and behind the lens—real SWAT, Army Special Forces, and Navy SEALs alongside subject-matter experts on every optic, plate carrier, laser, and weapon platform so everything moves and looks authentic.',
  },
  {
    code: 'CAP-02',
    title: 'Cinematic Locations & Full Logistics',
    description:
      'From abandoned sawmills and derelict industrial structures to open desert ranges and dense woodland, we scout, secure, and coordinate full-scale productions and tactical scenarios from call sheet to wrap.',
  },
  {
    code: 'CAP-03',
    title: 'High-Impact Visuals',
    description:
      "Pairing the best personnel and the right equipment, we communicate our clients' message through cinema-grade visuals through all aspects of the production process from start to finish.",
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'b4-armory',
    opCode: 'OP-01 // B4-ARMORY',
    client: 'B4 Armory',
    title: 'Multi-Environment Campaign & Brand Motion',
    category: 'Campaign / Motion / Brand',
    summary:
      'A multi-environment tactical commercial campaign spanning desert, forest, and derelict industrial terrain—paired with robotic-arm weapon build animation and a custom geometric logo reveal.',
    heroThumbnail: './assets/thumbnails/b4-armory.webp',
    heroImage: './assets/thumbnails/b4-armory-hero.webp',
    heroVideo: {
      id: 'b4-combined',
      title: 'B4 Armory — Master Commercial (60s)',
      subtitle: '16:9 Master Cut',
      src: './assets/videos/b4-armory/b4-combined.mp4',
      duration: '01:00',
      category: 'Hero Campaign',
      description:
        'Combined 60-second flagship spot uniting desert, woodland, and CQB derelict building sequences into a single cohesive brand statement.',
    },
    specs: [
      { label: 'Client', value: 'B4 Armory' },
      { label: 'Scope', value: 'Live-Action + Robotic Motion + Brand' },
      { label: 'Environments', value: 'Desert / Forest / Derelict Structure' },
      { label: 'Deliverables', value: '6 Master Video Assets' },
    ],
    deliverables: [
      '60s Combined Flagship Commercial',
      '60s Desert Operations Cut',
      '30s Forest Recon Cut',
      '60s Derelict Building CQB Cut',
      'Robotic Arm Gun Build Sequence',
      'Geometric Logo Outro Animation',
    ],
    sections: [
      {
        heading: 'Environment Campaign Series',
        tag: 'FIELD DEPLOYMENTS',
        description:
          'Three distinct operational environments filmed to showcase B4 Armory platforms across arid, woodland, and urban-derelict terrain.',
        videos: [
          {
            id: 'b4-desert',
            title: 'B4 Desert Operations',
            subtitle: '60s Environment Cut',
            src: './assets/videos/b4-armory/b4-desert.mp4',
            poster: './assets/thumbnails/b4-desert.webp',
            duration: '01:00',
            category: 'Desert',
            description: 'High-contrast arid range deployment highlighting long-gun ergonomics and optics performance under harsh sun.',
          },
          {
            id: 'b4-forest',
            title: 'B4 Forest Recon',
            subtitle: '30s Environment Cut',
            src: './assets/videos/b4-armory/b4-forest.mp4',
            poster: './assets/thumbnails/b4-forest.webp',
            duration: '00:30',
            category: 'Forest',
            description: 'Dense woodland movement and low-signature maneuverability cut for rapid digital deployment.',
          },
          {
            id: 'b4-derelict',
            title: 'B4 Derelict Structure',
            subtitle: '60s Environment Cut',
            src: './assets/videos/b4-armory/b4-derelict.mp4',
            poster: './assets/thumbnails/b4-derelict.webp',
            duration: '01:00',
            category: 'CQB / Industrial',
            description: 'Close-quarters clearance inside a derelict industrial facility with atmospheric lighting and tactical pacing.',
          },
        ],
      },
      {
        heading: 'Precision Motion & Brand Engineering',
        tag: 'MOTION & IDENTITY',
        description:
          'Beyond live-action field production, we engineered a robotic-arm gun build sequence and a custom logo outro celebrating the geometry of the B4 mark.',
        videos: [
          {
            id: 'b4-gun-build',
            title: 'Gun Build — Robotic Arm Sequence',
            subtitle: 'Mechanical Assembly Showcase',
            src: './assets/videos/b4-armory/gun-build.mp4',
            duration: '00:15',
            category: 'Motion Control',
            description:
              'Precision-choreographed weapon build animation captured on a robotic arm, highlighting every component lockup with surgical clarity.',
          },
          {
            id: 'b4-outro',
            title: 'B4 Logo Animation',
            subtitle: 'Brand Identity Reveal',
            src: './assets/videos/b4-armory/b4-outro.mp4',
            duration: '00:06',
            category: 'Brand Motion',
            description:
              'Custom horizontal outro showcasing the clever geometric branding of the B4 Armory mark.',
          },
        ],
      },
    ],
  },
  {
    slug: 'tactical-overview',
    opCode: 'OP-02 // TACTICAL-OVERVIEW',
    client: 'Teamhouse Media',
    title: 'Abandoned Sawmill Takedown',
    category: 'Product Overview / Case Study',
    summary:
      'Filmed inside an abandoned sawmill with real SWAT, Army SF, and Navy SEAL operators executing a weapons cache takedown—proving how authentic gear, location, and personnel elevate tactical product storytelling.',
    heroThumbnail: './assets/thumbnails/tactical-overview.webp',
    heroImage: './assets/thumbnails/tactical-overview-hero.webp',
    heroVideo: {
      id: 'teamhouse-overview',
      title: 'Tactical Product Overview',
      subtitle: 'Master Product Showcase',
      src: './assets/videos/tactical-overview/product-overview.mp4',
      duration: '01:30',
      category: 'Product Overview',
      description:
        'Full-throttle product overview placing tactical hardware, lasers, and kit directly into the hands of seasoned operators during a coordinated structure sweep.',
    },
    specs: [
      { label: 'Operation', value: 'Weapons Cache Takedown' },
      { label: 'Location', value: 'Abandoned Sawmill' },
      { label: 'Talent', value: 'Real SWAT, Army SF & SEALs' },
      { label: 'Deliverables', value: 'Product Overview + Case Study' },
    ],
    deliverables: [
      'Tactical Product Overview Master Film',
      'On-Location Production Case Study',
      'Behind-the-Scenes Still Photography',
    ],
    sections: [
      {
        heading: 'Production Case Study & Field Breakdown',
        tag: 'AFTER ACTION REPORT',
        description:
          'Go inside the abandoned sawmill shoot with Zach Malik as we break down how we pair the right locations, real special operations talent, and gear experts who know how every piece of kit should look and function.',
        videos: [
          {
            id: 'teamhouse-case-study',
            title: 'Sawmill Production Case Study',
            subtitle: 'Behind the Operation',
            src: './assets/videos/tactical-overview/case-study.mp4',
            duration: '01:45',
            category: 'Case Study',
            description:
              'A candid look at the sawmill weapons cache scenario—coordinating SWAT movement, live tactical gear advisors, and cinema-grade capture.',
          },
        ],
      },
    ],
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'vy',
    name: 'Vy Nguyen',
    role: 'Producer',
    callsign: 'OP-LEAD 01',
    image: './assets/team/vy.jpg',
    bio: 'Vy Nguyen believes in following the creative process while leaving just enough room for spontaneity. As a logistics and spreadsheet nerd, Vy enjoys the producing side of filmmaking, bringing together all the pieces of the puzzle to bring a project to life. He loves working with clients to ensure that their vision is met.',
  },
  {
    id: 'ethan',
    name: 'Ethan Caswell',
    role: 'Director of Photography',
    callsign: 'OP-LEAD 02',
    image: './assets/team/ethan.jpg',
    bio: 'While creating beautiful images is part of what Ethan Caswell does, his real passion is problem solving. Whether that be in figuring out the best way to light a scene, or how to most effectively craft his next woodworking or 3D printed project, he sees everything as a puzzle to be solved.',
  },
  {
    id: 'zach',
    name: 'Zach Malik',
    role: 'Tactical Operations & Client Strategy',
    callsign: 'OP-LEAD 03',
    image: './assets/team/zach.jpg',
    bio: 'Zach Malik leads tactical operations and strategic production planning at ConOps. Bridging the gap between real-world operators and commercial filmmaking, he oversees location acquisition, subject-matter advisement, and on-set authenticity—ensuring every weapon system, kit configuration, and movement holds up to the highest professional scrutiny.',
  },
];
