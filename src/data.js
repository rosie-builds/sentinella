export const nav = [
  { id: 'services', label: 'Services' },
  { id: 'fleet', label: 'Fleet' },
  { id: 'capability', label: 'Capability' },
  { id: 'team', label: 'Team' },
  { id: 'coverage', label: 'Coverage' },
  { id: 'compliance', label: 'Compliance' }
]

export const stats = [
  { value: 24, suffix: '/7', label: 'Operations desk', note: 'Staffed in Milan, year round' },
  { value: 18, suffix: '', label: 'Years operating', note: 'Private clients since 2008' },
  { value: 42, suffix: '', label: 'Licensed operators', note: 'Vetted and re-screened' },
  { value: 9, suffix: '', label: 'Armored vehicles', note: 'VR7 to VR9 certified' }
]

export const services = [
  {
    id: 'close-protection',
    index: '01',
    title: 'Close Protection',
    image: '/images/svc-close.jpg',
    alt: 'Close protection officer holding a car door open at dusk',
    lead: 'One-to-one and team-based protection for principals, executives and visiting delegations.',
    body:
      'Advance work, route planning and a single point of command. Our protective teams work in plain clothes, integrate with household staff and travel ahead of the principal so that the day moves without friction.',
    points: ['Advance and recces', 'Residential and travel cover', 'Family and dependants']
  },
  {
    id: 'armed-teams',
    index: '02',
    title: 'Armed Security Teams',
    image: '/images/svc-armed.jpg',
    alt: 'Armed security officers at the gate of a private villa at dusk',
    lead: 'Licensed armed officers for static and mobile assignments, deployed with full documentation.',
    body:
      'Every armed deployment carries the authorisation required under Italian law, with named operators, registered equipment and a written assignment order. Teams report through a single supervisor and a daily situation report.',
    points: ['Static and patrol', 'Authorised deployments', 'Supervisor-led teams']
  },
  {
    id: 'armored-transport',
    index: '03',
    title: 'Armored Transport',
    image: '/images/svc-transport.jpg',
    alt: 'Armored convoy on an Italian motorway at dusk',
    lead: 'Protected movement of people and valuables between residences, airports, hotels and venues.',
    body:
      'Routes are planned the day before and driven twice. Vehicles are crewed by a driver and a protection officer, tracked by our operations desk and supported by a follow car when the profile requires it.',
    points: ['Airport and venue transfers', 'Convoy planning', 'Live vehicle tracking']
  },
  {
    id: 'residential',
    index: '04',
    title: 'Residential and Estate',
    image: '/images/svc-estate.jpg',
    alt: 'Private villa on Lake Como with a security officer at the gate',
    lead: 'Permanent and seasonal coverage for private estates, villas and family compounds.',
    body:
      'We start with a perimeter and access assessment, then agree a staffing model for the season. Guards are briefed on household routine, staff vetting is supported, and coverage scales for arrivals and events.',
    points: ['Perimeter assessment', 'Seasonal staffing', 'Staff vetting support']
  },
  {
    id: 'events',
    index: '05',
    title: 'Event Security',
    image: '/images/svc-events.jpg',
    alt: 'Discreet security officers at a candlelit reception in a Florentine palazzo',
    lead: 'Discreet coverage for private events, weddings, galas and corporate gatherings.',
    body:
      'Guest screening, access control and protection of principals, delivered without visible presence where the occasion calls for it. We coordinate with venue management, caterers and local police in advance.',
    points: ['Guest and access control', 'Principal protection', 'Venue liaison']
  },
  {
    id: 'consulting',
    index: '06',
    title: 'Risk Consulting',
    image: '/images/svc-consult.jpg',
    alt: 'Security operations room with screens showing a map of northern Italy',
    lead: 'Threat assessment, travel planning and security audits for individuals and family offices.',
    body:
      'A written assessment of exposure, an itinerary review before travel, and practical recommendations that a household or a company can act on. Reports are short, sourced and reviewed with the client in person.',
    points: ['Threat assessment', 'Travel risk planning', 'Site and residence audits']
  }
]

export const fleet = [
  {
    id: 'suv',
    name: 'Sentinel SUV',
    role: 'Principal vehicle',
    image: '/images/fleet-suv.jpg',
    alt: 'Black armored SUV in a studio setting',
    summary:
      'The standard principal vehicle for city and intercity movement. High seating position, discreet silhouette and full protection for four.',
    specs: [
      ['Protection level', 'VR7 (EN 1522 FB7)'],
      ['Curb weight', '3,850 kg'],
      ['Capacity', 'Principal + 3, or 2 + protection officer'],
      ['Glazing', '42 mm multi-layer ballistic glass'],
      ['Mobility', 'Run-flat inserts, reinforced suspension'],
      ['Comms', 'Encrypted radio, vehicle tracking']
    ]
  },
  {
    id: 'sedan',
    name: 'Executive Sedan',
    role: 'Discreet movement',
    image: '/images/fleet-sedan.jpg',
    alt: 'Black armored executive sedan in a studio setting',
    summary:
      'For meetings and arrivals where an SUV draws the wrong kind of attention. The highest protection level in the fleet in a low-profile body.',
    specs: [
      ['Protection level', 'VR9 (EN 1522 FB9)'],
      ['Curb weight', '4,300 kg'],
      ['Capacity', 'Principal + 2, or 1 + protection officer'],
      ['Glazing', '52 mm multi-layer ballistic glass'],
      ['Mobility', 'Run-flat inserts, uprated brakes'],
      ['Comms', 'Encrypted radio, vehicle tracking']
    ]
  },
  {
    id: 'van',
    name: 'Protected MPV',
    role: 'Family and luggage',
    image: '/images/fleet-van.jpg',
    alt: 'Black armored passenger van in a studio setting',
    summary:
      'Used for family movement, airport runs and delegations. Seats six with luggage, with a dedicated seat for a protection officer.',
    specs: [
      ['Protection level', 'VR7 (EN 1522 FB7)'],
      ['Curb weight', '4,600 kg'],
      ['Capacity', 'Principal + 5, or 4 + protection officer'],
      ['Glazing', '38 mm multi-layer ballistic glass'],
      ['Mobility', 'Run-flat inserts, reinforced floor'],
      ['Comms', 'Encrypted radio, vehicle tracking']
    ]
  },
  {
    id: 'command',
    name: 'Command Vehicle',
    role: 'Operations support',
    image: '/images/fleet-interior.jpg',
    alt: 'Interior of an armored executive vehicle with communications equipment',
    summary:
      'A mobile operations post for larger assignments. Carries the supervisor, communications and medical support for the convoy.',
    specs: [
      ['Protection level', 'VR7 (EN 1522 FB7)'],
      ['Curb weight', '3,950 kg'],
      ['Capacity', 'Supervisor + 3'],
      ['Equipment', 'Radio net, route monitoring, trauma kit'],
      ['Mobility', 'Run-flat inserts, auxiliary power'],
      ['Comms', 'Satellite backup, operations desk link']
    ]
  }
]

export const capability = [
  {
    title: 'Ballistic protection',
    text: 'Certified plates, helmets and soft armor selected for the role, fitted to the operator and replaced on a fixed cycle.'
  },
  {
    title: 'Communications',
    text: 'Encrypted radio nets, vehicle tracking and a 24/7 operations desk that holds the plan, the routes and the contacts.'
  },
  {
    title: 'Medical response',
    text: 'Every operator is trained in tactical casualty care. Trauma kits travel in every vehicle and are checked weekly.'
  },
  {
    title: 'Driving and drills',
    text: 'More than 200 hours of annual training: defensive and evasive driving, protection drills, first response and the legal framework.'
  },
  {
    title: 'Licensing discipline',
    text: 'Armed assignments run only under a valid authorisation, with named operators, registered equipment and a written order.'
  }
]

export const team = [
  {
    name: 'Marco Bellini',
    role: 'Director of Operations',
    image: '/images/team-1.jpg',
    alt: 'Portrait of Marco Bellini, Director of Operations',
    bio:
      'Twenty two years in protective work, first with the Carabinieri special intervention group and then in the private sector. He has led protection details for visiting delegations, industrial families and public figures across northern Italy.',
    facts: [
      ['Experience', '22 years'],
      ['Background', 'Carabinieri, special intervention'],
      ['Speciality', 'Close protection command']
    ]
  },
  {
    name: 'Giulia Ferraro',
    role: 'Head of Protective Intelligence',
    image: '/images/team-2.jpg',
    alt: 'Portrait of Giulia Ferraro, Head of Protective Intelligence',
    bio:
      'Fourteen years in corporate and private security, with a background in risk analysis for a Milan advisory firm. She runs advance planning, threat assessment and the reporting that clients receive after each assignment.',
    facts: [
      ['Experience', '14 years'],
      ['Background', 'Corporate risk advisory'],
      ['Speciality', 'Threat and travel assessment']
    ]
  },
  {
    name: 'Andrea Costa',
    role: 'Fleet and Training Officer',
    image: '/images/team-3.jpg',
    alt: 'Portrait of Andrea Costa, Fleet and Training Officer',
    bio:
      'Twelve years in protective driving and armored vehicle operations. He maintains the fleet, certifies every driver in the company and instructs the evasive and convoy programmes.',
    facts: [
      ['Experience', '12 years'],
      ['Background', 'Protective driving instruction'],
      ['Speciality', 'Armored vehicle operations']
    ]
  }
]

export const cities = [
  {
    name: 'Milan',
    region: 'Lombardy',
    note: 'Head office, operations desk and principal fleet.',
    response: '30 min',
    detail: 'Full team, fleet and command available. Coverage for the city centre, Malpensa and Linate transfers.'
  },
  {
    name: 'Rome',
    region: 'Lazio',
    note: 'Resident team, diplomatic and institutional work.',
    response: '45 min',
    detail: 'Protective teams and two armored vehicles based in the city, with support for Ciampino and Fiumicino arrivals.'
  },
  {
    name: 'Florence',
    region: 'Tuscany',
    note: 'Events, weddings and estate coverage.',
    response: '40 min',
    detail: 'Event teams and estate staffing across Tuscany, with advance work included for venues outside the city.'
  },
  {
    name: 'Lake Como',
    region: 'Lombardy',
    note: 'Seasonal residences and villa security.',
    response: '35 min',
    detail: 'Seasonal villa coverage, waterfront access control and discreet movement between properties.'
  }
]

export const compliance = [
  {
    title: 'Licensed private security',
    text: 'Operating under the Italian consolidated public security law (TULPS, articles 133 and 134), with municipal authorisation for each armed assignment.'
  },
  {
    title: 'Insurance',
    text: 'Public liability and professional indemnity cover of EUR 5,000,000 per incident, with certificates available on request.'
  },
  {
    title: 'Vetted personnel',
    text: 'Criminal record certificates, reference checks and periodic re-screening for every operator, including seasonal staff.'
  },
  {
    title: 'Confidentiality',
    text: 'Mutual non-disclosure agreements as standard. Client identities, movements and residences are never disclosed.'
  },
  {
    title: 'Data protection',
    text: 'GDPR-aligned handling of personal data, with defined retention limits and documented processing for each client.'
  },
  {
    title: 'Incident reporting',
    text: 'A written report within 24 hours of any deviation from plan, plus a monthly security review with the client.'
  }
]

export const credentials = [
  'EN 1522 FB7',
  'EN 1522 FB9',
  'TULPS art. 134',
  'GDPR aligned',
  'ISO 18788 principles',
  'EUR 5M liability'
]
