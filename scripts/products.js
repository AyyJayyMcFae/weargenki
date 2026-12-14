// =============================================================
// products.js — Single source of truth for all catalog data
// =============================================================

const DEFAULT_DECK_GRIP_ADDON_OPTIONS = [
  { name: 'Jessup Black', color: 'bg-neutral-900', },
  { name: 'Mob Grip Black', color: 'bg-black', priceAdjustment: 3 },
];

const DEFAULT_DECK_ACCESSORY_OPTIONS = [
  { id: 'apply-griptape', name: 'Apply Griptape', priceAdjustment: 5 },
  { id: 'fully-assembled', name: 'Fully Assembled', priceAdjustment: 10 },
  { id: 'wall-hangers', name: 'Add Wall Hangers', priceAdjustment: 15 },
  { id: 'skate-tool', name: 'Add Skate Tool', priceAdjustment: 15 },
];

const DEFAULT_DECK_TRUCK_OPTIONS = [
  { name: 'Bullet Silver 140mm', color: 'bg-slate-300', colorValue: '#cbd5e1', priceAdjustment: 0 },
  { name: 'Indy 139mm Stage 11 (Polished)', color: 'bg-brand-indy', colorValue: '#b8c5d6', priceAdjustment: 12 },
  { name: 'Thunder Team 147 (Polished)', color: 'bg-blue-300', colorValue: '#93c5fd', priceAdjustment: 12 },
  { name: 'Venture 5.25 High (Polished)', color: 'bg-slate-500', colorValue: '#64748b', priceAdjustment: 12 },
  { name: 'Venture 5.25 Low (Polished)', color: 'bg-brand-venturelow', colorValue: '#475569', priceAdjustment: 12 },
  { name: 'Indy 144mm Stage 11 (Polished)', color: 'bg-slate-100', colorValue: '#f1f5f9', priceAdjustment: 13 },
];

const DEFAULT_DECK_DETAILS = [
  '7.25" x 31" street deck',
  'Canadian maple wood',
  'Medium concave shape',
  'Weight: 1.1kg',
];

const DEFAULT_DECK_WHEEL_OPTIONS = [
  { name: 'BoardPusher Blue Flowers 55mm/101a', color: 'bg-blue-400', colorValue: '#60a5fa', priceAdjustment: 0 },
  { name: 'BoardPusher Dark Flowers 53mm/101a', color: 'bg-neutral-800', colorValue: '#1f2937', priceAdjustment: 0 },
  { name: 'BoardPusher Citrus Flowers 58mm/101a', color: 'bg-yellow-400', colorValue: '#facc15', priceAdjustment: 0 },
  { name: 'BoardPusher 65mm/78a - includes 1/4" riser', color: 'bg-cyan-300', colorValue: '#67e8f9', priceAdjustment: 3 },
  { name: 'Blank 60mm (Solid Green) - Includes 1/4" Risers', color: 'bg-green-500', colorValue: '#22c55e', priceAdjustment: 8 },
  { name: 'Blank 60mm (Solid Orange) - Includes 1/4" Risers', color: 'bg-orange-500', colorValue: '#f97316', priceAdjustment: 8 },
  { name: 'Blank 60mm (Solid Pink) - Includes 1/4" Risers', color: 'bg-pink-400', colorValue: '#f472b6', priceAdjustment: 8 },
  { name: 'Blank 60mm (Solid White) - Includes 1/4" Risers', color: 'bg-white', colorValue: '#ffffff', priceAdjustment: 8 },
  { name: 'Blank 65mm (Solid Blue) - Includes 1/4" Risers', color: 'bg-blue-500', colorValue: '#3b82f6', priceAdjustment: 10 },
  { name: 'Blank 65mm (Solid Orange) - Includes 1/4" Risers', color: 'bg-orange-500', colorValue: '#f97316', priceAdjustment: 10 },
  { name: 'Blank 65mm (Solid Pink) - Includes 1/4" Risers', color: 'bg-pink-400', colorValue: '#f472b6', priceAdjustment: 10 },
  { name: 'OJ Elite Hardline 53mm/99a', color: 'bg-orange-300', colorValue: '#fed7aa', priceAdjustment: 11 },
  { name: 'OJ Elite Hardline 54mm/99a', color: 'bg-orange-300', colorValue: '#fed7aa', priceAdjustment: 11 },
  { name: 'OJ Elite Hardline 55mm/99a', color: 'bg-orange-300', colorValue: '#fed7aa', priceAdjustment: 11 },
  { name: 'Ricta Reflective Naturals Round 53mm/99a', color: 'bg-amber-600', colorValue: '#b45309', priceAdjustment: 11 },
  { name: 'Ricta Reflective Naturals Super Slim 51mm/101a', color: 'bg-gray-400', colorValue: '#9ca3af', priceAdjustment: 11 },
  { name: 'Ricta Reflective Naturals Wide 54mm/99a', color: 'bg-blue-500', colorValue: '#3b82f6', priceAdjustment: 11 },
  { name: 'Blank 70mm (Solid White) - Includes 1/4" Risers', color: 'bg-white', colorValue: '#ffffff', priceAdjustment: 13 },
  { name: 'Ricta Clouds 52mm/92a', color: 'bg-slate-200', colorValue: '#e2e8f0', priceAdjustment: 14 },
  { name: 'Ricta Clouds 54mm/92a', color: 'bg-slate-200', colorValue: '#e2e8f0', priceAdjustment: 14 },
  { name: 'Ricta Clouds 56mm/92a', color: 'bg-slate-200', colorValue: '#e2e8f0', priceAdjustment: 14 },
  { name: 'OJ Hot Juice 60mm (black) - Includes 1/4" risers', color: 'bg-black', colorValue: '#000000', priceAdjustment: 16 },
  { name: 'Spitfire Formula Four Classic (50mm, 99a)', color: 'bg-amber-700', colorValue: '#92400e', priceAdjustment: 20 },
  { name: 'Spitfire Formula Four Classic (52mm, 99a)', color: 'bg-emerald-600', colorValue: '#059669', priceAdjustment: 20 },
  { name: 'Spitfire Formula Four Classic (54mm, 99a)', color: 'bg-red-700', colorValue: '#b91c1c', priceAdjustment: 20 },
  { name: 'Spitfire Formula Four Classic (55mm, 99a)', color: 'bg-yellow-400', colorValue: '#facc15', priceAdjustment: 20 },
  { name: 'Spitfire Formula Four Classic (56mm, 99a)', color: 'bg-blue-700', colorValue: '#1d4ed8', priceAdjustment: 20 },
  { name: 'Spitfire Formula Four Classic (58mm, 99a)', color: 'bg-purple-700', colorValue: '#7c3aed', priceAdjustment: 25 },
];

function cloneDeckGripOptions(prefix = 'Grip') {
  return DEFAULT_DECK_GRIP_ADDON_OPTIONS.map((option) => ({
    ...option,
    images: [`https://placehold.co/800x3000/1a1a1a/ffffff?text=${encodeURIComponent(`${prefix} ${option.name}`)}`],
  }));
}

function createDeckBuilderOptions(thumbnail) {
  return [
    {
      name: 'Deck Only',
      priceAdjustment: 0,
      description: 'Raw deck without grip tape',
      thumbnail,
      hoodies: [
        {
          name: 'Blank',
          color: 'bg-transparent',
          images: ['https://placehold.co/800x3000/1a1a1a/ffffff?text=Blank+Deck'],
        },
      ],
    },
    {
      name: 'Deck + Grip',
      priceAdjustment: 10,
      description: 'Deck with grip tape applied',
      thumbnail: 'https://placehold.co/200x200/1a1a1a/ffffff?text=Deck%2BGrip',
      hoodies: cloneDeckGripOptions('Deck Grip'),
    },
    {
      name: 'Complete',
      priceAdjustment: 90,
      description: 'Fully built skateboard with trucks and wheels',
      thumbnail: 'https://placehold.co/200x200/1a1a1a/ffffff?text=Complete',
      hoodies: cloneDeckGripOptions('Complete Grip'),
      truckOptions: DEFAULT_DECK_TRUCK_OPTIONS.map((option) => ({ ...option })),
      wheelOptions: DEFAULT_DECK_WHEEL_OPTIONS.map((option) => ({ ...option })),
    },
  ];
}

function createDeckProduct({
  id,
  title,
  images,
  badge = 'SKATE',
  price = '$75.00 ',
  keywords = '',
  description = '',
  details = DEFAULT_DECK_DETAILS,
}) {
  return {
    id,
    title,
    price,
    badge,
    categories: 'Decks',
    keywords,
    description,
    images,
    productType: 'deck',
    primaryOptionLabel: 'Build',
    secondaryOptionLabel: 'Deck Art',
    accessoryOptions: DEFAULT_DECK_ACCESSORY_OPTIONS.map((option) => ({ ...option })),
    skullOptions: createDeckBuilderOptions(images?.[0]),
    details: [...details],
  };
}

const PRODUCTS = [
  {
    id: 'saiko-hoodie',
    title: 'Saiko Psycho Distressed Hoodie',
    price: '$70.00',
    badge: 'DROP',
    categories: ['Hoodies', 'Tops'],
    keywords: 'saiko psycho hoodie sweatshirt comfortable casual',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779387859/997f895e-728d-40e4-a380-a2d10972f702.png','https://res.cloudinary.com/dzhvdoifb/image/upload/v1779387864/595968d6-fd2a-453b-9d82-8825ed2fde11.png',
    ]
  },

{
    id: 'Saiko-raw-tee',
    title: 'Saiko Psycho Raw-Hem Tee',
    price: '$45.00',
    badge: 'DROP',
    categories: ['Tops'],
    keywords: 'saiko psycho tee t-shirt casual comfortable',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779391241/fde169c9-bb50-423b-a2ea-dcba3783ab65.png', 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779391249/b68f5f3d-c3b8-44f5-84e6-e8a66eb4a7b3.png'
    ]
  },



  {
    id: 'genki-kinetic-mens-stripe-performance-shorts',
    title: 'Kinetic™ Mens Stripe Performance Shorts',
    price: '$40.00',
    badge: 'KINETIC',
    categories: ['Bottoms'],
    keywords: 'kinetic mens stripe performance shorts athletic',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://files.tapstitch.com/hugepod/material/custom_printing/4cc9a60fa76b4eac941bbc8e85fdb1d8.png',
      'https://files.tapstitch.com/hugepod/material/custom_printing/ea47030744c241d0b8ad87c9715b10a0.png'
    ]
  },

  { 
    id: 'kinetic-Heartbeat-cap',
    title: 'Kinetic™ Heartbeat Cap',
    price: '$30.00',
    badge: 'KINETIC',
    categories: ['Accessories'],
    keywords: 'kinetic heartbeat cap hat snapback adjustable',
    images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1778112021/17849610-396-69cd7511cdcbf_yic50g.webp' ]
  },

  {
    id: 'essentials-tee',
    title: 'Essentials™ Tee',
    price: '$35.00 ',
    badge: '',
    categories: ['Tops'],
    keywords: 'essentials tee t-shirt casual comfortable',
    sizes: ['S', 'M', 'L', 'XL', '2XL', '3XL'],
    surcharges: {},
    primaryOptionLabel: 'Colour',
    secondaryOptionLabel: 'Graphic',
    secondaryOptionStyle: 'thumbnail',
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774813208/Untitled-1_i5sswu.png',
    ],
    skullOptions: [
      {
        name: 'Blank', color: 'bg-transparent', priceAdjustment: -5, 
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774813208/Untitled-1_i5sswu.png',
        hoodies: [
          { name: 'Navy', color: 'bg-brand-navy', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-27_oxzjsg.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-2_fcvei1.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408190/Essential_Cotton_T-Shirt-gallery-3_upo6eb.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-4_rxzie3.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-5_bdrv1m.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-8_wohk2a.jpg'
          ] },
          { name: 'Black', color: 'bg-black', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408191/Essential_Cotton_T-Shirt-gallery-9_t0qnmz.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'
          ] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-21_zznsxo.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'
          ] },
          { name: 'Brown', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-25_p6yjdu.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408183/Essential_Cotton_T-Shirt-gallery-26_fbkahr.png',
          ] },
          {name:  'Red', color: 'bg-red-700', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-23_au5q4r.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-24_d7ba8s.png'
          ] },
          {name:  'Pink', color: 'bg-pink-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-17_jdrtpe.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          {name:  'Sky Blue', color: 'bg-blue-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-19_iefpsr.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png',
          ] },
          {name:  'Yellow', color: 'bg-yellow-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408197/Essential_Cotton_T-Shirt-gallery-15_grulba.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png'
          ] },
          {name:  'White Grey', color: 'bg-gray-200', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-13_tqbiqn.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-14_iepmev.png'
          ] },
          {name:  'White', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-11_lzigmd.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'
          ] },
        ],
      },
      {
        name: 'PS Smiley', color: 'bg-purple-600',
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415813/SPSmileyPurple_vo4aex.png',
        hoodies: [
          { name: 'Black', color: 'bg-black', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/d428c236822e4efe852dd4899e7d43f1.png?x-oss-process=style/hugepod-product',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/23d752032f1c453f9c47dc31a750c4b3.png?x-oss-process=style/hugepod-product',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'] },
          { name:  'White', color: 'bg-white', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/0573d40ab7c64e0da645121ed8711094.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'] },
        ],
      },
      {
        name: 'Esquire', color: 'bg-white',
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415804/Genki_chrome_White_heuag8.png',
        hoodies: [
          { name: 'Navy', color: 'bg-brand-navy', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/cce0a3e78c3a4829862547a4e45f8626.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-2_fcvei1.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408190/Essential_Cotton_T-Shirt-gallery-3_upo6eb.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-4_rxzie3.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-5_bdrv1m.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-8_wohk2a.jpg'
          ] },
          { name: 'Black', color: 'bg-black', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408191/Essential_Cotton_T-Shirt-gallery-9_t0qnmz.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'
          ] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-21_zznsxo.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'
          ] },
          { name: 'Brown', color: 'bg-amber-500', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-25_p6yjdu.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408183/Essential_Cotton_T-Shirt-gallery-26_fbkahr.png',
          ] },
          {name:  'Red', color: 'bg-red-700', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-23_au5q4r.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-24_d7ba8s.png'
          ] },
          {name:  'Pink', color: 'bg-pink-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/18c26ecaceb54f50a05091db617ff03e.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          {name:  'Sky Blue', color: 'bg-blue-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/97c583870b6f4e1eaf2727206841ef41.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png',
          ] },
          {name:  'Yellow', color: 'bg-yellow-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408197/Essential_Cotton_T-Shirt-gallery-15_grulba.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png'
          ] },
          {name:  'White Grey', color: 'bg-gray-200', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-13_tqbiqn.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-14_iepmev.png'
          ] },
          {name:  'White', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-11_lzigmd.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'
          ] },
        ],

      },
      {
        name: 'Capsules', color: 'bg-pink-100',
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415811/GenkiPill_ajymhq.png',
        hoodies: [
          {name:  'Pink', color: 'bg-pink-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/ff632619281b4f109632eba91cda503b.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          { name: 'Navy', color: 'bg-brand-navy', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-27_oxzjsg.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-2_fcvei1.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408190/Essential_Cotton_T-Shirt-gallery-3_upo6eb.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-4_rxzie3.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-5_bdrv1m.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-8_wohk2a.jpg'
          ] },
          { name: 'Black', color: 'bg-black', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408191/Essential_Cotton_T-Shirt-gallery-9_t0qnmz.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'
          ] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-21_zznsxo.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'
          ] },
          { name: 'Brown', color: 'bg-amber-500', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-25_p6yjdu.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408183/Essential_Cotton_T-Shirt-gallery-26_fbkahr.png',
          ] },
          {name:  'Red', color: 'bg-red-700', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-23_au5q4r.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-24_d7ba8s.png'
          ] },
          {name:  'Pink', color: 'bg-pink-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/ff632619281b4f109632eba91cda503b.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          {name:  'Sky Blue', color: 'bg-blue-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-19_iefpsr.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png',
          ] },
          {name:  'Yellow', color: 'bg-yellow-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408197/Essential_Cotton_T-Shirt-gallery-15_grulba.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png'
          ] },
          {name:  'White Grey', color: 'bg-gray-200', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-13_tqbiqn.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-14_iepmev.png'
          ] },
          {name:  'White', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-11_lzigmd.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'
          ] },
        ],
      },
      // {
      //   name:'Crossword', color: 'bg-pink-200',
      //   thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415806/genki_strip_break_y93yto.png',
      //   hoodies: [
      //     { name: 'Navy', color: 'bg-brand-navy', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408188/Essential_Cotton_T-Shirt-gallery-28_oxzjsg.png'] },
      //     { name: 'Black', color: 'bg-black', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408191/Essential_Cotton_T-Shirt-gallery-9_t0qnmz.png',
      //       'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'] },
      //     { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-11_baxeru.png'] },
      //     { name: 'Brown', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_baxeru.png'] },
      //     {name: 'Maroon', color: 'bg-brand-maroon', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408195/Essential_Cotton_T-Shirt-gallery-13_baxeru.png'] },
      //     {name: 'Pink', color: 'bg-pink-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408196/Essential_Cotton_T-Shirt-gallery-14_baxeru.png'] },
      //     {name: 'Sky Blue', color: 'bg-blue-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408197/Essential_Cotton_T-Shirt-gallery-15_baxeru.png'] },
      //     {name: 'banana', color: 'bg-yellow-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-16_baxeru.png'] },
      //   ],

      // },
      {
        name: 'Nomad', color: 'bg-blue-300',
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415808/genkiBack_iz8k4u.png',
        hoodies: [
          { name: 'Navy', color: 'bg-pink-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/509c71bd10d54f329bfe5d460440d00c.png',
            'https://files.tapstitch.com/hugepod/material/custom_printing/a44ce1878d7943d4913def47165686af.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408190/Essential_Cotton_T-Shirt-gallery-3_upo6eb.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-4_rxzie3.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-5_bdrv1m.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-8_wohk2a.jpg'
          ] },
          { name: 'Black', color: 'bg-black', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/f4ef9b2889d247309cc4afe564e4505e.png',
            'https://files.tapstitch.com/hugepod/material/custom_printing/cafd350c4f584c5ea9904ab8d645c6de.png'
          ] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-21_zznsxo.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'
          ] },
          { name: 'Brown', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-25_p6yjdu.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408183/Essential_Cotton_T-Shirt-gallery-26_fbkahr.png',
          ] },
          {name:  'Red', color: 'bg-red-700', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/e94f84ba63b6452fae7aad2d0e04b538.png',
            'https://files.tapstitch.com/hugepod/material/custom_printing/42be4f0f43cd49c38d558bd6addfb608.png'
          ] },
          {name:  'Pink', color: 'bg-pink-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-17_jdrtpe.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          {name:  'Sky Blue', color: 'bg-blue-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-19_iefpsr.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png',
          ] },
          {name:  'Banana', color: 'bg-yellow-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/a917799c452c4333aca7a32c99dcccf9.png',
            'https://files.tapstitch.com/hugepod/material/custom_printing/b87f21ea425a4221a0246df12f3083b2.png'
          ] },
          {name:  'White Grey', color: 'bg-gray-200', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-13_tqbiqn.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-14_iepmev.png'
          ] },
          {name:  'White', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-11_lzigmd.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'
          ] },
        ],
      },
      {
        name: 'Rosebush', color: 'bg-gray-800',
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415813/genkiflowers2_ryskb4.png',
        hoodies: [
          {name:  'Red', color: 'bg-red-700', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/a57b8a30affe43b0a1ec433f050fc968.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-24_d7ba8s.png'
          ] },
          { name: 'Navy', color: 'bg-brand-navy', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/d79c6c1655ec4900a805169acfb36256.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-2_fcvei1.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408190/Essential_Cotton_T-Shirt-gallery-3_upo6eb.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-4_rxzie3.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-5_bdrv1m.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-8_wohk2a.jpg'
          ] },
          { name: 'Black', color: 'bg-black', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/bc076d8c5d48420f850b6bf416835104.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'
          ] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/f39f77e1ce5d4b8fb3481438a12b4d19.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'
          ] },
          { name: 'Brown', color: 'bg-white', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/ce9a8c2537004359931461699a9188ca.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408183/Essential_Cotton_T-Shirt-gallery-26_fbkahr.png',
          ] },
          
          {name:  'Pink', color: 'bg-pink-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/ccbdc101d9204af59847b495512a41fa.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          {name:  'Sky Blue', color: 'bg-blue-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-19_iefpsr.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png',
          ] },
          {name:  'Yellow', color: 'bg-yellow-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408197/Essential_Cotton_T-Shirt-gallery-15_grulba.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png'
          ] },
          {name:  'White Grey', color: 'bg-gray-200', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-13_tqbiqn.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-14_iepmev.png'
          ] },
          {name:  'White', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-11_lzigmd.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'
          ] },
        ],
      },
      {
        name: 'Rainman', color: 'bg-brand-maroon',
        thumbnail: 'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774415805/Genki_Storm_Jersey_row1vl.png',
        hoodies: [
          {name:  'Sky Blue', color: 'bg-blue-300', images: ['https://files.tapstitch.com/hugepod/material/custom_printing/73929dfa4fb94da2a49f11a7d2b9634a.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png',
          ] },
          { name: 'Navy', color: 'bg-pink-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-27_oxzjsg.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408187/Essential_Cotton_T-Shirt-gallery-2_fcvei1.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408190/Essential_Cotton_T-Shirt-gallery-3_upo6eb.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-4_rxzie3.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-5_bdrv1m.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408193/Essential_Cotton_T-Shirt-gallery-8_wohk2a.jpg'
          ] },
          { name: 'Black', color: 'bg-black', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408191/Essential_Cotton_T-Shirt-gallery-9_t0qnmz.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408192/Essential_Cotton_T-Shirt-gallery-10_baxeru.png'
          ] },
          { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-21_zznsxo.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-22_lg1miv.png'
          ] },
          { name: 'Brown', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-25_p6yjdu.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408183/Essential_Cotton_T-Shirt-gallery-26_fbkahr.png',
          ] },
          {name:  'Red', color: 'bg-red-700', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408189/Essential_Cotton_T-Shirt-gallery-23_au5q4r.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408184/Essential_Cotton_T-Shirt-gallery-24_d7ba8s.png'
          ] },
          {name:  'Pink', color: 'bg-pink-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-17_jdrtpe.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-18_aumokg.png'
          ] },
          
          {name:  'Yellow', color: 'bg-yellow-300', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408197/Essential_Cotton_T-Shirt-gallery-15_grulba.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408200/Essential_Cotton_T-Shirt-gallery-20_pg21ay.png'
          ] },
          {name:  'White Grey', color: 'bg-gray-200', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408199/Essential_Cotton_T-Shirt-gallery-13_tqbiqn.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408198/Essential_Cotton_T-Shirt-gallery-14_iepmev.png'
          ] },
          {name:  'White', color: 'bg-white', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-11_lzigmd.png',
            'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774408194/Essential_Cotton_T-Shirt-gallery-12_hmcnwz.png'
          ] },
        ],

      },
      // {
      //   name: 'Tag', color: 'bg-amber-950',
      //   hoodies: [
      //     { name: 'Navy', color: 'bg-pink-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099458117494-0.png'] },
      //     { name: 'Black', color: 'bg-yellow-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099458112882-0.png'] },
      //     { name: 'Dark Grey', color: 'bg-gray-400', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009945818937-0.png'] },
      //     { name: 'Brown', color: 'bg-white', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009945818938-0.png'] },
      //     {name: 'Maroon', color: 'bg-brand-maroon', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009945818938-0.png'] },
      //     {name: 'Pink', color: 'bg-pink-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099458117494-0.png'] },
      //     {name: 'Sky Blue', color: 'bg-blue-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009 ninety-four-five-eight-one-one-seven-four-nine-four-zero.png'] },
      //   ],
      // }
    ],
    details: [
      'Breathable mesh fabric for all-day comfort.',
      'Bold "RAINMAN" lettering on the back.',
      'Ribbed collar and armholes for a classic look.',
    ],
  },
  {
    id: 'sigilism-boxy-tank',
    title: 'Kinetic™ Sigilism Boxy Tank',
    price: '$35.00 ',
    badge: 'KINETIC',
    categories: ['Tops'],
    keywords: 'sigilism boxy tank sleeveless shirt graphic tank top',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    surcharges: {},
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839813/Sigilism_Boxy_Tank_Black_Front_f4tb2e.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839817/Sigilism_Boxy_Tank_Black_Back_fsf5om.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839820/Sigilism_Boxy_Tank_Black_Collar_plh6gu.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839813/Sigilism_Boxy_Tank_Black_Front_f4tb2e.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839817/Sigilism_Boxy_Tank_Black_Back_fsf5om.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839820/Sigilism_Boxy_Tank_Black_Collar_plh6gu.png',] },
      {
        name: 'Grey', color: 'bg-gray-500',
        images: [
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839830/Sigilism_Boxy_Tank_Grey_Front_dn1glq.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772839828/Sigilism_Boxy_Tank_Grey_Back_qimu7g.png',
        ],
      },
    ],
    details: [
      'Relaxed boxy fit with dropped armholes.',
      'Soft, breathable cotton fabric.',
      'Striking sigil graphic on the front.',
    ],
  },

  {
    id: 'rainman-jersey',
    title: 'Rainman Button-Up Jersey',
    price: '$60.00 ',
    badge: '',
    categories: ['Tops'],
    keywords: 'rainman buttonup button up jersey baseball jersey athletic shirt',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 3 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772837873/Rainman_Jersey_Red_Front_nqs8rl.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772837877/Rainman_Jersey_Red_Back_bw0srx.png',
    ],

    colors: [
      { name: 'Red', color: 'bg-red-800', images: [  'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772837873/Rainman_Jersey_Red_Front_nqs8rl.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772837877/Rainman_Jersey_Red_Back_bw0srx.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772837890/Rainman_Jersey_Red_Buttons_gope0m.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772838162/Rainman_Jersey_Red_Hem_ghwenb.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772837904/Rainman_Jersey_Red_Bunch_ynareq.png',] },
      {
        name: 'Black', color: 'bg-black',
        images: [
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772838168/Rainman_Jersey_Black_Front_h9yu1c.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772838167/Rainman_Jersey_Black_back_zfqyzu.png',
        ],
      },
      {
        name: 'Rain Blue', color: 'bg-blue-200',
        images: [
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772838326/Rainman_Jersey_blue_Front_hwvf4h.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772838326/Rainman_Jersey_blue_Back_j5qiou.png',
        ],
      },
    ],
    details: [
      'Breathable mesh fabric for all-day comfort.',
      'Bold "RAINMAN" lettering on the back.',
      'Ribbed collar and armholes for a classic look.',
    ],
  },

  {
    id: 'vintage-washed-distressed-jeans',
    title: 'Vintage Washed Distressed Jeans',
    price: '$60.00 ',
    badge: '',
    categories: ['Bottoms', 'Denim'],
    keywords: 'vintage washed distressed jeans denim pants',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 5 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772834385/VW_Distressed_Jeans_dcuyf6.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772834388/VW_Distressed_Jeans_B_iskfyl.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772834396/Vintage_Wash_Distressed_Denim_Jeans-gallery-3_sztoeh.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772834903/Vintage_Wash_Distressed_Denim_Jeans-gallery-4_o8n3an.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772834915/Vintage_Wash_Distressed_Denim_Jeans-gallery-7_j5rqx4.png',
    ],
    colors: [],
    details: [
      'Classic straight-leg jeans with a vintage wash.',
      'Distressed detailing for a worn-in look.',
      'Durable denim with a comfortable fit.',
    ],
  },

  {
    id: 'genki-kinetic-performance-shortskirt',
    title: 'Kinetic™ Performance ShortSkirt',
    price: '$45.00 ',
    badge: 'KINETIC',
    categories: 'Bottoms',
    keywords: 'genki kinetic™™ performance shortskirt athletic skirt tennis skirt',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 3 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599084/Genki_Sport_Performance_Skirt_White_vtfxel.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599083/Genki_Sport_Performance_Skirt_White_B_hdm1ht.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599087/Genki_Sport_Performance_Skirt_Stripes_mcxk3c.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599085/GS_Performance_Skirt_Shorts_ziaxd1.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599095/GS_Performance_Skirt_Waist_llaqhx.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599099/image_2026-03-03_223911069_z0eoay.png',
    ],
    colors: [
      { name: 'White', color: 'bg-white', images: [] },
      {
        name: 'Black', color: 'bg-black',
        images: [
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599086/Genki_Sport_Performance_Skirt_fwmg8o.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599084/Genki_Sport_Performance_Skirt_B_evqgdc.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772599902/GS_Performance_Skirt_Pose_ucqss2.png',
        ],
      },
    ],
    details: [
      'Athletic short skirt with built-in performance shorts.',
      'Moisture-wicking fabric for all-day comfort.',
      'Flared silhouette with elastic waistband.',
    ],
  },

  {
    id: 'ouroboros-sun-fade-fur-hoodie',
    title: 'Ouroboros Sun Fade Fur Hoodie',
    price: '$100.00 ',
    badge: '',
    categories: ['Tops', 'outerwear'],
    keywords: 'ouroboros sun fade fur hoodie sweatshirt pullover',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 5 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772582737/Ouroboro_Sun_Fade_Fur_Hoodie_B_vselav.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772582743/Ouroboro_Sun_Fade_Fur_Hoodie_F_oarton.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772582749/Ouroboro_Sun_Fade_Fur_Hoodie_Hood_g3tzz5.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772582746/Ouroboro_Sun_Fade_Fur_Hoodie_Sleeve_oxmkm3.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772582751/Ouroboro_Sun_Fade_Fur_Hoodie_Bunch_qijrur.png',
    ],
    colors: [],
    details: [
      'Cozy faux fur hoodie with GENKI Ouroboros design.',
      'Soft and warm with a relaxed fit.',
      'Features a front kangaroo pocket and adjustable drawstring hood.',
    ],
  },

  {
    id: 'esquire-rough-edge-drawstring-shorts',
    title: 'Esquire Rough Edge Drawstring Shorts',
    price: '$50.00 ',
    badge: '',
    categories: 'Bottoms',
    keywords: 'esquire rough edge drawstring shorts casual pants',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 3 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772583816/Esquire_REDS_F_igglsb.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772583522/Esquire_REDS_B_qg0lri.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772584158/Esquire_REDS_Waist_v2mfn9.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772584363/Esquire_REDS_Pocket_gtru5m.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: [] },
      {
        name: 'Grey', color: 'bg-white',
        images: [
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772583526/Esquire_REDS_Grey_F_vm7otq.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772583523/Esquire_REDS_Grey_B_skzat7.png',
        ],
      },
    ],
    details: [
      'Casual drawstring shorts with rough edge hem.',
      'Lightweight cotton blend for all-day comfort.',
      'Relaxed fit with functional side pockets.',
    ],
  },

  {
    id: 'vintage-washed-heavyweight-jeans',
    title: 'Vintage Washed Heavyweight Jeans',
    price: '$85.00 ',
    badge: '',
    categories: 'Bottoms',
    keywords: 'vintage washed heavyweight jeans denim pants trousers',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 3 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772581613/VW_Jeans_F_bia8iq.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772581771/VW_Jeans_B_vuw1fj.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772581343/VW_Jeans_Waist_fbhwr9.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772581621/VW_Jeans_Bunch_ifihdj.png',
    ],
    colors: [],
    details: [
      'Classic straight leg fit with vintage wash.',
      'Durable cotton denim with soft handfeel.',
      'Cropped ankle length with raw hem.',
    ],
  },

  {
    id: 'ouroboros-striped-straight-legs',
    title: 'Ouroboros Striped Straight Legs',
    price: '$55.00 ',
    badge: '',
    categories: 'Bottoms',
    keywords: 'ouroboros striped straight legs pants trousers',
    sizes: ['S', 'M', 'L', 'XL'],
    surcharges: { '2XL†': 3 },
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772667327/ourobours_pants_F_tz2us2.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772667326/ourobours_pants_B_h1eqrs.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772595273/ourobours_SSL_Stripe_f2xqfy.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772595272/ourobours_SSL_Hem_vv3owh.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772595271/ourobours_SSL_Waist_oau5in.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772595274/ourobours_SSL_Bunch_qo7mni.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: [] },
      {
        name: 'Green', color: 'bg-brand-army',
        images: [
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772595435/Ouroboros_SSL_F_yl6c5w.png',
          'https://res.cloudinary.com/dzhvdoifb/image/upload/v1772595435/Ouroboros_SSL_B_bfvugy.png',
        ],
      },
    ],
    details: [
      'Relaxed straight leg fit with GENKI striping.',
      'Midweight cotton blend with soft handfeel.',
      'Cropped ankle length with elastic cuffs.',
    ],
  },

  {
    id: 'genki-kinetic-long-sleeve-shirt',
    title: 'Kinetic™ Long Sleeve Shirt',
    price: '$55.00 ',
    badge: 'KINETIC',
    categories: 'Tops',
    keywords: 'genki kinetic™ champion long sleeve shirt athletic',
    sizes: ['S', 'M', 'L', 'XL', '2XL†'],
    surcharges: { '2XL†': 2 },
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173490502110580-1.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173490502110580-5.png',
    ],
    colors: [],
    details: [
      'Athletic long sleeve fit for daily wear.',
      'Clean GENKI Sport styling with lightweight comfort.',
      'Easy layering piece for cooler weather.',
    ],
  },

  {
    id: 'rosebush-drawstring-bag',
    title: 'Rosebush Drawstring Bag',
    price: '$35.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'rosebush drawstring bag floral accessory',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009474928894-0.png',
    ],
    colors: [],
    details: [
      'Lightweight drawstring bag with rosebush graphic.',
      'Great for gym, errands, and daily carry.',
      'Compact profile with practical capacity.',
    ],
  },

  {
    id: 'genki-cards-kiss-cut-stickers',
    title: 'Miki Cards Kiss-Cut Stickers',
    price: '$5.00 ',
    badge: '',
    urgencyTag: 'Archiving',
    categories: 'Accessories',
    keywords: 'genki cards kiss-cut stickers decal',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173412876110165-0.png',
    ],
    colors: [],
    details: [
      'Kiss-cut sticker set with GENKI card-inspired art.',
      'Weather-resistant finish for laptops and bottles.',
      'Clean peel application.',
    ],
  },

  {
    id: 'genki-topographic-spiral-notebook',
    title: 'Genki Topographic Spiral Notebook',
    price: '$20.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'genki topographic spiral notebook stationery',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-172925600012141-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-172925600012141-1.png',
    ],
    colors: [],
    details: [
      'Spiral notebook with topographic GENKI cover graphic.',
      'Portable format for notes and sketches.',
      'Designed as everyday desk carry.',
    ],
  },

  {
    id: 'genki-nomad-beanie',
    title: 'Nomad Beanie',
    price: '$30.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'genki nomad beanie knit cap',
    primaryOptionLabel: 'Beanie',
    secondaryOptionLabel: 'Kanji',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099458117494-0.png',
    ],
    skullOptions: [
      {
        name: 'Dark Kanji', color: 'bg-neutral-700',
        hoodies: [
          { name: 'Pink', color: 'bg-pink-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099458117494-0.png'] },
          { name: 'Gold', color: 'bg-yellow-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099458112882-0.png'] },
          { name: 'Grey', color: 'bg-gray-400', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009945818937-0.png'] },
          { name: 'White', color: 'bg-white', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009945818938-0.png'] },
        ],
      },
      {
        name: 'Light Kanji', color: 'bg-neutral-100',
        hoodies: [
          { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009944148936-0.png'] },
          { name: 'Brown', color: 'bg-amber-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099441412880-0.png'] },
          { name: 'Dark Grey', color: 'bg-neutral-800', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170099441412881-0.png'] },
          { name: 'Navy', color: 'bg-brand-navy', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17009944148940-0.png'] },
        ],
      },
    ],
    details: [
      'Nomad beanie with kanji embroidery options.',
      'Choose beanie color and kanji style.',
      'Knit construction for everyday wear.',
    ],
  },

  {
    id: 'genki-inkblot-beanie',
    title: 'Inkblot Beanie',
    price: '$30.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'genki inkblot beanie knit cap',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17007739318938-0.png',
    ],
    colors: [
      { name: 'White', color: 'bg-white', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17007739318938-0.png'] },
      { name: 'Pink', color: 'bg-pink-200', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170077393117494-0.png'] },
      { name: 'Gold', color: 'bg-yellow-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170077393112882-0.png'] },
      { name: 'Grey', color: 'bg-gray-400', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17007739318937-0.png'] },
      { name: 'Red', color: 'bg-red-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17007739318939-0.png'] },
    ],
    details: [
      'Inkblot series knit beanie.',
      'Soft profile for daily wear.',
      'Simple cuffed fit.',
    ],
  },

  {
    id: 'saiko-psycho-patch',
    title: 'Saiko Psycho Patch',
    price: '$12.00 ',
    badge: 'DROP',
    categories: 'Accessories',
    keywords: 'saiko psycho patch embroidered patch accessory',
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1777222696/df452036-aa63-4236-a04d-cf2d52e36418.png',
    ],
    colors: [
      {
        name: 'Green',
        color: 'bg-green-500',
        images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1777222696/df452036-aa63-4236-a04d-cf2d52e36418.png'],
      },
      {
        name: 'Pink',
        color: 'bg-pink-200',
        images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1777222691/edf348ae-322c-43af-84b6-8fb34af63f6d.png'],
      },
    ],
    details: [
      'Embroidered Saiko Psycho patch.',
      'Available in two color options.',
      'Built for jackets, bags, and layered custom pieces.',
    ],
  },

  {
    id: 'saiko-psycho-beanie',
    title: 'Saiko Psycho Beanie',
    price: '$30.00 ',
    badge: 'DROP',
    categories: 'Accessories',
    keywords: 'saiko psycho beanie knit cap accessory',
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1777222559/copy_of_13222776-8cd9-4a98-a5fe-9bbee1521871_9810ab.png',
    ],
    colors: [
      {
        name: 'Black',
        color: 'bg-black',
        images: ['https://res.cloudinary.com/dzhvdoifb/image/upload/v1777222559/copy_of_13222776-8cd9-4a98-a5fe-9bbee1521871_9810ab.png'],
      },
    ],
    details: [
      'Cuffed knit beanie with Saiko Psycho branding.',
      'Everyday weight for colder weather rotation.',
      'Clean front hit with a compact streetwear fit.',
    ],
  },

  {
    id: 'genki-woman-eco-tote',
    title: 'Miki Eco Tote',
    price: '$35.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'tote eco sustainable woman miki bag environmentally friendly eco-friendly environment',
    sizes: ['One Size'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-172881681510457-0.png',
    ],
    colors: [],
    details: [
      'Eco-friendly tote bag made from recycled materials.',
      'Perfect for carrying your essentials in style.',
      'Features a unique GENKI logo design.',
    ],
  },

  {
    id: 'rosebush-heavy-hoodie',
    title: 'Rosebush Heavy Hoodie',
    price: '$65.00 ',
    badge: '',
    categories: 'Tops',
    keywords: 'hoodie heavy rosebush oversized casual',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-16754042575530-0.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: [] },
      { name: 'Maroon', color: 'bg-brand-maroon', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-16754042575586-0.png'] },
    ],
    details: [
      'Heavyweight hoodie with a rosebush print.',
      'Made from 85% cotton, 15% polyester blend.',
      'Oversized fit for comfort and style.',
    ],
  },


  {
    id: 'genki-nomad-jacket',
    title: 'GENKI Nomad Jacket',
    price: '$85.00 ',
    badge: '',
    categories: ['Tops', 'outerwear'],
    keywords: 'jacket Unfinished packable casual kanji',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711008-2.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711008-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712698-1.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711008-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711008-0.png'] },
      { name: 'Navy', color: 'bg-gray-800', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711014-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711014-0.png'] },
      { name: 'Gold', color: 'bg-yellow-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094893011026-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094893011026-0.png'] },
      { name: 'Light Blue', color: 'bg-blue-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094893012049-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094893012049-0.png'] },
      { name: 'Neon Green', color: 'bg-brand-neon', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094893013434-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094893013434-0.png'] },
    ],
    details: [
      'Lightweight and packable for on-the-go lifestyles.',
      'Water-resistant fabric to keep you dry.',
    ],
  },

  {
    id: 'acd-organic-sweatshirt',
    title: '[ACD] Unfinished Organic Sweatshirt',
    price: '$40.00 ',
    badge: '[ACD]',
    categories: 'Tops',
    keywords: "sweatshirt Unfinished organic casual sketch artwork ali can't draw",
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712698-5.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712698-2.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712698-1.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712698-4.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: [] },
      { name: 'Grey', color: 'bg-gray-500', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712713-5.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712713-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712713-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712713-4.png'] },
      { name: 'Blue', color: 'bg-blue-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712728-5.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712728-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712728-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712728-0.png'] },
      { name: 'Green', color: 'bg-green-700', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712703-5.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712703-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712703-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712703-4.png'] },
      { name: 'Brown', color: 'bg-brand-charcoal', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712708-5.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712708-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712708-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712708-4.png'] },
    ],
    details: [
      'Organic cotton material for sustainability.',
      'Unfinished fit, suitable for all.',
      "Features the \"Ali Can't Draw\" Sketch #014 graphic.",
      'Ribbed cuffs and hem.',
    ],
  },

  {
    id: 'genki-kinetic-fitted-tee',
    title: 'Kinetic™ Fitted T-shirt',
    price: '$40.00 ',
    surcharges: { '2XL†': 2.00, '3XL†': 3.00 },
    badge: 'KINETIC',
    categories: 'Tops',
    keywords: 'fitted t-shirt fit breathable lightweight comfortable genki',
    sizes: ['S', 'M', 'L', 'XL', '2XL†', '3XL†'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674886-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674886-2.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674886-1.png',
    ],
    colors: [
      { name: 'Navy', color: 'bg-brand-navy', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674886-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674886-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674886-1.png'] },
      { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674865-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674865-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349048674865-1.png'] },
      { name: 'Pink', color: 'bg-red-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173490486713571-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173490486713571-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173490486713571-1.png'] },
    ],
    details: [
      'Lightweight and breathable fabric for active wear.',
      'Fitted cut for a sleek look.',
      'Features the GENKI Sport logo on the chest.',
    ],
  },

  {
    id: 'genki-kinetic-fleece-joggers',
    title: 'Kinetic™ Fleece Joggers',
    price: '$55.00 ',
    surcharges: { '2XL†': 3.00 },
    badge: 'KINETIC',
    categories: 'Bottoms',
    keywords: 'fleece joggers fit comfortable warm genki activewear',
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL†'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613839-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613839-1.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613839-3.png',
    ],
    colors: [
      { name: 'Maroon', color: 'bg-brand-maroon' },
      { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526611265-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526611265-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526611265-3.png'] },
      { name: 'Rose', color: 'bg-brand-dusty', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613833-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613833-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613833-3.png'] },
      { name: 'Fatigue Green', color: 'bg-brand-fatigue', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613845-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613845-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613845-3.png'] },
      { name: 'Navy', color: 'bg-brand-navy', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613851-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613851-1.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602526613851-3.png'] },
    ],
    details: [
      'Soft fleece material for warmth and comfort.',
      'Elastic waistband with drawstring for adjustable fit.',
      'Features the GENKI logo on the thigh.',
    ],
  },

  {
    id: 'acd-4am-vibes-tee',
    title: '[ACD] 4 AM Vibes Heavy Tee',
    price: '$45.00 ',
    badge: '[ACD]',
    urgencyTag: 'Upgrading',
    categories: 'Tops',
    keywords: "heavy tee 4 am vibes acd sketch comfortable durable artwork ali can't draw",
    sizes: ['S', 'M', 'L', 'XL', '2XL†'],
    surcharges: { '2XL†': 2.00 },
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17653149238850-4.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17653149238850-1.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17653149238850-3.png',
    ],
    colors: [],
    details: [
      'Heavyweight fabric for durability.',
      'Relaxed fit for comfort.',
      'Features the "4 AM Vibes" [ACD] graphic.',
    ],
  },

  {
    id: 'acd-neko-pastel-cap',
    title: '[ACD] Neko Pastel Baseball Cap',
    price: '$30.00 ',
    badge: '[ACD]',
    categories: 'Accessories',
    keywords: "cap pastel neko baseball adjustable lightweight japanese cat hat artwork ali can't draw",
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212418-2.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212418-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212418-3.png',
    ],
    colors: [
      { name: 'Pastel Pink', color: 'bg-pink-50' },
      { name: 'Pastel Lemon', color: 'bg-yellow-50', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212416-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212416-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212416-3.png'] },
      { name: 'Pastel Mint', color: 'bg-green-50', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212417-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212417-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212417-3.png'] },
      { name: 'Pastel Blue', color: 'bg-blue-50', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212415-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212415-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509539212415-3.png'] },
    ],
    details: [
      'Adjustable fit ensures comfort.',
      'Soft pastel color tones for a lighter aesthetic.',
      'Features the Japanese Neko (Cat) graphic.',
    ],
  },

  {
    id: 'genki-america-snapback',
    title: 'Make America Genki Again Electric Blue Snapback',
    price: '$30.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'snapback electric blue genki cap maga political parody hat',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17617999204796-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17617999204796-3.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17617999204796-6.png',
    ],
    colors: [{ name: 'Electric Blue', color: 'bg-blue-400' }],
    details: [
      'Vibrant electric blue brim and accents.',
      'Classic snapback style with adjustable closure.',
      'Features bold Genki statement branding.',
    ],
  },

  {
    id: 'genki-sakura-hoodie',
    title: 'Sakura Heavy Hoodie',
    price: '$75.00 ',
    surcharges: { '2XL†': 2.00, '3XL†': 3.00, '4XL†': 5.00, '5XL†': 6.00 },
    badge: '',
    categories: 'Tops',
    keywords: 'hoodie heavy sakura genki thick warm comfortable japanese flower',
    sizes: ['S', 'M', 'L', 'XL', '2XL†', '3XL†', '4XL†', '5XL†'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17658626415530-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17658626415530-1.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17658626415530-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17658626415530-1.png'] },
      { name: 'Pink', color: 'bg-pink-200', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586264110849-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586264110849-1.png'] },
      { name: 'Maroon', color: 'bg-red-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17658626415586-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17658626415586-1.png'] },
      { name: 'Forest Green', color: 'bg-emerald-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586264120570-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586264120570-1.png'] },
      { name: 'Blue', color: 'bg-blue-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586264121635-0.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586264121635-1.png'] },
    ],
    details: [
      'Thick, heavyweight material for maximum warmth.',
      'Unique minimalist embroidered Sakura logo.',
      'Comfortable and durable.',
    ],
  },

  {
    id: 'genki-skull-hoodie',
    title: 'Skull Hoodie',
    price: '$65.00 ',
    surcharges: { '2XL†': 2.00, '3XL†': 3.00, '4XL†': 5.00, '5XL†': 6.00 },
    badge: '',
    urgencyTag: 'Upgrading',
    categories: 'Tops',
    keywords: 'hoodie heavy skull genki thick warm comfortable japanese flower',
    sizes: ['S', 'M', 'L', 'XL', '2XL†', '3XL†', '4XL†', '5XL†'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173449331512997-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173449331512997-2.png',
    ],
    skullOptions: [
      {
        name: 'Black Skull', color: 'bg-black',
        hoodies: [
          { name: 'Sand', color: 'bg-yellow-100', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173449331512997-0.png'] },
          { name: 'Ash', color: 'bg-neutral-100', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173449331520544-0.png'] },
          { name: 'White', color: 'bg-white', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17344933155522-0.png'] },
          { name: 'Pink', color: 'bg-pink-200', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173449331510849-0.png'] },
          { name: 'Light Blue', color: 'bg-blue-200', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173449331510841-0.png'] },
        ],
      },
      {
        name: 'Red Skull', color: 'bg-red-800',
        hoodies: [
          { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349980575530-0.png'] },
          { name: 'Maroon', color: 'bg-red-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349980575586-0.png'] },
          { name: 'Sand', color: 'bg-yellow-100', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173499805712997-0.png'] },
          { name: 'Grey', color: 'bg-gray-200', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349980575610-0.png'] },
          { name: 'Ash', color: 'bg-neutral-100', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173499805720544-0.png'] },
        ],
      },
      {
        name: 'White Skull', color: 'bg-white',
        hoodies: [
          { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349986875530-0.png'] },
          { name: 'Maroon', color: 'bg-red-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349986875586-0.png'] },
          { name: 'Chocolate', color: 'bg-yellow-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349986875554-0.png'] },
          { name: 'Navy', color: 'bg-brand-navy', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17349986875594-0.png'] },
        ],
      },
    ],
    details: [
      'Thick, heavyweight material for maximum warmth.',
      'Unique minimalist embroidered Sakura logo.',
      'Comfortable and durable.',
    ],
  },

  {
    id: 'genki-esquire-jacket',
    title: 'Esquire Packable Jacket',
    price: '$85.00 ',
    surcharges: { '2XL†': 6.00 },
    badge: '',
    categories: ['Tops', 'Outerwear'],
    keywords: 'jacket packable esquire genki lightweight warm comfortable',
    sizes: ['S', 'M', 'L', 'XL', '2XL†'],
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211008-2.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211008-0.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211008-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211008-0.png'] },
      { name: 'Gold', color: 'bg-yellow-600', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211026-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211026-0.png'] },
      { name: 'Royal Blue', color: 'bg-blue-800', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211744-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305211744-0.png'] },
      { name: 'Safety Green', color: 'bg-lime-300', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305213435-2.png', 'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176681305213435-0.png'] },
    ],
    details: [
      'Thick, heavyweight material for maximum warmth.',
      'Unique minimalist embroidered Sakura logo.',
      'Comfortable and durable.',
    ],
  },

  // {
  //   id: 'acd-kancho-hancho-shirt',
  //   title: '[ACD] Kancho Hancho Button Up Shirt',
  //   price: '$70.00 ',
  //   surcharges: { '2XL†': 2.00, '3XL†': 3.00, '4XL†': 5.00, '5XL†': 6.00, '6XL†': 7.00 },
  //   badge: '[ACD]',
  //   urgencyTag: 'Archiving',
  //   categories: 'Tops',
  //   keywords: "button-up shirt kancho hancho acd sketch casual lightweight artwork ali can't draw",
  //   sizes: ['S', 'M', 'L', 'XL', '2XL†', '3XL†', '4XL†', '5XL†', '6XL†'],
  //   images: [
  //     'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586211717117-1.png',
  //     'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586211717117-0.png',
  //     'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586211717117-12.png',
  //     'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176586211717117-13.png',
  //   ],
  //   details: [
  //     'Lightweight and breathable fabric for comfort.',
  //     'Features the "Kancho Hancho" [ACD] graphic.',
  //     'Classic button-up design with a relaxed fit.',
  //   ],
  // },

  {
    id: 'genki-sakura-duffel-bag',
    title: 'Sakura Duffel Bag',
    price: '$115.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'duffel bag sakura genki floral',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094616612021-1.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094616612021-3.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094616612021-2.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094616612021-5.png',
    ],
    colors: [],
    details: [
      'Spacious duffel bag with a floral sakura design.',
      'Durable material for everyday use.',
      'Front zip pocket and adjustable shoulder strap.',
    ],
  },

  {
    id: 'genki-two-faced-hoodie',
    title: 'Two Faced Hoodie',
    price: '$85.00 ',
    badge: '',
    categories: 'Tops',
    keywords: 'hoodie two-faced genki unique design',
    sizes: ['S', 'M', 'L', 'XL', '2XL†', '3XL†', '4XL†', '5XL†', '6XL†'],
    surcharges: { '2XL†': 2.00, '3XL†': 3.00, '4XL†': 5.00, '5XL†': 6.00, '6XL†': 7.00 },
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602693618730-12.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-173602693618730-13.png',
    ],
    colors: [],
    details: [
      'Unique two-faced design for high contrast styling.',
      'Mid-weight cotton blend.',
      'Oversized fit.',
    ],
  },

  {
    id: 'genki-shinobi-packable-jacket',
    title: 'Genki Village Shinobi Packable Jacket',
    price: '$85.00 ',
    badge: '',
    categories: ['Tops', 'Outerwear'],
    keywords: 'jacket packable shinobi genki lightweight warm comfortable',
    sizes: ['S', 'M', 'L', 'XL', '2XL'],
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1774992796/ca30fe45-c15b-45e0-8774-d30b12f90890_dm3zuv.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711008-0.png',
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-176509461712698-1.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: ['https://cdn.printful.me/t/quick-stores/variants/w339/1426525969cc3f6c137a7__825', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426525969cc3f6c4ca43__825', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426525969cc3f6d3ece0__825', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426525969cc3f6d74a37__825'] },
      { name: 'Navy', color: 'bg-gray-800', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170094910711014-2.png', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426526469cc3f732e63e__825', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426526469cc3f742e260__825','https://cdn.printful.me/t/quick-stores/variants/w339/1426526469cc3f74646e5__825'] },
      { name: 'Red', color: 'bg-red-600', images: ['https://cdn.printful.me/t/quick-stores/variants/w339/1426526969cc3f7a52bf9__825', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426526969cc3f7a76837__825','https://cdn.printful.me/t/quick-stores/variants/w339/1426526969cc3f7b71416__825','https://cdn.printful.me/t/quick-stores/variants/w339/1426526969cc3f7b99d56__825'] },
      { name: 'Royal Blue', color: 'bg-blue-800', images: ['https://cdn.printful.me/t/quick-stores/variants/w339/1426527469cc3f811711d__825', 'https://cdn.printful.me/t/quick-stores/variants/w339/1426527469cc3f814de07__825','https://cdn.printful.me/t/quick-stores/variants/w339/1426527469cc3f82572d5__825','https://cdn.printful.me/t/quick-stores/variants/w339/1426527469cc3f82ca9ee__825'] }
    ],
    details: [
      'Lightweight and packable for on-the-go lifestyles.',
      'Water-resistant fabric to keep you dry.',
    ],
  },

  {
    id: 'genki-shinobi-beanie',
    title: 'Genki Village Shinobi Beanie',
    price: '$30.00 ',
    badge: '',
    categories: 'Accessories',
    keywords: 'beanie shinobi ninja naruto genki warm comfortable knit hat',
    images: [
      'https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-170122662217496-0.png',
    ],
    colors: [
      { name: 'Black', color: 'bg-black', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17012266228936-0.png'] },
      { name: 'Red', color: 'bg-red-700', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17012266228939-0.png'] },
      { name: 'Blue', color: 'bg-blue-800' },
      { name: 'White', color: 'bg-white', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17012266228938-0.png'] },
      { name: 'Navy', color: 'bg-blue-950', images: ['https://uploads.twitchalerts.com/000/115/629/159/21699478-mockup-17012266228940-0.png'] },
    ],
    details: [
      'Soft knit material for warmth.',
      'Features the embroidered Shinobi logo.',
    ],
  },

  // =============================================================
  // SKATEBOARD DECKS - Custom build configurator
  // =============================================================
  createDeckProduct({
    id: 'genki-penumbra-deck',
    title: 'The Penumbra',
    keywords: 'skateboard shadow penumbra deck street skate genki custom build complete',
    description: 'Classic GENKI deck with the shared build configurator.',
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779317210/FadeRomajiFront_t81up8.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779317211/FadeRomajiSide_taojtx.png',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779383413/fadeHero_gnfhqf.png',
    ],
  }),
  createDeckProduct({
    id: 'saiko-psycho-split-deck',
    title: 'The Saiko Psycho Split',
    keywords: 'skateboard deck street skate saiko psycho split custom build complete',
    description: 'Saiko Psycho Split deck using the shared builder options.',
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1778111511/custom-skateboard-38dda22c-af73-4172-93b6-f07c00cb8fc4lgm_j9a79j.jpg',
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779317198/FaceSide_vdshtd.png',
      'https://placehold.co/800x3000/1a1a1a/ffffff?text=Saiko+Psycho+Face+Deck+Side',
    ],
  }),
  createDeckProduct({
    id: 'saiko-psycho-logo-deck',
    title: 'The Saiko Psycho Block',
    keywords: 'skateboard deck street skate saiko psycho logo custom build complete',
    description: 'Saiko Psycho Logo deck using the shared builder options.',
    images: [
      'https://res.cloudinary.com/dzhvdoifb/image/upload/v1779383711/f610cafc-e655-48f1-a51c-7bfc31ac71c4.png',
      'https://placehold.co/800x3000/1a1a1a/ffffff?text=Saiko+Psycho+Logo+Deck+Back',
      'https://placehold.co/800x3000/1a1a1a/ffffff?text=Saiko+Psycho+Logo+Deck+Side',
    ],
  }),
  createDeckProduct({ 
    id: 'the-blank-deck',
    title: 'The Blank',
    keywords: 'skateboard deck street skate blank custom build complete',
    description: 'Blank deck using the shared builder options.',
    images: [
      'https://products.boardpusher.com/2603/05/custom-skateboard-795af404-607d-4be9-bbc9-7a22f26db595lgm.jpg?v=cf',
      'https://placehold.co/800x3000/1a1a1a/ffffff?text=The+Blank+Deck+Side',
      'https://placehold.co/800x3000/1a1a1a/ffffff?text=The+Blank+Deck+Back',
    ],
  })
];

// Normalise urgencyTag values on load
const URGENCY_TAG_VALUES = new Set(['Archiving', 'Vaulting', 'Upgrading', '']);
function normalizeUrgencyTag(value) {
  const raw = value == null ? '' : String(value).trim();
  if (!raw) return '';
  const canonical = raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
  return URGENCY_TAG_VALUES.has(canonical) ? canonical : '';
}
PRODUCTS.forEach((product) => {
  product.urgencyTag = normalizeUrgencyTag(product.urgencyTag);
});