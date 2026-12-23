export type Policy = {
  slug: string
  title: string
  summary: string
  updated: string
  sections: { heading: string; paragraphs?: string[]; points?: string[] }[]
}

const REVIEWED = 'December 2026'

export const policies: Policy[] = [
  {
    slug: 'health-and-safety',
    title: 'Health and Safety Policy',
    summary:
      'How we protect our staff, clients and the public through risk assessment, COSHH controls, training and safe systems of work.',
    updated: REVIEWED,
    sections: [
      {
        heading: 'Policy statement',
        paragraphs: [
          'Sparkle Hub Services Ltd is committed to providing a safe and healthy working environment for our employees, clients, residents, pupils and members of the public who may be affected by our work. We comply with the Health and Safety at Work etc. Act 1974, the Management of Health and Safety at Work Regulations 1999 and all associated legislation.',
        ],
      },
      {
        heading: 'Our commitments',
        points: [
          'Carry out site-specific risk assessments and method statements before work begins and review them when conditions change.',
          'Assess every cleaning product under the Control of Substances Hazardous to Health (COSHH) Regulations and hold current safety data sheets.',
          'Provide suitable personal protective equipment free of charge and train staff in its correct use.',
          'Use wet-floor signage, colour-coded equipment and safe manual handling practices on every site.',
          'Maintain, inspect and PAT test electrical equipment at appropriate intervals.',
          'Record, investigate and learn from all accidents, incidents and near misses, reporting under RIDDOR where required.',
          'Hold employers’ liability and public liability insurance and make certificates available to clients.',
        ],
      },
      {
        heading: 'Responsibilities',
        paragraphs: [
          'The Director holds overall responsibility for health and safety. Supervisors are responsible for ensuring safe systems of work are followed on site. Every employee must take reasonable care of themselves and others, follow training and instructions, and report hazards or unsafe conditions immediately.',
        ],
      },
      {
        heading: 'Training',
        paragraphs: [
          'All staff complete an induction covering site rules, COSHH, PPE, slips and trips, manual handling, lone working and fire procedures before starting work. Refresher training is delivered at least annually.',
        ],
      },
    ],
  },
  {
    slug: 'equality-diversity-and-inclusion',
    title: 'Equality, Diversity and Inclusion Policy',
    summary:
      'Our commitment to fair treatment, dignity and respect for every employee, applicant, client and member of the community.',
    updated: REVIEWED,
    sections: [
      {
        heading: 'Policy statement',
        paragraphs: [
          'Sparkle Hub Services Ltd values the diversity of the communities we serve across Birmingham and the West Midlands. We are committed to equality of opportunity and to creating a workplace and service where everyone is treated with dignity and respect, in line with the Equality Act 2010.',
        ],
      },
      {
        heading: 'Protected characteristics',
        paragraphs: [
          'We will not discriminate, directly or indirectly, on the grounds of age, disability, gender reassignment, marriage and civil partnership, pregnancy and maternity, race, religion or belief, sex or sexual orientation.',
        ],
      },
      {
        heading: 'Our commitments',
        points: [
          'Recruit, train and promote people fairly, based on ability and the requirements of the role.',
          'Make reasonable adjustments for employees and applicants with disabilities.',
          'Deliver services that respect the cultural, religious and personal needs of the people we support.',
          'Treat harassment, bullying and victimisation as serious misconduct.',
          'Provide equality and inclusion training for all staff as part of induction.',
          'Monitor and review this policy to ensure it remains effective.',
        ],
      },
      {
        heading: 'Raising a concern',
        paragraphs: [
          'Anyone who believes they have been treated unfairly can raise the matter with a manager or by email. All concerns will be handled confidentially and without fear of victimisation.',
        ],
      },
    ],
  },
  {
    slug: 'adult-safeguarding',
    title: 'Adult Safeguarding Policy',
    summary:
      'How we prevent, recognise and respond to abuse or neglect of adults at risk, including in our community support work.',
    updated: REVIEWED,
    sections: [
      {
        heading: 'Policy statement',
        paragraphs: [
          'Sparkle Hub Services Ltd believes everyone has the right to live free from abuse and neglect. We are committed to safeguarding adults at risk in line with the Care Act 2014 and the procedures of the Birmingham Safeguarding Adults Board and neighbouring West Midlands boards.',
        ],
      },
      {
        heading: 'Scope of our services',
        paragraphs: [
          'Our community support services are non-regulated and do not include personal care. We do not provide washing, dressing, toileting, medication administration or any other activity regulated by the Care Quality Commission (CQC). Where personal care appears to be needed, we signpost to appropriate CQC-registered providers.',
        ],
      },
      {
        heading: 'Safe recruitment',
        points: [
          'Enhanced DBS checks for all staff working with adults at risk or in schools.',
          'Two satisfactory references and right-to-work checks before employment begins.',
          'Safeguarding training at induction, with annual refresher training.',
          'Clear professional boundaries, including on gifts, money and personal contact.',
        ],
      },
      {
        heading: 'Recognising and reporting abuse',
        paragraphs: [
          'Staff are trained to recognise the types of abuse, including physical, emotional, financial, sexual, discriminatory and organisational abuse, neglect, self-neglect, modern slavery and domestic abuse.',
          'Any concern must be reported the same day to our Designated Safeguarding Lead. Where someone is in immediate danger, staff must call 999 first. Concerns are referred to the relevant local authority safeguarding team and records are kept securely.',
        ],
      },
    ],
  },
  {
    slug: 'privacy-and-data-protection',
    title: 'Privacy and Data Protection Policy',
    summary:
      'How we collect, use, store and protect personal information in line with UK GDPR and the Data Protection Act 2018.',
    updated: REVIEWED,
    sections: [
      {
        heading: 'Who we are',
        paragraphs: [
          'Sparkle Hub Services Ltd is the data controller for personal information collected through this website, enquiries, job applications and the delivery of our services.',
        ],
      },
      {
        heading: 'Information we collect',
        points: [
          'Contact details you provide when you request a quote, enquire or apply for a job.',
          'Information about your site, building or support needs so we can prepare a quotation.',
          'Employment information, references and DBS results for job applicants and staff.',
          'Basic, anonymous website usage information to help us improve the site.',
        ],
      },
      {
        heading: 'How we use it',
        paragraphs: [
          'We use your information only to respond to your enquiry, provide our services, manage employment and meet our legal obligations. We never sell your data or share it for marketing purposes. Information is shared only with service providers who help us operate, and with authorities where the law requires it.',
        ],
      },
      {
        heading: 'Your rights',
        paragraphs: [
          'You have the right to access, correct or delete your personal data, to object to or restrict its use, and to complain to the Information Commissioner’s Office (ico.org.uk). To exercise any of these rights, email us using the details below.',
        ],
      },
      {
        heading: 'Retention and security',
        paragraphs: [
          'Personal information is stored securely, accessed only by authorised staff and kept no longer than necessary. Enquiries that do not lead to work are deleted within 12 months.',
        ],
      },
    ],
  },
  {
    slug: 'complaints',
    title: 'Complaints Policy',
    summary: 'A clear, fair process for raising concerns about our services, with set timescales for our response.',
    updated: REVIEWED,
    sections: [
      {
        heading: 'Our approach',
        paragraphs: [
          'We welcome feedback and treat every complaint as an opportunity to improve. Raising a complaint will never affect the service you or the person you represent receives.',
        ],
      },
      {
        heading: 'How to complain',
        paragraphs: [
          'You can raise a complaint by phone, by email or in person with your supervisor or account manager. Please give us as much detail as possible, including the site, date and what happened.',
        ],
      },
      {
        heading: 'What happens next',
        points: [
          'We acknowledge your complaint within 2 working days.',
          'A manager investigates and keeps you informed of progress.',
          'We provide a full written response within 10 working days, or explain why more time is needed.',
          'If you remain unhappy, the complaint is reviewed by the Director, whose decision is final.',
          'Complaints relating to safeguarding are handled under our Adult Safeguarding Policy.',
        ],
      },
      {
        heading: 'Learning from complaints',
        paragraphs: [
          'Every complaint is logged and reviewed so that we can identify trends, share learning with our teams and prevent the issue from happening again.',
        ],
      },
    ],
  },
  {
    slug: 'environmental-and-sustainability',
    title: 'Environmental and Sustainability Policy',
    summary: 'Our steps to reduce the environmental impact of our cleaning and support services across the West Midlands.',
    updated: REVIEWED,
    sections: [
      {
        heading: 'Policy statement',
        paragraphs: [
          'Sparkle Hub Services Ltd recognises that cleaning services affect the environment through the products, water, energy and travel we use. We are committed to reducing that impact and to complying with all relevant environmental legislation.',
        ],
      },
      {
        heading: 'Our commitments',
        points: [
          'Choose concentrated, biodegradable and eco-labelled cleaning products wherever practical.',
          'Use accurate dilution systems and microfibre cloths to reduce chemical and water use.',
          'Support recycling and correct waste segregation at client sites.',
          'Plan staff rotas and routes to reduce travel, and encourage public transport where possible.',
          'Maintain equipment so it runs efficiently and lasts longer.',
          'Train staff in sustainable cleaning practices.',
        ],
      },
      {
        heading: 'Review',
        paragraphs: [
          'We review our environmental performance and this policy annually and welcome suggestions from clients and staff.',
        ],
      },
    ],
  },
]

export function getPolicy(slug: string) {
  return policies.find((p) => p.slug === slug)
}
