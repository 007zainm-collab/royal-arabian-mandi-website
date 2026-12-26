/**
 * Royal Arabian Mandi — Complete Structured Menu Data
 * All 41 authentic menu items, portions, descriptions, and AUD prices.
 */

window.RAM_MENU_DATA = [
  {
    id: 'mandi',
    label: 'Mandi Specials',
    shortLabel: 'Mandi',
    tagline: 'Slow-cooked over glowing wood embers & served on fragrant saffron basmati rice',
    note: 'Portion Guide: Single · Double · Family (4–5 guests)',
    image: 'images/dish-lamb-mandi.jpg',
    imageAlt: 'Signature Royal Lamb Mandi served with saffron rice, roasted nuts, and chutneys',
    groups: [
      {
        title: 'Signature Tandoor Mandi',
        items: [
          {
            name: 'Royal Lamb Mandi',
            desc: 'Slow-cooked fall-off-the-bone tender lamb resting over fragrant saffron mandi rice, topped with toasted nuts & caramelized shallots.',
            badge: 'Signature',
            prices: [
              { label: 'Single', value: '$24.99' },
              { label: 'Double', value: '$47.99' },
              { label: 'Family', value: '$89.99' }
            ]
          },
          {
            name: 'Royal Chicken Mandi',
            desc: 'Whole spiced roasted chicken cooked slow for juicy tenderness over aromatic traditional mandi rice.',
            badge: 'Popular',
            prices: [
              { label: 'Single', value: '$24.99' },
              { label: 'Double', value: '$47.99' },
              { label: 'Family', value: '$89.99' }
            ]
          },
          {
            name: 'Chicken 65 Mandi',
            desc: 'Crispy, golden-fried South Indian spiced Chicken 65 paired over steaming saffron mandi rice.',
            prices: [
              { label: 'Single', value: '$25.99' },
              { label: 'Double', value: '$49.99' }
            ]
          },
          {
            name: 'Tandoori Mandi (Maryland)',
            desc: 'Flame-grilled tandoori maryland chicken infused with smoky spices over traditional mandi rice.',
            prices: [
              { label: 'Single', value: '$25.99' },
              { label: 'Double', value: '$49.99' }
            ]
          },
          {
            name: 'Al-Faham Mandi',
            desc: 'Charcoal-grilled Arabian Al-Faham chicken marinated in hand-blended spices, served mandi style.',
            prices: [
              { label: 'Single', value: '$25.99' },
              { label: 'Double', value: '$49.99' }
            ]
          },
          {
            name: 'Barramundi Fish Mandi',
            desc: 'Fresh grilled barramundi seasoned with aromatic coastal Arabian spices over spiced mandi rice.',
            prices: [
              { label: 'Single', value: '$27.99' },
              { label: 'Double', value: '$52.99' }
            ]
          },
          {
            name: 'Mix Mandi',
            desc: 'The best of both royal worlds — tender slow-cooked lamb and spiced roasted chicken over mandi rice.',
            prices: [
              { label: 'Single', value: '$26.99' },
              { label: 'Double', value: '$48.99' }
            ]
          },
          {
            name: 'Lamb Mandi — Leg / Shoulder',
            desc: 'Ceremonial whole-cut slow-cooked lamb feast for celebrations. Quarter (5–7 ppl) · Half (12–14 ppl) · Full (24–28 ppl).',
            badge: 'Pre-Order',
            featured: true,
            prices: [
              { label: 'Quarter (5–7)', value: '$159.99' },
              { label: 'Half (12–14)', value: '$299.99' },
              { label: 'Full (24–28)', value: '$559.99' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'starters',
    label: 'Starters & Kebabs',
    shortLabel: 'Starters',
    tagline: 'Charcoal-kissed kebabs, sizzling chops, and flame-grilled Arabian specialities',
    note: 'Freshly grilled over live charcoal to order',
    image: 'images/dish-charcoal-kebabs.jpg',
    imageAlt: 'Royal Charcoal Kebab and Starter Platter with lamb chops, Al-Faham chicken, and tikkas',
    groups: [
      {
        title: 'Starters & Charcoal Kebabs',
        items: [
          {
            name: 'Chicken 65',
            desc: 'Golden-fried chicken bites tossed with aromatic South Indian spices and crisp curry leaves.',
            prices: [{ value: '$17.99' }]
          },
          {
            name: 'Talawa Gosh',
            desc: 'Tender mutton slices pan-fried to a rich, savoury crisp with roasted spices and herbs.',
            prices: [{ value: '$17.99' }]
          },
          {
            name: 'Reshmi Malai Kebab (6 pcs)',
            desc: 'Silky, cream-marinated chicken skewers grilled to a delicate smoky finish.',
            prices: [{ value: '$17.99' }]
          },
          {
            name: 'Tandoori Tikka (6 pcs)',
            desc: 'Classic tandoori-spiced chicken tikka charred over charcoal for a bold smoky aroma.',
            prices: [{ value: '$17.99' }]
          },
          {
            name: 'Hariyali Tikka (6 pcs)',
            desc: 'Fresh mint, coriander, and green herb-marinated chicken grilled to juicy perfection.',
            prices: [{ value: '$17.99' }]
          },
          {
            name: 'Lamb Seekh Kebab (4 pcs)',
            desc: 'Hand-minced, herb-seasoned lamb seekh kebabs charcoal-grilled to succulent perfection.',
            prices: [{ value: '$18.99' }]
          },
          {
            name: 'Loin Chops (3 pcs)',
            desc: 'Juicy lamb loin chops deeply marinated and charcoal-grilled for a rich smoky crust.',
            prices: [{ value: '$18.99' }]
          },
          {
            name: 'BBQ Shoulder Chops (3 pcs)',
            desc: 'Smoky, charcoal-grilled lamb shoulder chops layered with rich, robust Arabian flavours.',
            prices: [{ value: '$18.99' }]
          },
          {
            name: 'Tandoori Flamed Chicken',
            desc: 'Flame-grilled tandoori maryland chicken finished with our signature house spice blend.',
            badge: '4 pc / 2 pc',
            prices: [
              { label: '2 pcs', value: '$15.99' },
              { label: '4 pcs', value: '$24.99' }
            ]
          },
          {
            name: 'Arabian Grilled Chicken',
            desc: 'Succulent grilled chicken infused with traditional Arabian herbs and warm spices.',
            prices: [
              { label: 'Half', value: '$15.99' },
              { label: 'Full', value: '$24.99' }
            ]
          },
          {
            name: 'Royal Al-Faham Chicken',
            desc: 'Slow-marinated and charcoal-grilled Arabian chicken finished with authentic smoky spices.',
            badge: 'Signature',
            prices: [
              { label: 'Half', value: '$17.99' },
              { label: 'Full', value: '$27.99' }
            ]
          },
          {
            name: 'Barramundi (Fish)',
            desc: 'Fresh Australian barramundi grilled to flaky perfection with fragrant coastal spices.',
            prices: [
              { label: 'Half', value: '$19.99' },
              { label: 'Full', value: '$29.99' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'biryani',
    label: 'Hyderabadi Biryani',
    shortLabel: 'Biryani',
    tagline: 'Authentic Hyderabadi Zafrani Dum Biryani slow-sealed in aromatic saffron steam',
    note: 'Served with Chicken 65, boiled egg, cooling raita & signature mirchi ka salan',
    image: 'images/dish-hyderabadi-biryani.jpg',
    imageAlt: 'Steaming copper handi of Hyderabadi Zafrani Dum Biryani with mirchi ka salan and raita',
    groups: [
      {
        title: 'Hyderabadi Zafrani Dum Biryani',
        items: [
          {
            name: 'Royal Special Chicken Dum Biryani',
            desc: 'Fragrant saffron-infused aged basmati rice layered with marinated chicken. Includes Chicken 65, boiled egg, raita & special mirchi ka salan.',
            badge: 'Popular',
            prices: [
              { label: 'Special', value: '$18.99' },
              { label: 'Family (4–6)', value: '$79.99' }
            ]
          },
          {
            name: 'Royal Special Mutton Dum Biryani',
            desc: 'Slow-cooked dum mutton layered with zafrani basmati rice & caramelized onions. Includes Chicken 65, boiled egg, raita & special mirchi ka salan.',
            badge: 'Royal Classic',
            prices: [
              { label: 'Special', value: '$19.99' },
              { label: 'Family (4–6)', value: '$79.99' }
            ]
          }
        ]
      }
    ]
  },
  {
    id: 'platters',
    label: 'Feast Platters',
    shortLabel: 'Platters',
    tagline: 'Grand ceremonial sharing platters crafted for family tables and royal gatherings',
    note: 'From intimate starter platters to banquets for 25 guests',
    image: 'images/dish-feast-platter.jpg',
    imageAlt: 'Grand Royal Feast Mandi Platter on hammered brass tray for sharing',
    groups: [
      {
        title: 'Royal Signature Starter Platters',
        items: [
          {
            name: 'Mini Platter',
            desc: '3 Pcs Lamb Seekh Kebab, 3 Pcs Reshmi Malai Kebab, 3 Pcs Tandoori Tikka.',
            prices: [{ value: '$34.99' }]
          },
          {
            name: 'Lamb Platter',
            desc: '4 Pcs Lamb Seekh Kebab, 3 Pcs Loin Chops, 3 Pcs BBQ Shoulder Chops.',
            badge: 'Meat Lovers',
            prices: [{ value: '$44.99' }]
          },
          {
            name: 'Family Platter',
            desc: '4 Pcs Lamb Seekh Kebab, 4 Pcs Reshmi Malai Kebab, 4 Pcs Tandoori Tikka, 4 Pcs Hariyali Tikka.',
            badge: 'Best Value',
            prices: [{ value: '$49.99' }]
          }
        ]
      },
      {
        title: 'Royal Feast Mandi Platters',
        items: [
          {
            name: 'Royal Prince (3–4 ppl)',
            desc: '2 Pcs Tender Lamb, Half Chicken, 3 Pcs Tikka, 2 Tandoori Maryland served over aromatic mandi rice.',
            prices: [{ label: '3–4 Guests', value: '$84.99' }]
          },
          {
            name: 'Royal Sultan (4–6 ppl)',
            desc: '4 Pcs Tender Lamb, Whole Chicken, 3 Pcs Tikka, 4 Pcs Lamb Seekh Kebab over mandi rice.',
            badge: 'Popular',
            prices: [{ label: '4–6 Guests', value: '$114.99' }]
          },
          {
            name: 'Royal Emperor (7–9 ppl)',
            desc: '8–10 Pcs Tender Lamb, 9 Pcs Chicken Tikka, 9 Pcs Lamb Seekh Kebab over generous mandi rice.',
            prices: [{ label: '7–9 Guests', value: '$149.99' }]
          },
          {
            name: 'Royal Majestic (10–12 ppl)',
            desc: '2 Full Chicken, 4 Pcs Tandoori Maryland, 12 Chicken Tikka Kebab over ceremonial mandi rice.',
            prices: [{ label: '10–12 Guests', value: '$229.99' }]
          },
          {
            name: 'Royal Majilis (12–14 ppl)',
            desc: '1 Full Portion Lamb, 1 Whole Chicken, 12 Lamb Seekh Kebab, 12 Chicken Tikka over fragrant mandi rice.',
            prices: [{ label: '12–14 Guests', value: '$259.99' }]
          },
          {
            name: 'Royal Arabian (20–25 ppl)',
            desc: 'Half Slow-Cooked Lamb, 2 Full Chicken, 15 Chicken Kebab, 15 Seekh Kebab, 1 Royal Al-Faham Chicken over grand mandi rice.',
            badge: 'Grand Banquet',
            featured: true,
            prices: [{ label: '20–25 Guests', value: '$459.99' }]
          }
        ]
      }
    ]
  },
  {
    id: 'extras',
    label: 'Chai, Drinks & Extras',
    shortLabel: 'Drinks & Extras',
    tagline: 'Velvety Hyderabadi Irani Chai, handcrafted sparkling mojitos & essential accompaniments',
    note: 'Freshly brewed Irani Chai & chilled mocktails available until 1 AM',
    image: 'images/dish-beverages.jpg',
    imageAlt: 'Three handcrafted mocktails including Midnight Mojito, Berry Fusion Mojito, and Lemon Lime Refresher',
    groups: [
      {
        title: 'Irani Chai & Bun Maska',
        items: [
          {
            name: 'Small Irani Chai',
            desc: 'Rich, slow-brewed Hyderabadi tea reduction simmered with creamy condensed milk and warm cardamom.',
            prices: [{ value: '$2.99' }]
          },
          {
            name: 'Medium Irani Chai',
            desc: 'A generous glass of our velvety, aromatic signature Irani Chai.',
            prices: [{ value: '$4.99' }]
          },
          {
            name: 'Bun Maska',
            desc: 'Soft, pillowy lightly toasted bun generously layered with whipped sweet butter.',
            prices: [{ value: '$5.49' }]
          },
          {
            name: 'Combo (Chai & Bun Maska)',
            desc: 'Our beloved late-night pairing — steaming Irani Chai served with warm buttered Bun Maska.',
            badge: 'House Favourite',
            prices: [{ value: '$7.49' }]
          }
        ]
      },
      {
        title: 'Handcrafted Beverages & Mojitos',
        items: [
          {
            name: 'Midnight Mojito',
            desc: 'Deep dark-berry infusion muddled with fresh mint, citrus zest, and sparkling fizz over crushed ice.',
            badge: 'Signature',
            prices: [{ value: '$7.49' }]
          },
          {
            name: 'Berry Fusion Mojito',
            desc: 'Vibrant blend of muddled summer berries, fresh mint leaves, and crisp lime refresher.',
            prices: [{ value: '$7.49' }]
          },
          {
            name: 'Lemon Lime Refresher',
            desc: 'Zesty fresh lemon and lime over crushed ice with cooling mint — the ideal grill companion.',
            prices: [{ value: '$7.49' }]
          },
          {
            name: 'Mojito Jug',
            desc: 'Table sharing pitcher of your favourite freshly muddled house mojito.',
            badge: 'For the Table',
            prices: [{ value: '$15.99' }]
          },
          {
            name: 'Soft Drink',
            desc: 'Chilled classic soft drink selection.',
            prices: [{ value: '$2.99' }]
          },
          {
            name: 'Energy Drink',
            desc: 'Served ice-cold.',
            prices: [{ value: '$4.99' }]
          }
        ]
      },
      {
        title: 'Rice, Breads & House Sauces',
        items: [
          {
            name: 'Mandi Rice',
            desc: 'Aromatic saffron-kissed long-grain basmati cooked in traditional spiced stock.',
            prices: [{ value: '$11.99' }]
          },
          {
            name: 'Bukhari Rice',
            desc: 'Fragrant Arabian spiced rice simmered with sweet carrots, warm spices, and caramelized onion.',
            prices: [{ value: '$11.99' }]
          },
          {
            name: 'Garlic Naan / Warqi Paratha',
            desc: 'Freshly baked blistered garlic naan or crisp, flaky layered warqi paratha.',
            prices: [{ value: '$3.49' }]
          },
          {
            name: 'Mandi Chutney / Garlic Mayo / Mirchi Salan (Small)',
            desc: 'Fresh house-made Arabian tomato daqoos, velvety garlic mayo, or rich Hyderabadi mirchi ka salan.',
            prices: [{ value: '$2.49' }]
          },
          {
            name: 'Mandi Chutney / Garlic Mayo / Mirchi Salan (Med)',
            desc: 'Medium sharing bowl of our signature house chutneys and sauces.',
            prices: [{ value: '$5.49' }]
          }
        ]
      }
    ]
  },
  {
    id: 'desserts',
    label: 'Desserts',
    shortLabel: 'Desserts',
    tagline: 'Royal Hyderabadi & Arabian sweets crafted to bring a decadent close to your feast',
    note: 'Prepared fresh with saffron, cardamom, cream & roasted nuts',
    image: 'images/dish-desserts.jpg',
    imageAlt: 'Royal Dessert Trio featuring Mango Delight, Double Ka Meetha, and Gajar ka Halwa',
    groups: [
      {
        title: 'Royal Sweet Finishes',
        items: [
          {
            name: 'Mango Delight',
            desc: 'Velvety chilled layers of sweet Alphonso-style mango cream, fruit cubes, and crushed pistachio.',
            badge: 'Popular',
            prices: [{ value: '$7.99' }]
          },
          {
            name: 'Cream Fruit Salad',
            desc: 'Chilled seasonal fruits folded into lightly sweetened cardamom cream and toasted nuts.',
            prices: [{ value: '$7.99' }]
          },
          {
            name: 'Gajar ka Halwa',
            desc: 'Slow-simmered caramelized carrot pudding enriched with ghee, khoya, cardamom, and roasted cashews.',
            prices: [{ value: '$6.99' }]
          },
          {
            name: 'Double Ka Meetha',
            desc: 'Classic royal Hyderabadi saffron-soaked bread pudding steeped in rich rabri and garnished with nuts.',
            badge: 'Heritage',
            prices: [{ value: '$6.99' }]
          },
          {
            name: 'Qubani Meetha',
            desc: 'Slow-stewed sweet Hyderabadi dried apricot compote topped with silky cream and almonds.',
            badge: 'Seasonal',
            prices: [{ value: '$7.99' }]
          }
        ]
      }
    ]
  }
];

window.RAM_GALLERY_DATA = [
  {
    src: 'images/hero-royal-mandi.jpg',
    title: 'The Royal Mandi Experience',
    category: 'Signature Feast',
    desc: 'Slow-cooked lamb shoulder over fragrant saffron basmati rice, toasted almonds, and golden raisins under warm Arabian lantern light.',
    span: 'featured'
  },
  {
    src: 'images/ambiance-dining-hall.jpg',
    title: 'Warm Arabian Hospitality',
    category: 'The Dining Hall',
    desc: 'Intimate velvet seating, backlit geometric arches, and glowing brass filigree lanterns designed for family gatherings and late-night dining.',
    span: 'normal'
  },
  {
    src: 'images/dish-lamb-mandi.jpg',
    title: 'Royal Lamb Shank Mandi',
    category: 'Mandi Specials',
    desc: 'Fall-off-the-bone tandoor-roasted lamb shank served with fiery red daqoos chutney and cooling raita.',
    span: 'normal'
  },
  {
    src: 'images/dish-charcoal-kebabs.jpg',
    title: 'Charcoal Kebabs & Al-Faham',
    category: 'From the Grill',
    desc: 'Succulent lamb loin chops, Royal Al-Faham chicken, Reshmi Malai, Tandoori, Hariyali Tikka, and Lamb Seekh Kebabs.',
    span: 'normal'
  },
  {
    src: 'images/dish-hyderabadi-biryani.jpg',
    title: 'Hyderabadi Zafrani Dum Biryani',
    category: 'Royal Biryani',
    desc: 'Slow-sealed copper handi biryani layered with saffron basmati, served alongside Chicken 65, boiled egg, mirchi ka salan, and raita.',
    span: 'normal'
  },
  {
    src: 'images/dish-feast-platter.jpg',
    title: 'Ceremonial Feast Platters',
    category: 'Group Dining',
    desc: 'Generous hammered-brass platters built for sharing — from Royal Prince (3–4 guests) to Royal Arabian (20–25 guests).',
    span: 'wide'
  },
  {
    src: 'images/dish-irani-chai.jpg',
    title: 'Irani Chai & Bun Maska',
    category: 'Late-Night Ritual',
    desc: 'Rich, velvety slow-brewed tea reduction topped with crushed pistachio and saffron beside warm buttered Bun Maska.',
    span: 'normal'
  },
  {
    src: 'images/dish-beverages.jpg',
    title: 'Handcrafted Mojitos',
    category: 'Beverages',
    desc: 'Midnight Mojito, Berry Fusion Mojito, and Lemon Lime Refresher muddled fresh with berries, mint, and crushed ice.',
    span: 'normal'
  },
  {
    src: 'images/dish-desserts.jpg',
    title: 'Royal Dessert Trio',
    category: 'Sweet Finishes',
    desc: 'Chilled Mango Delight, warm saffron Double Ka Meetha, and caramelized Gajar ka Halwa.',
    span: 'wide'
  },
  {
    src: 'images/story-tandoor-craft.jpg',
    title: 'Art of the Tandoor',
    category: 'Our Craft',
    desc: 'Glowing charcoal embers, black Arabian loomi, Kashmiri saffron, green cardamom, and generations of slow-roasting mastery.',
    span: 'wide'
  }
];
