// Everything about the shop that changes lives here: contact, hours, closures, press.

export const shop = {
	name: 'The Donut Wagon Shoppe',
	phone: '864-710-8648',
	email: 'thedonutwagon2018@gmail.com',
	street: '15546 Wells Hwy',
	city: 'Seneca',
	state: 'SC',
	zip: '29678',
	facebook: 'https://www.facebook.com/thedonutwagon/',
	instagram: 'https://www.instagram.com/thedonutwagon2018/',
	maps: 'https://www.google.com/maps/search/?api=1&query=The+Donut+Wagon+Shoppe+15546+Wells+Hwy+Seneca+SC+29678',
};

/** Regular week, Sunday first. 24-hour [open, close], or null when closed. */
export const hours: { day: string; time: [number, number] | null }[] = [
	{ day: 'Sunday', time: null },
	{ day: 'Monday', time: null },
	{ day: 'Tuesday', time: [7, 14] },
	{ day: 'Wednesday', time: [7, 16] },
	{ day: 'Thursday', time: [7, 12] },
	{ day: 'Friday', time: null },
	{ day: 'Saturday', time: null },
];

/**
 * Temporary hours. The notice removes itself on `reopens`.
 * Set to null when there is no holiday or break to announce.
 */
export const holiday: null | {
	title: string;
	days: { date: string; label: string; time: [number, number] }[];
	closedFrom: string;
	closedLabel: string;
	reopens: string;
	reopensLabel: string;
} = {
	title: 'Holiday hours',
	days: [
		{ date: '2026-12-22', label: 'Tuesday, Dec 22', time: [7, 14] },
		{ date: '2026-12-23', label: 'Wednesday, Dec 23', time: [7, 16] },
		{ date: '2026-12-24', label: 'Thursday, Dec 24', time: [7, 12] },
	],
	closedFrom: '2026-12-25',
	closedLabel: 'Dec 25 to Jan 11',
	reopens: '2027-01-12',
	reopensLabel: 'Tuesday, January 12',
};

export const clock = (h: number) => (h === 12 ? 'noon' : h < 12 ? `${h} am` : `${h - 12} pm`);
export const range = (t: [number, number] | null) => (t ? `${clock(t[0])} to ${clock(t[1])}` : 'Closed');

export const articles = [
	{
		outlet: 'Ever After in the Woods',
		title: 'South Carolina Bakeries That Make the Best Donuts in the State',
		url: 'https://everafterinthewoods.com/south-carolina-bakeries-that-make-the-best-donuts-in-the-state/',
	},
	{
		outlet: 'Ever After in the Woods',
		title: 'I Explored Small-Town South Carolina to Visit 12 Donut Shops (and 4 of Them Stole My Heart)',
		url: 'https://everafterinthewoods.com/i-explored-small-town-south-carolina-to-visit-twelve-donut-shops-and-four-of-them-stole-my-heart/',
	},
	{
		outlet: 'Family Vacations US',
		title: 'We Found 10 South Carolina Donut Shops That Made Our Hot August Mornings Much Better',
		url: 'https://familyvacationsus.com/we-found-10-south-carolina-donut-shops-that-made-our-hot-august-mornings-much-better-b801cbc8/',
	},
	{
		outlet: 'Family Vacations US',
		title: 'Skip the Chains and Visit These 11 South Carolina Donut Shops Instead',
		url: 'https://familyvacationsus.com/skip-the-chains-and-visit-these-south-carolina-donut-shops-instead/',
	},
];
