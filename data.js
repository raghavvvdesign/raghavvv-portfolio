/* Everything you might want to edit lives here: projects, words, links.
   A board is one screen of a project. Each cell sits on a grid:
   d = desktop [column, row, width, height] on 12 x 6
   m = phone   [column, row, width, height] on 4 x 8  */
const full = [1, 1, 12, 6];

const PROJECTS = [
  {
    id: 'al-ventuno', group: 'Branding', name: 'AL Ventuno', bg: '#E4D9BD', ink: '#2F321F',
    line: 'Breakfast, lunch, aperitivo. A place people drift back to all day.',
    facts: { Client: 'Café and aperitivo bar', Place: 'Lecce, Italy', Year: '2026', Made: 'Identity, mascot, packaging, merch' },
    swatches: ['#2F321F', '#7B8752', '#CEBB9A', '#F3EBD6'],
    tile: 'alv_hero', peek: ['alv_cup', 'alv_tee', 'alv_takeaway'], hero: 'alv_hero', alt: 'AL Ventuno cups, takeaway bag and menus',
    boards: [
      { ui: '#E4D9BD', bg: '#373F27', cells: [
        { svg: 'alv-logo', alt: 'AL Ventuno logo, two characters lounging on the lettering', bg: '#373F27', d: full, m: [1, 1, 4, 4], pad: 1 },
        { i: 'alv_dolci', alt: 'Dolci menu card', m: [1, 5, 4, 4] } ] },
      { cells: [
        { f: 'alv_cast', n: 3, alt: 'Hand-drawn cast of cups, glasses and pastries', fit: 1, bg: '#373F27', d: [1, 1, 8, 3], m: [1, 1, 4, 2] },
        { t: 'A cast of regulars', p: 'Hand-drawn characters instead of one static logo.', bg: '#8A8F66', ink: '#FBF6E6', d: [9, 1, 4, 2], m: [1, 3, 2, 2] },
        { i: 'alv_cup', alt: 'Branded coffee cup held in two hands', d: [9, 3, 4, 4], m: [3, 3, 2, 4] },
        { i: 'alv_takeaway', alt: 'Green takeaway bag against tiles', d: [1, 4, 5, 3], m: [1, 7, 4, 2] },
        { i: 'alv_tee', alt: 'Staff T-shirt', d: [6, 4, 3, 3], m: [1, 5, 2, 2] } ] },
      { cells: [
        { disc: 'alv_menu', t: 'The menu goes round', p: 'Ten cocktails from ten places, on one wheel.', alt: 'Circular cocktail menu turning through its ten drinks', bg: '#8A8F66', ink: '#FBF6E6', d: [1, 1, 5, 6], m: [1, 1, 4, 4] },
        { i: 'alv_plate', alt: 'Printed food paper on a plate', d: [6, 1, 4, 3], m: [1, 5, 2, 2] },
        { i: 'alv_coaster', alt: 'Round coaster', d: [10, 1, 3, 3], m: [3, 5, 2, 2] },
        { i: 'alv_insta', alt: 'Instagram profile', d: [6, 4, 3, 3], m: [1, 7, 2, 2] },
        { i: 'alv_cards', alt: 'Loyalty cards', d: [9, 4, 4, 3], m: [3, 7, 2, 2] } ] } ],
  },
  {
    id: 'branci', group: 'Branding', name: 'Branci', bg: '#FBF4CE', ink: '#C43024',
    line: 'Brunch and a pastry lab. <span class="nb">Nordic-clean</span> lines, Italian-warm details.',
    facts: { Client: 'Brunch and pastry lab', Place: 'Lecce, Italy', Year: '2026', Made: 'Identity, mascot, illustration, packaging' },
    swatches: ['#C43024', '#FFFBE6', '#F3E7DA', '#BFE0F2'],
    tile: 'br_bag', peek: ['br_holder', 'br_cup', 'br_brunch'], hero: 'br_hero', alt: 'Branci shopfront with illustrated window',
    boards: [
      { cells: [
        { i: 'br_bag', alt: 'Tiramisu lover shopping bag', d: [1, 1, 4, 6], m: [1, 1, 2, 4] },
        { f: 'br_logos', n: 3, alt: 'Branci logo family with mascot', fit: 1, bg: '#C43024', d: [5, 1, 5, 3], m: [1, 5, 4, 2] },
        { t: 'Hand-drawn warmth', p: 'Restraint in the layout, personality in the details.', bg: '#C43024', ink: '#FBF4CE', d: [10, 1, 3, 3], m: [3, 1, 2, 2] },
        { i: 'br_sign', alt: 'Branci wall sign', d: [5, 4, 4, 3], m: [1, 7, 4, 2] },
        { i: 'br_board', alt: 'Pavement sign', d: [9, 4, 4, 3], m: [3, 3, 2, 2] } ] },
      { cells: [
        { i: 'br_keys', alt: 'Key tags', d: [1, 1, 4, 3], m: [1, 3, 2, 3] },
        { i: 'br_holder', alt: 'Take a warm pause cup carrier', d: [1, 4, 4, 3], m: [3, 3, 2, 3] },
        { i: 'br_interior', alt: 'Inside the cafe', d: [5, 1, 8, 3], m: [1, 1, 4, 2] },
        { i: 'br_cup', alt: 'A little Branci every day cup', d: [5, 4, 4, 3], m: [1, 6, 2, 3] },
        { i: 'br_brunch', alt: 'My perfect brunch bag', d: [9, 4, 4, 3], m: [3, 6, 2, 3] } ] } ],
  },
  {
    id: 'nutrichef', group: 'Branding', name: 'NutriChef', bg: '#ECEAE0', ink: '#2B524A',
    line: 'Wellness, delivered. Premium, never clinical.',
    facts: { Client: 'Meal delivery and nutrition', Place: 'Thailand', Year: '2026', Made: 'Identity, stickers, packaging, photo direction' },
    swatches: ['#2B524A', '#73503C', '#E0CCA0', '#FFFFFF'],
    tile: 'nc_chef', peek: ['nc_crew', 'nc_lid', 'nc_bottles'], hero: 'nc_hero', alt: 'NutriChef crew T-shirt from behind',
    boards: [
      { ui: '#fff', cells: [
        { i: 'nc_mono', alt: 'The nc monogram over meal boxes', d: full, m: [1, 1, 4, 4] },
        { i: 'nc_crew', alt: 'Crew T-shirt and apron', m: [1, 5, 4, 4] } ] },
      { cells: [
        { t: 'Calm, not clinical', p: 'Diet stickers that say what is inside at a glance.', bg: '#2B524A', ink: '#ECEAE0', d: [1, 1, 4, 2], m: [1, 3, 2, 2] },
        { i: 'nc_sticker', alt: 'Nutrishred diet sticker', d: [1, 3, 4, 4], m: [3, 3, 2, 4] },
        { i: 'nc_bottles', alt: 'Smoothie bottle range', fit: 1, bg: '#73503C', d: [5, 1, 8, 3], m: [1, 1, 4, 2] },
        { f: 'nc_pattern', n: 3, alt: 'Line pattern of vegetables', d: [5, 4, 3, 3], m: [1, 5, 2, 2] },
        { i: 'nc_bowl', alt: 'NutriChef logo over a bowl', d: [8, 4, 5, 3], m: [1, 7, 4, 2] } ] },
      { cells: [
        { i: 'nc_chef', alt: 'Chef packing a bowl', d: [1, 1, 6, 3], m: [1, 1, 4, 2] },
        { i: 'nc_crew', alt: 'Crew T-shirt and apron', d: [7, 1, 3, 3], m: [1, 3, 2, 2] },
        { i: 'nc_bag', alt: 'Paper delivery bag', d: [10, 1, 3, 3], m: [3, 3, 2, 2] },
        { i: 'nc_menu', alt: 'Weekly menu', d: [1, 4, 3, 3], m: [1, 5, 4, 2] },
        { i: 'nc_lid', alt: 'Sealed meal bowl with label', d: [4, 4, 9, 3], m: [1, 7, 4, 2] } ] } ],
  },
  {
    id: 'aelya', group: 'Branding', name: 'AELYA', bg: '#EBE2DB', ink: '#181818',
    line: 'Made to move. Made to support.',
    facts: { Client: "Women's activewear", Place: 'Rennes, France', Year: '2026', Made: 'Mark, wordmark, colour, guidelines' },
    swatches: ['#9B6553', '#FFFFFF', '#A4B4CF', '#181818'],
    tile: 'ae_bag', peek: ['ae_hero', 'ae_sock', 'ae_front'], hero: 'ae_hero', alt: 'Stack of AELYA boxes',
    boards: [
      { ui: '#fff', cells: [
        { i: 'ae_bill', alt: 'AELYA billboard on a street wall', d: full, m: [1, 1, 4, 3] },
        { i: 'ae_bag', alt: 'AELYA shopping bag', m: [1, 4, 4, 5] } ] },
      { cells: [
        { svg: 'aelya-mark', alt: 'The AELYA mark being drawn', bg: '#F8F5F2', d: [1, 1, 5, 6], m: [1, 1, 4, 3], pad: 1 },
        { t: 'One fluid line', p: 'A single continuous curve: an "a" in motion.', bg: '#9B6553', ink: '#F9F5F2', d: [6, 1, 3, 3], m: [1, 4, 2, 2] },
        { i: 'ae_pouch', alt: 'Clear garment pouch', d: [9, 1, 4, 3], m: [3, 4, 2, 2] },
        { i: 'ae_cards', alt: 'Business cards', d: [6, 4, 4, 3], m: [1, 6, 4, 3] },
        { i: 'ae_tag', alt: 'Swing tags', d: [10, 4, 3, 3] } ] },
      { cells: [
        { i: 'ae_laptop', alt: 'Website on a laptop', d: [1, 1, 7, 3], m: [1, 1, 4, 2] },
        { i: 'ae_back', alt: 'Sports bra with branded band', d: [1, 4, 4, 3], m: [1, 3, 2, 3] },
        { i: 'ae_sock', alt: 'Sock with AELYA mark', d: [5, 4, 3, 3], m: [1, 6, 2, 3] },
        { i: 'ae_front', alt: 'AELYA activewear on a model', d: [8, 1, 5, 6], m: [3, 3, 2, 6] } ] } ],
  },
  {
    id: 'branci-panettone', group: 'Packaging', name: 'Branci Panettone', bg: '#C43024', ink: '#FBF4CE',
    line: 'A limited Christmas edition, <span class="nb">co-signed</span> with Alessandro Franchini.',
    facts: { Client: 'Branci, Christmas edition', Place: 'Lecce, Italy', Year: '2026', Made: 'Box, illustration, numbering, display' },
    swatches: ['#FBF4CE', '#F3E7DA', '#8E1D15'],
    tile: 'pn_hero', peek: ['pn_stack', 'pn_muffin', 'pn_shelf'], hero: 'pn_hero', alt: 'A tower of red panettone boxes',
    boards: [
      { cells: [
        { t: 'The panettone that sold the season', p: 'A gift, a display and a billboard in one box. Every one numbered, fully pre-booked.', bg: '#FBF4CE', ink: '#C43024', d: [1, 1, 4, 3], m: [1, 1, 4, 2] },
        { i: 'pn_shelf', alt: 'Boxes displayed on shelves', d: [1, 4, 4, 3], m: [3, 3, 2, 3] },
        { i: 'pn_muffin', alt: 'Chocolate panettone on its box', d: [5, 1, 4, 6], m: [1, 3, 2, 3] },
        { i: 'pn_stack', alt: 'Stack of panettone boxes', d: [9, 1, 4, 6], m: [1, 6, 4, 3] } ] } ],
  },
  {
    id: 'recursive-labs', group: 'Branding', name: 'Recursive Labs', bg: '#F4F1E8', ink: '#221C19',
    line: 'Design systems, not features.',
    facts: { Client: 'AI workflow studio', Place: 'New York, USA', Year: '2026', Made: 'Identity, sub-brand, patterns, illustration' },
    swatches: ['#E26F71', '#221C19', '#834240', '#FFFFFF', '#89C0B4'],
    tile: 'rl_tote', peek: ['rl_clock', 'rl_stage', 'rl_cards'], hero: 'rl_hero', alt: 'Black Recursive Labs polo',
    boards: [
      { ui: '#fff', bg: '#000', cells: [
        { i: 'rl_stage', alt: 'Recursive Labs logo on a conference stage', d: full, m: [1, 1, 4, 3] },
        { i: 'rl_pens', alt: 'Branded pens', m: [1, 4, 4, 2] },
        { i: 'rl_cards', alt: 'Business cards', m: [1, 6, 4, 3] } ] },
      { cells: [
        { i: 'rl_tote', alt: 'Where conversations spark intelligence tote', d: [1, 1, 5, 6], m: [1, 1, 4, 4] },
        { i: 'rl_clock', alt: 'From idea to working product in 24 hours', fit: 1, bg: '#E7DFD4', d: [6, 1, 4, 3], m: [1, 5, 2, 4] },
        { i: 'rl_cards', alt: 'Business cards', d: [10, 1, 3, 3] },
        { i: 'rl_profile', alt: 'Orbit profile page', fit: 1, bg: '#814C44', d: [6, 4, 3, 3], m: [3, 5, 2, 4] },
        { i: 'rl_pens', alt: 'Branded pens', fit: 1, bg: '#F3F3F3', d: [9, 4, 4, 3] } ] } ],
  },
  {
    id: 'cierro-callers', group: 'Branding', name: 'Cierro Callers', bg: '#EBDDD4', ink: '#3A332C',
    line: 'Where Wall Street speaks human.',
    facts: { Client: 'Premium calling agency', Place: 'Beverly Hills, USA', Year: '2025', Made: 'Logo concepts, identity, colour, type' },
    swatches: ['#C2B19C', '#998E80', '#FFFFFF', '#4A7BD0'],
    wide: 1, tile: 'cc_call', peek: ['cc_hero', 'cc_mission'], hero: 'cc_call', alt: 'Cierro Callers brand image, a caller checking his watch',
    boards: [
      { cells: [
        { i: 'cc_who', alt: 'Who we are page', d: [1, 1, 7, 3], m: [1, 1, 4, 3], fit: 1, bg: '#E6DFD7' },
        { i: 'cc_hero', alt: 'Interlocking C monogram', d: [8, 1, 5, 3] },
        { i: 'cc_mission', alt: 'Our missions page', d: [1, 4, 7, 3], m: [1, 4, 4, 3], pos: 'left' },
        { i: 'cc_colour', alt: 'Colour palette', fit: 1, bg: '#F3F3F3', d: [8, 4, 5, 3], m: [1, 7, 4, 2] } ] } ],
  },
  {
    id: 'nomu', group: 'Packaging', name: 'Nomu', bg: '#EDE8DC', ink: '#2E3328',
    line: 'Matcha for winding down, not waking up.',
    facts: { Kind: 'Passion project', About: 'Matcha and tea', Year: '2026', Made: 'Identity, mascot, packaging, signage' },
    swatches: ['#51614A', '#2E3328', '#FFFFFF', '#7BA33F'],
    tile: 'nm_boxes', peek: ['nm_menu', 'nm_tote', 'nm_whisk'], hero: 'nm_hero', alt: 'Nomu lightbox sign with sleeping raccoon dog',
    boards: [
      { ui: '#fff', cells: [
        { i: 'nm_awning', alt: 'Nomu storefront awning', d: full, m: [1, 1, 4, 4] },
        { i: 'nm_labels', alt: 'Nomu cards', m: [1, 5, 4, 4] } ] },
      { cells: [
        { i: 'nm_card', alt: 'Business card on a bamboo mat', d: [1, 1, 7, 3], m: [1, 1, 4, 3] },
        { f: 'nm_bowl', n: 5, alt: 'Tea bowl filled with changing matcha textures', fit: 1, bg: '#E8E0CF', d: [8, 1, 5, 3], m: [1, 4, 2, 2] },
        { i: 'nm_tote', alt: 'Tote bag', d: [1, 4, 4, 3], m: [3, 4, 2, 2] },
        { i: 'nm_boxes', alt: 'Matcha boxes', d: [5, 4, 8, 3], m: [1, 6, 4, 3] } ] },
      { cells: [
        { f: 'nm_logo', n: 2, beside: 'nm_pour', tints: ['#515942', '#E7E1CF'], alt: 'Pouring matcha beside the Nomu logo', d: [1, 1, 8, 3], m: [1, 1, 4, 3] },
        { i: 'nm_labels', alt: 'Green business cards', d: [1, 4, 4, 3], m: [1, 4, 2, 2] },
        { i: 'nm_whisk', alt: 'Bamboo whisks', d: [5, 4, 4, 3], m: [3, 4, 2, 2] },
        { i: 'nm_menu', alt: 'Matcha menu', d: [9, 1, 4, 6], m: [1, 6, 4, 3] } ] } ],
  },
  {
    id: 'bunhaus', group: 'Branding', name: 'Bunhaus', bg: '#F1EAD6', ink: '#2F45A0',
    line: 'Baked with heart. A bakery with a big grin.',
    facts: { Kind: 'Passion project', About: 'Bakery and café', Year: '2026', Made: 'Identity, mascot, icons, packaging' },
    swatches: ['#2F45A0', '#1A2560', '#FFFFFF'],
    tile: 'bh_hero', peek: ['bh_crew', 'bh_carrier', 'bh_store'], hero: 'bh_photo', out: { over: 'bh_menus', full: 'bh_out' }, alt: 'Bunhaus menus with the laughing baker',
    boards: [
      { cells: [
        { i: 'bh_store', alt: 'Bunhaus window decal', d: [1, 1, 4, 6], m: [1, 1, 2, 4] },
        { i: 'bh_crew', alt: 'Bunhaus uniforms', d: [5, 1, 4, 6], m: [3, 1, 2, 4] },
        { f: 'bh_icons', n: 3, alt: 'Coffee, cookie and bread icons', fit: 1, bg: '#3046A0', d: [9, 1, 4, 6], m: [1, 5, 4, 4] } ] },
      { cells: [
        { pop: 'bh_bags', alt: 'Bunhaus bread bags', bg: '#2F45A0', d: [1, 1, 5, 6], m: [1, 1, 4, 4] },
        { i: 'bh_carrier', alt: 'Baked with heart cup carrier', d: [6, 1, 4, 6], m: [3, 5, 2, 4] },
        { i: 'bh_sign', alt: 'Bunhaus hanging sign', d: [10, 1, 3, 3], m: [1, 7, 2, 2] },
        { t: 'Meet the baker', p: 'One jolly face on the bag, the window and the uniform.', bg: '#2F45A0', ink: '#F1EAD6', d: [10, 4, 3, 3], m: [1, 5, 2, 2] } ] } ],
  },
];

/* How the Work grid is cut. [column, row, width, height] */
const GRIDS = {
  desktop: {
    All: { c: 4, r: 3, at: { 'al-ventuno': [1, 1, 2, 1], branci: [3, 1, 1, 2], nutrichef: [4, 1, 1, 1], aelya: [1, 2, 1, 2], 'branci-panettone': [2, 2, 1, 1], 'recursive-labs': [4, 2, 1, 1], 'cierro-callers': [2, 3, 1, 1], nomu: [3, 3, 1, 1], bunhaus: [4, 3, 1, 1] } },
    Branding: { c: 4, r: 2, at: { 'al-ventuno': [1, 1, 2, 1], branci: [3, 1, 1, 1], nutrichef: [4, 1, 1, 1], aelya: [1, 2, 1, 1], 'recursive-labs': [2, 2, 1, 1], 'cierro-callers': [3, 2, 1, 1], bunhaus: [4, 2, 1, 1] } },
    Packaging: { c: 2, r: 1, at: { 'branci-panettone': [1, 1, 1, 1], nomu: [2, 1, 1, 1] } },
  },
  phone: {
    All: { c: 2, r: 5, at: { 'al-ventuno': [1, 1, 2, 1], branci: [1, 2, 1, 1], nutrichef: [2, 2, 1, 1], aelya: [1, 3, 1, 1], 'branci-panettone': [2, 3, 1, 1], 'recursive-labs': [1, 4, 1, 1], 'cierro-callers': [2, 4, 1, 1], nomu: [1, 5, 1, 1], bunhaus: [2, 5, 1, 1] } },
    Branding: { c: 2, r: 4, at: { 'al-ventuno': [1, 1, 2, 1], branci: [1, 2, 1, 1], nutrichef: [2, 2, 1, 1], aelya: [1, 3, 1, 1], 'recursive-labs': [2, 3, 1, 1], 'cierro-callers': [1, 4, 1, 1], bunhaus: [2, 4, 1, 1] } },
    Packaging: { c: 1, r: 2, at: { 'branci-panettone': [1, 1, 1, 1], nomu: [1, 2, 1, 1] } },
  },
};

/* role, where, when, project it opens (if any) */
const EXPERIENCE = [
  ['Independent brand designer', 'raghavvv.design', '2023 to now'],
  ['Brand identity + Christmas edition', 'Branci, Lecce, Italy', '2026', 'branci'],
  ['Brand identity', 'AL Ventuno, Lecce, Italy', '2026', 'al-ventuno'],
  ['Brand identity', 'NutriChef, Thailand', '2026', 'nutrichef'],
  ['Brand identity', 'AELYA, Rennes, France', '2026', 'aelya'],
  ['Brand identity', 'Recursive Labs, New York', '2026', 'recursive-labs'],
  ['Brand identity', 'Cierro Callers, Beverly Hills', '2025', 'cierro-callers'],
  ['Design creator', '@raghavvv.design on Instagram', 'Ongoing'],
];
const TOOLKIT = [['Ai', 'Illustrator'], ['Ps', 'Photoshop'], ['Pr', 'Premiere Pro'], ['Fg', 'Figma'], ['Fr', 'Framer']];
const GLANCE = [['3+', 'years designing brands'], ['4', 'countries'], ['8', 'brands in this folder']];

const QUOTES = [
  ['Working with Rag was a breeze. He grasped my vision better than native speakers. Fast, responsive, and solution-oriented, his proposals always exceeded expectations.', 'Matteo Tomasi', 'General Manager, AL Ventuno + Branci, Italy', '#fff', '#000'],
  ['Raghav is exceptional and understands the clients needs and requirements. Clean and has finesse to his work.', 'Carlton Pereira', 'Co-owner, NutriChef, Thailand', '#000', '#EDEDED'],
  ['Amazing work on the AELYA logo, patient, attentive to feedback, and delivered exactly the personal yet professional feel I was looking for.', 'Taoufik Houmadi', 'AELYA, France', '#E5AED1', '#000'],
];

/* title, line, picture shown on hover, project it opens */
const SERVICES = [
  ['Brand strategy', 'Positioning, audience, tone.', 'cc_call', 'cierro-callers'],
  ['Logo and identity', 'Marks, type and colour that scale.', 'ae_cards', 'aelya'],
  ['Packaging', 'Made to be picked up and kept.', 'pn_stack', 'branci-panettone'],
  ['Illustration and mascots', 'Characters with personality.', 'bh_store', 'bunhaus'],
  ['Brand guidelines', 'Rules your team can follow.', 'nc_bottles', 'nutrichef'],
  ['Social and campaigns', 'Templates and launch assets.', 'alv_insta', 'al-ventuno'],
];
const STEPS = [
  ['Discover', 'Questionnaire and kickoff call.'],
  ['Directions', 'Two creative routes.'],
  ['Refine', 'Focused feedback rounds.'],
  ['Deliver', 'Files, mockups, guidelines.'],
];
