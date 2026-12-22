import type { ImageMetadata } from 'astro';
import peppermint from '../assets/Screenshot 2026-12-22 063019.png';
import coconut from '../assets/Screenshot 2026-12-22 063126.png';
import powdered from '../assets/Screenshot 2026-12-22 063143.png';
import mapleBacon from '../assets/Screenshot 2026-12-22 063201.png';
import cinnamon from '../assets/Screenshot 2026-12-22 063211.png';
import pretzel from '../assets/Screenshot 2026-12-22 063228.png';
import marshmallow from '../assets/Screenshot 2026-12-22 063238.png';
import glazed from '../assets/Screenshot 2026-12-22 063249.png';
import creamstick from '../assets/Screenshot 2026-12-22 063259.png';
import raspberry from '../assets/Screenshot 2026-12-22 063308.png';
import bavarian from '../assets/Screenshot 2026-12-22 063321.png';
import pretzelDog from '../assets/Screenshot 2026-12-22 063340.png';
import eggMuffin from '../assets/Screenshot 2026-12-22 063351.png';
import pizza from '../assets/Screenshot 2026-12-22 063521.png';

export interface Item {
	name: string;
	/** Optional, e.g. '$3'. Shown on the board when set. */
	price?: string;
	photo?: ImageMetadata;
	alt?: string;
	/** object-position for the crop */
	focus?: string;
}
export interface Section {
	title: string;
	items: Item[];
}

// To change the seasonal menu, edit the lists below. The board and photo wall both update.
export const menu: Record<'glazed' | 'specialty' | 'pretzels' | 'breakfast' | 'drinks', Section> = {
	glazed: {
		title: 'Donuts',
		items: [{ name: 'Regular Glazed', photo: glazed, alt: 'Racks of glossy glazed donuts hanging on wooden dowels' }],
	},
	specialty: {
		title: 'Specialty Donuts',
		items: [
			{ name: 'Chocolate Peppermint', photo: peppermint, alt: 'Chocolate-dipped donut covered in crushed candy cane' },
			{ name: 'Toasted Coconut', photo: coconut, alt: 'White-iced donut piled with toasted coconut', focus: '50% 0%' },
			{ name: 'Peppermint Marshmallow', photo: marshmallow, alt: 'Donut with dripping white icing and crushed peppermint', focus: '50% 85%' },
			{ name: 'Maple Bacon', photo: mapleBacon, alt: 'Maple-iced donut topped with crumbled bacon', focus: '50% 90%' },
			{ name: 'Cinnamon Sugar', photo: cinnamon, alt: 'Donut dusted with cinnamon sugar on a painted plate', focus: '50% 70%' },
			{ name: 'Powdered Sugar', photo: powdered, alt: 'Donut under a thick coat of powdered sugar', focus: '50% 60%' },
			{ name: 'Bavarian Cream', photo: bavarian, alt: 'Round filled donut with chocolate icing running down the sides', focus: '50% 70%' },
			{ name: 'Lemon Jelly-Filled' },
			{ name: 'Raspberry Jelly-Filled', photo: raspberry, alt: 'Tray of filled donuts spread with white icing', focus: '50% 80%' },
			{ name: 'Cream-Filled Creamstick', photo: creamstick, alt: 'Tray of long cream-filled donuts with caramel-colored icing', focus: '50% 70%' },
		],
	},
	pretzels: {
		title: 'Soft Pretzels',
		items: [
			{ name: 'Regular Soft Pretzel', photo: pretzel, alt: 'Large golden soft pretzels hanging in the warmer', focus: '50% 70%' },
			{ name: 'Garlic Parmesan' },
			{ name: 'Pizza Pretzel', photo: pizza, alt: 'Soft pretzel baked with mozzarella and pepperoni' },
			{ name: 'Pretzel Dog', photo: pretzelDog, alt: 'Hot dogs wrapped in salted pretzel dough', focus: '50% 70%' },
			{ name: 'Cinnamon Sugar Pretzel' },
		],
	},
	breakfast: {
		title: 'Breakfast',
		items: [{ name: 'Savory Breakfast Egg Muffin', photo: eggMuffin, alt: 'Two browned savory egg muffins with fresh herbs', focus: '50% 70%' }],
	},
	drinks: {
		title: 'Beverages',
		items: [
			{ name: 'Coffee' },
			{ name: 'Hot Chocolate' },
			{ name: 'White & Chocolate Milk' },
			{ name: 'Sprite, Coke' },
			{ name: 'Bottled Water' },
		],
	},
};

export const photographed = Object.values(menu).flatMap((s) => s.items).filter((i) => i.photo);
export const pick = (name: string) => photographed.find((i) => i.name === name)!;
export { glazed as glazedPhoto };
