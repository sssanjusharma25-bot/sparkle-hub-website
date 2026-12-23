export const company = {
  name: 'Sparkle Hub Services Ltd',
  shortName: 'Sparkle Hub',
  email: 'info@sparklehubservices.co.uk',
  phone: '07470 083670',
  phoneHref: 'tel:+447470083670',
  location: 'Birmingham, West Midlands',
  hours: 'Monday – Friday, 8:00am – 6:00pm',
  url: 'https://www.sparklehubservices.co.uk',
}

export type NavItem = { label: string; href: string }

export const cleaningServices: NavItem[] = [
  { label: 'Commercial Cleaning', href: '/commercial-cleaning' },
  { label: 'Office Cleaning', href: '/office-cleaning' },
  { label: 'Communal Area Cleaning', href: '/communal-area-cleaning' },
  { label: 'Deep Cleaning', href: '/deep-cleaning' },
]

export const supportServices: NavItem[] = [
  { label: 'Community Support', href: '/community-support' },
  { label: 'Staffing & Recruitment', href: '/staffing-recruitment' },
]

export const allServices = [...cleaningServices, ...supportServices]

export const companyLinks: NavItem[] = [
  { label: 'About Us', href: '/about' },
  { label: 'Price Calculator', href: '/pricing' },
  { label: 'Careers', href: '/careers' },
  { label: 'Policies & Compliance', href: '/policies' },
  { label: 'Contact Us', href: '/contact' },
]

export const sectors = [
  'Birmingham City Council',
  'West Midlands councils',
  'Housing associations',
  'Schools & academies',
  'Offices & businesses',
  'Landlords & letting agents',
  'Private customers',
]

export type Service = {
  slug: string
  title: string
  metaTitle: string
  metaDescription: string
  eyebrow: string
  headline: string
  intro: string
  image: string
  imageAlt: string
  summary: string
  overview: string[]
  includes: { title: string; items: string[] }[]
  idealFor: string[]
  process: { title: string; text: string }[]
  faqs: { q: string; a: string }[]
  notice?: string
}

export const services: Record<string, Service> = {
  commercial: {
    slug: 'commercial-cleaning',
    title: 'Commercial Cleaning',
    metaTitle: 'Commercial Cleaning Birmingham & West Midlands',
    metaDescription:
      'Reliable contract commercial cleaning for councils, schools, healthcare-adjacent sites, retail and public buildings across Birmingham and the West Midlands.',
    eyebrow: 'Cleaning services',
    headline: 'Commercial cleaning for public and private sector buildings',
    intro:
      'Scheduled, fully managed cleaning contracts for council buildings, schools, community centres, retail units and business premises — delivered by vetted, trained teams.',
    image: '/images/commercial.png',
    imageAlt: 'Cleaner using a floor scrubbing machine in a large building reception',
    summary: 'Contract cleaning for council buildings, schools, retail and public spaces.',
    overview: [
      'Sparkle Hub Services provides contract commercial cleaning across Birmingham and the wider West Midlands. We work with public bodies, education providers and private businesses that need a dependable partner capable of maintaining high standards day after day.',
      'Every contract begins with a site survey and a written specification agreed with you. We then assign a consistent team, a named supervisor and a clear schedule of tasks, frequencies and quality checks so you always know what is being delivered.',
    ],
    includes: [
      {
        title: 'Daily & routine cleaning',
        items: [
          'Reception, corridors and circulation areas',
          'Toilets, washrooms and hygiene replenishment',
          'Kitchens, staff rooms and break areas',
          'Waste collection and recycling segregation',
        ],
      },
      {
        title: 'Floor care & periodic tasks',
        items: [
          'Machine scrubbing and buffing of hard floors',
          'Vacuuming and spot cleaning of carpets',
          'High-level dusting and vent cleaning',
          'Internal glass, partitions and touch points',
        ],
      },
    ],
    idealFor: ['Council buildings', 'Schools & academies', 'Community centres', 'Retail units', 'Warehouses & depots'],
    process: [
      { title: 'Site survey', text: 'We visit, assess the building and understand your priorities, access and risks.' },
      { title: 'Specification & quote', text: 'You receive a clear cleaning specification, schedule and transparent pricing.' },
      { title: 'Mobilisation', text: 'We induct a vetted team, complete risk assessments and set up COSHH records.' },
      { title: 'Ongoing quality', text: 'Regular supervisor audits, reporting and an open line to your account manager.' },
    ],
    faqs: [
      {
        q: 'Do you work on public sector contracts?',
        a: 'Yes. We are set up to support councils, housing associations and schools, and can provide insurance certificates, policies, risk assessments and method statements for procurement.',
      },
      {
        q: 'Can you clean outside of working hours?',
        a: 'Yes. Early morning, evening and weekend schedules are available to minimise disruption to your staff, pupils or customers.',
      },
      {
        q: 'Do you supply equipment and products?',
        a: 'We supply all professional equipment and cleaning products, with COSHH data sheets held for every product used on site.',
      },
    ],
  },
  office: {
    slug: 'office-cleaning',
    title: 'Office Cleaning',
    metaTitle: 'Office Cleaning Birmingham',
    metaDescription:
      'Professional daily, weekly and out-of-hours office cleaning in Birmingham. Clean, hygienic workplaces with vetted staff and flexible schedules.',
    eyebrow: 'Cleaning services',
    headline: 'Office cleaning that keeps your workplace sharp and healthy',
    intro:
      'Flexible daily, weekly or out-of-hours office cleaning for businesses of every size — from small serviced suites to multi-floor headquarters.',
    image: '/images/office.png',
    imageAlt: 'Cleaner wearing gloves wiping down an office desk and keyboard',
    summary: 'Flexible daily and out-of-hours cleaning for offices of every size.',
    overview: [
      'A clean office supports productivity, protects staff health and makes the right impression on clients. Our office cleaning teams follow an agreed checklist on every visit, with particular focus on high-touch areas such as desks, door handles, phones and shared equipment.',
      'Whether you need a daily evening clean or a weekly refresh, we tailor the frequency and scope to your budget and occupancy, and we can adjust quickly as your needs change.',
    ],
    includes: [
      {
        title: 'Workspaces',
        items: [
          'Desk and workstation wipe-downs',
          'Sanitising keyboards, phones and touch points',
          'Meeting rooms reset and tidied',
          'Bin emptying and recycling',
        ],
      },
      {
        title: 'Shared facilities',
        items: [
          'Kitchen, fridge and microwave cleaning',
          'Washroom cleaning and consumables restocking',
          'Vacuuming, mopping and floor care',
          'Reception and entrance presentation',
        ],
      },
    ],
    idealFor: ['Corporate offices', 'Serviced offices', 'Agencies & studios', 'Charity offices', 'Council offices'],
    process: [
      { title: 'Consultation', text: 'We discuss your office layout, occupancy and preferred cleaning times.' },
      { title: 'Tailored checklist', text: 'We create a task checklist covering every room and frequency.' },
      { title: 'Dedicated cleaners', text: 'The same trusted cleaners attend, with keyholding and alarm procedures agreed.' },
      { title: 'Regular reviews', text: 'Supervisor spot checks and simple feedback channels keep standards high.' },
    ],
    faqs: [
      {
        q: 'Can you hold keys and alarm codes?',
        a: 'Yes. We operate a secure key-holding procedure, and only vetted staff named on your contract will have access.',
      },
      {
        q: 'Is there a minimum contract length?',
        a: 'We offer flexible agreements. Contact us to discuss rolling or fixed-term arrangements that suit your business.',
      },
      {
        q: 'Can I add one-off deep cleans?',
        a: 'Absolutely. Many office clients add periodic carpet, window or deep cleans alongside their regular service.',
      },
    ],
  },
  communal: {
    slug: 'communal-area-cleaning',
    title: 'Communal Area Cleaning',
    metaTitle: 'Communal Area Cleaning for Housing Associations & Landlords',
    metaDescription:
      'Communal area, stairwell and block cleaning for housing associations, councils, managing agents and landlords in Birmingham and the West Midlands.',
    eyebrow: 'Cleaning services',
    headline: 'Communal area cleaning for residential blocks and estates',
    intro:
      'Safe, clean and welcoming shared spaces for residents — stairwells, landings, entrances, lifts and bin stores maintained to a consistent, auditable standard.',
    image: '/images/hero-communal.png',
    imageAlt: 'Cleaner mopping the communal hallway of a residential apartment building',
    summary: 'Stairwells, entrances, lifts and bin stores for residential blocks.',
    overview: [
      'Housing associations, councils, managing agents and landlords rely on us to keep communal areas clean, safe and presentable for residents. Clean shared spaces reduce complaints, deter anti-social behaviour and help protect the fabric of the building.',
      'We work to agreed frequencies, record each visit and report issues we spot on site — such as fly-tipping, damage, graffiti or fire safety concerns — so your housing or property team can respond quickly.',
    ],
    includes: [
      {
        title: 'Internal communal areas',
        items: [
          'Stairwells, landings and corridors',
          'Entrance halls, doors and glazing',
          'Lift cars, buttons and doors',
          'Handrails, light switches and touch points',
        ],
      },
      {
        title: 'External & ancillary areas',
        items: [
          'Bin store cleaning and washing',
          'Litter picking around entrances and paths',
          'Cobweb and high-level dust removal',
          'Reporting of repairs, hazards and fly-tipping',
        ],
      },
    ],
    idealFor: ['Housing associations', 'Council housing blocks', 'Managing agents', 'Private landlords', 'Supported living schemes'],
    process: [
      { title: 'Block review', text: 'We walk each block to agree scope, frequency and any access needs.' },
      { title: 'Schedule', text: 'A visit schedule is set per block, with residents’ needs in mind.' },
      { title: 'Visit records', text: 'Every visit is logged so you have a clear audit trail of service delivery.' },
      { title: 'Issue reporting', text: 'We report hazards, damage and fly-tipping promptly to your team.' },
    ],
    faqs: [
      {
        q: 'Can you service multiple blocks across a region?',
        a: 'Yes. We can schedule and manage portfolios of blocks across Birmingham and the West Midlands, with reporting by site.',
      },
      {
        q: 'Do you provide evidence of each clean?',
        a: 'We record visits and can provide reports to support your contract management and resident communications.',
      },
      {
        q: 'Are your staff vetted?',
        a: 'All staff are background checked, trained and supervised, and carry identification when working in residential buildings.',
      },
    ],
  },
  deep: {
    slug: 'deep-cleaning',
    title: 'Deep Cleaning',
    metaTitle: 'Deep Cleaning Services Birmingham',
    metaDescription:
      'Thorough one-off deep cleaning for void properties, end of tenancy, offices, schools and kitchens across Birmingham and the West Midlands.',
    eyebrow: 'Cleaning services',
    headline: 'Thorough deep cleaning for properties, voids and workplaces',
    intro:
      'Intensive top-to-bottom cleaning for void properties, end of tenancy, post-refurbishment, kitchens and buildings that need a fresh start.',
    image: '/images/deep-cleaning.png',
    imageAlt: 'Cleaner deep cleaning a kitchen oven and wall tiles',
    summary: 'Intensive one-off cleans for voids, tenancy changes and refurbishments.',
    overview: [
      'Deep cleaning goes far beyond routine cleaning. Our teams tackle built-up grime, limescale, grease and hidden dirt in the areas regular cleaning cannot reach, leaving properties ready for new tenants, reopening or inspection.',
      'We regularly support housing providers and landlords with void property cleans, helping to reduce turnaround times between tenancies. We also deliver school holiday deep cleans and post-construction cleans for contractors.',
    ],
    includes: [
      {
        title: 'Kitchens & bathrooms',
        items: [
          'Degreasing ovens, hobs, extractors and tiles',
          'Descaling taps, showers, toilets and sinks',
          'Inside and outside of cupboards and units',
          'Appliance cleaning inside and out',
        ],
      },
      {
        title: 'Whole-property cleaning',
        items: [
          'Skirting boards, doors, frames and radiators',
          'Internal windows, sills and tracks',
          'High-level dusting and cobweb removal',
          'Hard floor scrubbing and carpet vacuuming',
        ],
      },
    ],
    idealFor: ['Void properties', 'End of tenancy', 'Post-refurbishment', 'School holidays', 'Commercial kitchens'],
    process: [
      { title: 'Assessment', text: 'We review the property in person or from photos to understand the scope.' },
      { title: 'Fixed quote', text: 'You receive a clear quote and a confirmed date and time.' },
      { title: 'Deep clean', text: 'A trained team completes every task on the agreed checklist.' },
      { title: 'Sign-off', text: 'We walk through the finished clean and resolve anything you raise.' },
    ],
    faqs: [
      {
        q: 'How quickly can you turn around a void property?',
        a: 'We aim to schedule void cleans quickly to help reduce rent loss. Contact us with your requirements and we will confirm availability.',
      },
      {
        q: 'Do you clean properties for private customers?',
        a: 'Yes. Alongside landlords and housing providers, we deliver deep cleans for private homeowners and tenants.',
      },
      {
        q: 'Do I need to be present?',
        a: 'Not necessarily. We can collect keys or work with your agent, and confirm completion with photographs on request.',
      },
    ],
  },
  community: {
    slug: 'community-support',
    title: 'Community Support',
    metaTitle: 'Non-Regulated Community Support Services Birmingham',
    metaDescription:
      'Non-regulated community support in Birmingham: companionship, shopping, domestic help, appointment accompaniment and help to live independently. No personal care.',
    eyebrow: 'Support services',
    headline: 'Practical, non-regulated community support',
    intro:
      'Friendly, reliable help that enables people to stay independent, connected and confident in their own homes and communities.',
    image: '/images/hero-community.png',
    imageAlt: 'Support worker helping an older man carry shopping to his front door',
    summary: 'Companionship, shopping and practical help at home. No personal care.',
    notice:
      'Our community support services are non-regulated and do not include personal care. We do not provide washing, dressing, toileting, medication administration or any other activity regulated by the Care Quality Commission (CQC).',
    overview: [
      'Our community support service provides practical, everyday help to individuals, families and commissioning organisations. We support older people, people living with disabilities, and anyone who would benefit from a helping hand to manage day-to-day tasks and stay socially connected.',
      'Support is arranged around the individual, delivered by vetted and trained staff, and can be commissioned by councils, housing providers, charities or privately by families.',
    ],
    includes: [
      {
        title: 'Practical help',
        items: [
          'Domestic help and light housekeeping',
          'Shopping and errands',
          'Help with meal planning and preparation',
          'Support with letters, forms and household admin',
        ],
      },
      {
        title: 'Staying connected',
        items: [
          'Companionship visits',
          'Accompanying to appointments and activities',
          'Support to access community groups and services',
          'Tenancy sustainment and settling-in support',
        ],
      },
    ],
    idealFor: ['Older people', 'Adults living independently', 'Housing providers', 'Council commissioners', 'Families & carers'],
    process: [
      { title: 'Initial conversation', text: 'We talk about the support needed, preferences and suitability.' },
      { title: 'Support plan', text: 'We agree tasks, visit times and a named support worker.' },
      { title: 'Regular visits', text: 'Consistent, friendly staff deliver the agreed practical support.' },
      { title: 'Review', text: 'We review regularly and signpost to regulated services where needed.' },
    ],
    faqs: [
      {
        q: 'Do you provide personal care?',
        a: 'No. Our services are non-regulated and do not include personal care such as washing, dressing, toileting or medication. Where personal care is needed, we will signpost to appropriate CQC-registered providers.',
      },
      {
        q: 'Who can arrange support?',
        a: 'Support can be arranged by individuals, family members, councils, housing associations and charities.',
      },
      {
        q: 'Are staff DBS checked?',
        a: 'Yes. All community support staff complete enhanced background checks, safeguarding training and an induction before working with clients.',
      },
    ],
  },
  staffing: {
    slug: 'staffing-recruitment',
    title: 'Staffing & Recruitment',
    metaTitle: 'Cleaning & Support Staffing and Recruitment West Midlands',
    metaDescription:
      'Temporary, contract and permanent cleaning, facilities and non-regulated support staff for councils, schools, housing associations and businesses in the West Midlands.',
    eyebrow: 'Support services',
    headline: 'Reliable staffing and recruitment for cleaning and support roles',
    intro:
      'Vetted, trained and ready-to-work staff for temporary cover, seasonal peaks, ongoing contracts and permanent placements.',
    image: '/images/staffing.png',
    imageAlt: 'Team of cleaning and facilities staff in navy uniforms receiving a briefing',
    summary: 'Vetted cleaning, facilities and support staff for temporary and permanent roles.',
    overview: [
      'Finding dependable staff at short notice is a challenge for many organisations. Sparkle Hub Services supplies vetted cleaners, caretakers, facilities assistants and non-regulated support workers to councils, schools, housing associations and businesses across the West Midlands.',
      'We handle sourcing, right-to-work checks, references and induction, so the people who arrive on site are ready to work and understand your expectations.',
    ],
    includes: [
      {
        title: 'Roles we supply',
        items: [
          'Cleaners and cleaning supervisors',
          'Caretakers and site assistants',
          'Facilities and housekeeping staff',
          'Non-regulated community support workers',
        ],
      },
      {
        title: 'How we support you',
        items: [
          'Short-notice and emergency cover',
          'Temporary, temp-to-perm and permanent roles',
          'Right-to-work, reference and background checks',
          'Inductions, uniforms and timesheet management',
        ],
      },
    ],
    idealFor: ['Councils', 'Schools & academies', 'Housing associations', 'Facilities managers', 'Businesses'],
    process: [
      { title: 'Requirements', text: 'Tell us the role, hours, location and any specific skills required.' },
      { title: 'Shortlist', text: 'We match suitable, pre-vetted candidates from our talent pool.' },
      { title: 'Placement', text: 'Staff arrive briefed, equipped and ready to work.' },
      { title: 'Ongoing support', text: 'We stay in touch to make sure the placement works for everyone.' },
    ],
    faqs: [
      {
        q: 'How quickly can you supply staff?',
        a: 'For many roles we can provide cover at short notice. Get in touch with your requirements and we will confirm availability.',
      },
      {
        q: 'What checks do you carry out?',
        a: 'We complete right-to-work checks, references and appropriate DBS checks for the role, along with an induction.',
      },
      {
        q: 'Can temporary staff become permanent?',
        a: 'Yes. We offer temp-to-perm arrangements so you can find the right long-term fit.',
      },
    ],
  },
}

export const serviceCards = [
  services.commercial,
  services.office,
  services.communal,
  services.deep,
  services.community,
  services.staffing,
]
