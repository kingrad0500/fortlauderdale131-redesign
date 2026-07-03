// Shared event data used by all five prototypes.
// Content preserved from https://www.131fortlauderdale.com/ — no invented features.

export const EVENT = {
	name: 'Fort Lauderdale 13.1',
	tagline: 'Running Festival',
	date: 'November 8, 2026',
	dateShort: 'Nov 8, 2026',
	dateISO: '2026-11-08T06:15:00-05:00',
	location: 'Las Olas Blvd & A1A, Fort Lauderdale Beach',
	locationShort: 'Las Olas & A1A',
	registrationUrl: 'https://runsignup.com/fortlauderdale131',
	resultsUrl: 'https://www.athlinks.com/',
};

export const RACES = [
	{
		id: 'half',
		name: 'Half Marathon',
		distance: '13.1 mi',
		startTime: '6:15 AM',
		price: '$—',
		audience: 'The signature race. Flat, fast, and oceanfront.',
	},
	{
		id: 'relay',
		name: 'Half Marathon Relay',
		distance: '2 × 6.55 mi',
		startTime: '6:15 AM',
		price: '$—',
		audience: 'Grab a partner and split the distance.',
	},
	{
		id: '10k',
		name: '10K',
		distance: '6.2 mi',
		startTime: '7:00 AM',
		price: '$—',
		audience: 'The sweet spot — a real race, done by breakfast.',
	},
	{
		id: '5k',
		name: '5K',
		distance: '3.1 mi',
		startTime: '7:00 AM',
		price: '$—',
		audience: 'Walk it, jog it, bring the kids.',
	},
];

export const SCHEDULE = [
	{
		day: 'Saturday',
		time: '8:00 AM – 6:00 PM',
		title: 'Expo & Packet Pickup',
		detail: 'Downtown Events Center, 416 NE 1st Street',
	},
	{
		day: 'Sunday',
		time: '4:30 AM',
		title: 'Final Packet Pickup',
		detail: 'Race-day pickup at the start area',
	},
	{
		day: 'Sunday',
		time: '6:15 AM',
		title: 'Half Marathon & Relay Start',
		detail: 'Las Olas Blvd & A1A',
	},
	{
		day: 'Sunday',
		time: '7:00 AM',
		title: '10K & 5K Start · Beach Festival Opens',
		detail: 'Las Olas Oceanside Park',
	},
];

export const COURSE_HIGHLIGHTS = [
	{ title: 'Las Olas Boulevard', detail: 'Start among the palms on Fort Lauderdale’s signature street.' },
	{ title: 'Harbor Beach', detail: 'Wind through the quiet waterfront neighborhood at dawn.' },
	{ title: 'A1A Oceanfront', detail: 'Finish with the Atlantic sunrise on your shoulder.' },
];

export const TRIP_LINKS = [
	{ title: 'Training', detail: 'Plans and tips to get to the start line ready.' },
	{ title: 'Travel', detail: 'Hotels and getting to Fort Lauderdale Beach.' },
	{ title: 'Parking & Directions', detail: 'Where to park and road closures on race morning.' },
	{ title: 'Spectator Info', detail: 'Best cheer zones along Las Olas and A1A.' },
	{ title: 'FAQs', detail: 'Bibs, bag check, weather policy, and more.' },
	{ title: 'Volunteer', detail: 'Join the crew that makes race day happen.' },
];

// Current sponsors from 131fortlauderdale.com — do not invent sponsors.
// Baptist Health's "Official Medical Partner" role is documented on the current site;
// other roles/tiers shown in prototypes are illustrative placeholders.
export const SPONSORS = [
	{ name: 'Baptist Health', role: 'Official Medical Partner', featured: true },
	{ name: 'Visit Lauderdale', role: 'Partner' },
	{ name: 'Fort Lauderdale Beach BID', role: 'Partner' },
	{ name: 'Liquid Youth', role: 'Partner' },
	{ name: 'Florida Fresh Dairy Farmers', role: 'Partner' },
];
