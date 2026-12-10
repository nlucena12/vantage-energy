// The three savings packages, the process steps and the full list of services.
// Edit wording here and every page that shows them updates.

export const packages = [
  {
    n: '1',
    name: 'Quick wins',
    for: 'Best when you want lower bills fast, with little cost and no disruption.',
    includes: [
      'LED lighting where fixtures are still old',
      'Sensors that turn lights off in empty rooms',
      'Heating and cooling schedules set to when people are actually there',
      'Tune-ups and repairs to units that waste energy',
    ],
    depth: 1,
    eg: { cost: '$46k', saves: '$13.5k', payback: '3.4 yrs' },
  },
  {
    n: '2',
    name: 'Core upgrade',
    for: 'Best when heating and cooling units are aging and you would rather replace them on your schedule.',
    includes: [
      'Everything in Quick wins',
      'High-efficiency rooftop units, sized to the building',
      'Smart controls added to units that still have life left',
      'Water heater and building controls upgrades',
    ],
    depth: 2,
    eg: { cost: '$185k', saves: '$27k', payback: '6.9 yrs' },
    featured: true,
  },
  {
    n: '3',
    name: 'Whole building',
    for: 'Best when you want the lowest long-term bills, or have a city energy rule to meet.',
    includes: [
      'Everything in Core upgrade',
      'Electric heat pumps in place of gas heating',
      'Insulation, air sealing and window fixes where they pay',
      'A phased plan you can budget for over several years',
    ],
    depth: 3,
    eg: { cost: '$410k', saves: '$38k', payback: '10.8 yrs' },
  },
];

export const alwaysIncluded = [
  'One fixed price',
  'Yearly savings estimate',
  'Payback in years',
  'Incentives we found',
  'One contract',
];

export const steps = [
  {
    title: 'Audit',
    text: 'We start with your utility bills, then walk the building and audit it the ASHRAE way: every light, unit, control and schedule.',
    you: 'Send the address and give us access for a few hours.',
  },
  {
    title: 'Design',
    text: 'We turn what we found into three savings packages, each with a fixed price, yearly savings, payback and the incentives that apply.',
    you: 'Pick a package, or mix and match.',
  },
  {
    title: 'Install',
    text: 'Licensed, insured crews do the work, with permitted work overseen by our Supervisor of Record. We pull permits and schedule around your tenants.',
    you: 'Nothing. You deal only with us.',
  },
  {
    title: 'Verify',
    text: 'We compare your bills before and after, file rebate and city paperwork, and send you the results.',
    you: 'Watch the bills come in lower.',
  },
];

export const services = [
  {
    group: 'Audits & planning',
    items: [
      { name: 'Utility bill review', text: 'We read 12 to 24 months of bills to find waste, spikes and rate problems.' },
      { name: 'Energy audits', text: 'Walk-through (ASHRAE Level 1) or detailed (ASHRAE Level 2) audits that price every fix.' },
      { name: 'Savings packages', text: 'Three clear options, each with a price, yearly savings and payback.' },
      { name: 'Incentive search', text: 'We find utility rebates, city and state programs and tax incentives that apply.' },
    ],
  },
  {
    group: 'Lighting',
    items: [
      { name: 'LED fixtures and retrofit kits', text: 'New LED fixtures or proper retrofit kits. Never bargain tubes wired into old ballasts.' },
      { name: 'Lighting controls', text: 'Motion and daylight sensors and schedules, so lights are off when no one needs them.' },
      { name: 'Outdoor and parking lighting', text: 'Parking lots, building exteriors, canopies and signs.' },
    ],
  },
  {
    group: 'Heating & cooling',
    items: [
      { name: 'Rooftop unit replacement', text: 'High-efficiency units, sized to the building, replaced before they fail.' },
      { name: 'Heat pump conversions', text: 'Electric heating and cooling in place of gas furnaces and boilers.' },
      { name: 'Controls on existing units', text: 'Variable-speed fans, free cooling with outside air and smarter fresh-air control.' },
      { name: 'Schedules and tune-ups', text: 'Thermostats and building controls set to your real hours, and units repaired so they run right.' },
    ],
  },
  {
    group: 'Other upgrades',
    items: [
      { name: 'Water heating', text: 'Heat pump water heaters and fixes to hot water systems.' },
      { name: 'Building envelope', text: 'Insulation, air sealing and window improvements where the numbers work.' },
      { name: 'Tenant spaces', text: 'Upgrades inside suites, including restaurant kitchen equipment for food tenants.' },
    ],
  },
  {
    group: 'Paperwork & proof',
    items: [
      { name: 'City energy rules', text: 'We find what your city requires and file benchmarking and compliance paperwork.' },
      { name: 'Permits and inspections', text: 'We pull permits and meet the inspectors, so you don’t have to.' },
      { name: 'Rebate applications', text: 'We fill out and track every incentive application.' },
      { name: 'Savings check after install', text: 'We compare your bills before and after and send you the results.' },
    ],
  },
];
