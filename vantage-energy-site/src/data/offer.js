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
    profile: { cost: 'Lowest', savings: 'Good', payback: 'Fastest' },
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
    profile: { cost: 'Moderate', savings: 'Better', payback: 'Medium' },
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
    profile: { cost: 'Highest', savings: 'Best', payback: 'Longest' },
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
    gets: 'Audit report',
  },
  {
    title: 'Design',
    text: 'We turn what we found into three savings packages, each with a fixed price, yearly savings, payback and the incentives that apply.',
    gets: '3 priced packages',
  },
  {
    title: 'Install',
    text: 'Licensed, insured crews do the work, with permitted work overseen by our Supervisor of Record. We pull permits and schedule around your tenants.',
    gets: 'Finished, permitted work',
  },
  {
    title: 'Verify',
    text: 'We compare your bills before and after, file rebate and city paperwork, and send you the results.',
    gets: 'Before-and-after savings report',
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

/*
  BILL BREAKDOWN (homepage "where your bill goes" tool)
  Shares: U.S. EIA, 2018 Commercial Buildings Energy Consumption Survey, office buildings
  (space heating 30%, ventilation 20%, lighting 12%, everything else 38%).
  https://www.eia.gov/consumption/commercial/pba/office.php
  Cuts per package are illustrative assumptions, in line with the case studies.
  The dollar split follows energy share; real bills vary with your utility rates.
*/
export const endUses = [
  { key: 'heat', name: 'Heating', share: 0.30, cut: [0, 0.10, 0.20, 0.45] },
  { key: 'fans', name: 'Fans and fresh air', share: 0.20, cut: [0, 0.15, 0.40, 0.50] },
  { key: 'light', name: 'Lighting', share: 0.12, cut: [0, 0.50, 0.55, 0.60] },
  { key: 'other', name: 'Cooling, hot water and equipment', share: 0.38, cut: [0, 0.05, 0.15, 0.25] },
];
