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
    cost: 1,
    payback: 1,
    savings: 1,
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
    cost: 2,
    payback: 2,
    savings: 2,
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
    cost: 3,
    payback: 3,
    savings: 3,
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
    title: 'Free savings check',
    you: 'Send us the building address and, if you have them, the last 12 months of utility bills.',
    we: 'Read your bills, look up your building and local energy rules, and tell you if an audit is worth doing. Free, no obligation.',
  },
  {
    title: 'Energy audit',
    you: 'Give us access for a walk-through. Most buildings take a few hours.',
    we: 'Audit the building using ASHRAE’s method, the standard engineers use: every light, unit, control and schedule. Then we work out what each fix would cost and save.',
  },
  {
    title: 'Pick a package',
    you: 'Choose one of three savings packages, or tell us to mix and match.',
    we: 'Give you a fixed price, yearly savings and payback for each package, plus the rebates and incentives that apply.',
  },
  {
    title: 'We install',
    you: 'Keep running your building. We schedule around your tenants and hours.',
    we: 'Pull permits and do the work with licensed, insured crews, overseen by our Supervisor of Record. You deal only with us.',
  },
  {
    title: 'Check the savings',
    you: 'Watch the bills come in lower.',
    we: 'Compare your bills before and after, file rebate and city paperwork, and send you a short report.',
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
