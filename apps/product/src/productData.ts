export const products = [
  {
    id: '1',
    name: 'Trail Backpack',
    price: 'US$ 49.00',
    description:
      'A lightweight 20-liter backpack with a padded laptop sleeve and an easy-access front pocket.',
    photo: {
      src: new URL('./assets/trail-backpack.jpg', import.meta.url).href,
      alt: 'Green hiking backpack on a white background',
      author: 'Chris Müller',
      source:
        'https://commons.wikimedia.org/wiki/File:Deuter_Futura_21_SL_spearmint-seagreen.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      note: '',
    },
  },
  {
    id: '2',
    name: 'Compact Dry Bag',
    price: 'US$ 16.00',
    description: 'A roll-top bag to keep small essentials dry on the trail.',
    photo: {
      src: new URL('./assets/dry-bag.png', import.meta.url).href,
      alt: 'Blue roll-top dry bag on a white background',
      author: 'Martin071982',
      source: 'https://commons.wikimedia.org/wiki/File:Drybag.png',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
      note: 'Cropped and placed on white',
    },
  },
  {
    id: '3',
    name: 'Folding Trekking Pole',
    price: 'US$ 32.00',
    description: 'A lightweight folding pole for extra support on uneven paths.',
    photo: {
      src: new URL('./assets/trekking-poles.jpg', import.meta.url).href,
      alt: 'Two trekking poles shown at different lengths',
      author: 'Cactus26',
      source: 'https://commons.wikimedia.org/wiki/File:TrekkingPolesCarbonWoman.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
      note: '',
    },
  },
] as const;
