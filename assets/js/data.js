/* Product data: edit names, blurbs and specs here. */
const CATEGORIES = [
 {
  "slug": "sandstone-paving",
  "name": "Sandstone Paving",
  "sub": true,
  "blurb": "Himalayan and Sahara sandstone."
 },
 {
  "slug": "honed-paving",
  "name": "Honed Paving",
  "sub": true,
  "blurb": "Smooth honed paving in Fossil Mint sandstone."
 },
 {
  "slug": "limestone-paving",
  "name": "Limestone Paving",
  "sub": true,
  "blurb": "Tandur Yellow, Tandur Grey and Kadappa Black."
 },
 {
  "slug": "tumbled-paving",
  "name": "Tumbled Paving",
  "sub": false,
  "blurb": "Softened edges and an aged look for traditional spaces."
 },
 {
  "slug": "slabs",
  "name": "Slabs",
  "sub": false,
  "blurb": "Large-format slabs for terraces, floors and cladding."
 },
 {
  "slug": "crazy-paving",
  "name": "Crazy Paving",
  "sub": true,
  "blurb": "Irregular pieces in sandstone and black limestone."
 },
 {
  "slug": "lintels",
  "name": "Lintels",
  "sub": true,
  "blurb": "Stone beams in sandstone and black limestone."
 },
 {
  "slug": "cobbles",
  "name": "Cobbles",
  "sub": true,
  "blurb": "Setts in sandstone and limestone, four colours."
 },
 {
  "slug": "tumbled-cobbles",
  "name": "Tumbled Cobbles",
  "sub": false,
  "blurb": "Softened, rounded setts with an aged look."
 },
 {
  "slug": "steppers",
  "name": "Steppers",
  "sub": true,
  "blurb": "Stepping stones in Sahara sandstone and black limestone."
 },
 {
  "slug": "bullnosed-copings",
  "name": "Bullnosed Copings",
  "sub": false,
  "blurb": "Rounded-edge copings for pool edges, steps and walls."
 },
 {
  "slug": "wall-copings",
  "name": "Wall Copings",
  "sub": false,
  "blurb": "Weathered caps to protect the top of a wall."
 },
 {
  "slug": "walling-stone",
  "name": "Walling Stone",
  "sub": false,
  "blurb": "Rough-dressed building stone for walls and retaining work."
 },
 {
  "slug": "cnc-products",
  "name": "CNC Products",
  "sub": false,
  "blurb": "Carved jaalis, medallions, fountains and custom pieces."
 },
 {
  "slug": "wall-panels",
  "name": "Wall Panels",
  "sub": true,
  "blurb": "Ledge, castle, field, shotblasted and rockface."
 },
 {
  "slug": "boulders",
  "name": "Boulders",
  "sub": false,
  "blurb": "Natural boulders for landscaping and garden features."
 }
];

const PRODUCTS = [
 {
  "slug": "himalayan-sandstone",
  "cat": "sandstone-paving",
  "name": "Himalayan Sandstone",
  "stone": "Sandstone",
  "blurb": "Soft grey, pink and brown tones with a fine natural grain.",
  "desc": "Himalayan sandstone blends soft grey, pink and brown tones with a fine natural grain. Himalayan Sandstone is supplied as calibrated paving slabs for patios, driveways, paths and pool surrounds. Slabs are graded so colour and thickness stay consistent across a project.",
  "finishes": [
   "Natural riven",
   "Sawn",
   "Honed"
  ],
  "sizes": "600 x 300, 600 x 600, 900 x 600 mm and custom",
  "thickness": "20 - 30 mm calibrated, 30 - 50 mm natural",
  "colours": [
   "Grey",
   "Pink",
   "Brown"
  ],
  "uses": [
   "Patios",
   "Driveways",
   "Garden paths",
   "Pool surrounds"
  ]
 },
 {
  "slug": "sahara-sandstone",
  "cat": "sandstone-paving",
  "name": "Sahara Sandstone",
  "stone": "Sandstone",
  "blurb": "Warm golden sandstone that brightens outdoor spaces.",
  "desc": "Sahara sandstone is warm and golden, with sandy tones that brighten outdoor spaces. Sahara Sandstone is supplied as calibrated paving slabs for patios, driveways, paths and pool surrounds. Slabs are graded so colour and thickness stay consistent across a project.",
  "finishes": [
   "Natural riven",
   "Sawn",
   "Honed"
  ],
  "sizes": "600 x 300, 600 x 600, 900 x 600 mm and custom",
  "thickness": "20 - 30 mm calibrated, 30 - 50 mm natural",
  "colours": [
   "Gold",
   "Beige",
   "Brown"
  ],
  "uses": [
   "Patios",
   "Driveways",
   "Garden paths",
   "Pool surrounds"
  ]
 },
 {
  "slug": "fossil-mint-sandstone-honed-paving",
  "cat": "honed-paving",
  "name": "Fossil Mint Sandstone Honed Paving",
  "stone": "Sandstone",
  "blurb": "Pale green-beige stone with natural fossil-like markings.",
  "desc": "Fossil Mint sandstone is a pale green-beige stone with natural fossil-like markings. Fossil Mint Sandstone Honed Paving has a smooth, matt honed surface that suits terraces, courtyards and interior floors.",
  "finishes": [
   "Honed"
  ],
  "sizes": "600 x 300, 600 x 600, 900 x 600 mm and custom",
  "thickness": "20 - 30 mm",
  "colours": [
   "Mint",
   "Beige",
   "Green"
  ],
  "uses": [
   "Terraces",
   "Courtyards",
   "Interior floors",
   "Walkways"
  ]
 },
 {
  "slug": "tandur-yellow-limestone",
  "cat": "limestone-paving",
  "name": "Tandur Yellow Limestone",
  "stone": "Limestone",
  "blurb": "Bright, even yellow limestone with a smooth fine texture.",
  "desc": "Tandur Yellow limestone is a bright, even yellow stone with a smooth, fine texture. Tandur Yellow Limestone is supplied as calibrated paving slabs for patios, driveways, paths and pool surrounds. Slabs are graded so colour and thickness stay consistent across a project.",
  "finishes": [
   "Natural riven",
   "Sawn",
   "Honed"
  ],
  "sizes": "600 x 300, 600 x 600, 900 x 600 mm and custom",
  "thickness": "20 - 30 mm calibrated, 30 - 50 mm natural",
  "colours": [
   "Yellow",
   "Cream",
   "Gold"
  ],
  "uses": [
   "Patios",
   "Driveways",
   "Garden paths",
   "Pool surrounds"
  ]
 },
 {
  "slug": "tandur-grey-limestone",
  "cat": "limestone-paving",
  "name": "Tandur Grey Limestone",
  "stone": "Limestone",
  "blurb": "Cool blue-grey limestone with a clean, uniform look.",
  "desc": "Tandur Grey limestone is a cool blue-grey stone with a clean, uniform look. Tandur Grey Limestone is supplied as calibrated paving slabs for patios, driveways, paths and pool surrounds. Slabs are graded so colour and thickness stay consistent across a project.",
  "finishes": [
   "Natural riven",
   "Sawn",
   "Honed"
  ],
  "sizes": "600 x 300, 600 x 600, 900 x 600 mm and custom",
  "thickness": "20 - 30 mm calibrated, 30 - 50 mm natural",
  "colours": [
   "Blue grey",
   "Grey",
   "Charcoal"
  ],
  "uses": [
   "Patios",
   "Driveways",
   "Garden paths",
   "Pool surrounds"
  ]
 },
 {
  "slug": "kadappa-black-limestone",
  "cat": "limestone-paving",
  "name": "Kadappa Black Limestone",
  "stone": "Limestone",
  "blurb": "Dense, deep black limestone with a refined finish.",
  "desc": "Kadappa Black limestone is a dense, deep black stone with a refined finish. Kadappa Black Limestone is supplied as calibrated paving slabs for patios, driveways, paths and pool surrounds. Slabs are graded so colour and thickness stay consistent across a project.",
  "finishes": [
   "Natural riven",
   "Sawn",
   "Honed"
  ],
  "sizes": "600 x 300, 600 x 600, 900 x 600 mm and custom",
  "thickness": "20 - 30 mm calibrated, 30 - 50 mm natural",
  "colours": [
   "Black",
   "Charcoal"
  ],
  "uses": [
   "Patios",
   "Driveways",
   "Garden paths",
   "Pool surrounds"
  ]
 },
 {
  "slug": "tumbled-paving",
  "cat": "tumbled-paving",
  "name": "Tumbled Paving",
  "stone": "Sandstone",
  "blurb": "Softened edges and an aged look for traditional spaces.",
  "desc": "Tumbled Paving has been tumbled to soften edges and surfaces, giving an aged, weathered character that suits period and cottage gardens.",
  "finishes": [
   "Tumbled"
  ],
  "sizes": "Random, 600 x 300 and custom",
  "thickness": "20 - 40 mm",
  "colours": [
   "Buff",
   "Rose",
   "Mint",
   "Autumn"
  ],
  "uses": [
   "Patios",
   "Garden paths",
   "Courtyards",
   "Heritage projects"
  ]
 },
 {
  "slug": "slabs",
  "cat": "slabs",
  "name": "Slabs",
  "stone": "Sandstone / Limestone",
  "blurb": "Large-format slabs for terraces, floors and cladding.",
  "desc": "Slabs are cut as large-format slabs for terraces, floors, steps and cladding, in sawn, honed or flamed finish.",
  "finishes": [
   "Honed",
   "Sawn",
   "Flamed",
   "Brushed"
  ],
  "sizes": "600 x 600, 900 x 600, 1200 x 600 mm and custom",
  "thickness": "20 - 40 mm",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Terraces",
   "Floors",
   "Steps",
   "Commercial paving"
  ]
 },
 {
  "slug": "sahara-sandstone-crazy",
  "cat": "crazy-paving",
  "name": "Sahara Sandstone Crazy",
  "stone": "Sandstone",
  "blurb": "Warm golden sandstone that brightens outdoor spaces.",
  "desc": "Sahara sandstone is warm and golden, with sandy tones that brighten outdoor spaces. Crazy paving is made of irregular, naturally edged pieces that fit together like a puzzle, for informal paths and garden features.",
  "finishes": [
   "Natural riven",
   "Tumbled"
  ],
  "sizes": "Irregular, 150 - 600 mm pieces",
  "thickness": "15 - 25 mm",
  "colours": [
   "Gold",
   "Beige",
   "Brown"
  ],
  "uses": [
   "Garden paths",
   "Feature areas",
   "Rustic courtyards"
  ]
 },
 {
  "slug": "black-limestone-crazy",
  "cat": "crazy-paving",
  "name": "Black Limestone Crazy",
  "stone": "Limestone",
  "blurb": "Dense, deep black limestone with a refined finish.",
  "desc": "Kadappa Black limestone is a dense, deep black stone with a refined finish. Crazy paving is made of irregular, naturally edged pieces that fit together like a puzzle, for informal paths and garden features.",
  "finishes": [
   "Natural riven",
   "Tumbled"
  ],
  "sizes": "Irregular, 150 - 600 mm pieces",
  "thickness": "15 - 25 mm",
  "colours": [
   "Black",
   "Charcoal"
  ],
  "uses": [
   "Garden paths",
   "Feature areas",
   "Rustic courtyards"
  ]
 },
 {
  "slug": "sandstone-lintels",
  "cat": "lintels",
  "name": "Sandstone Lintels",
  "stone": "Sandstone",
  "blurb": "Stone beams for doors, windows and openings.",
  "desc": "Lintels span doors, windows and arches, adding strength and a finished look to the opening. Cut to your length and section.",
  "finishes": [
   "Sawn",
   "Honed",
   "Chamfered edge"
  ],
  "sizes": "Cut to order, up to 2400 mm long",
  "thickness": "75 - 150 mm",
  "colours": [
   "Buff",
   "Rose",
   "Mint",
   "Autumn"
  ],
  "uses": [
   "Door heads",
   "Window heads",
   "Fireplaces",
   "Garden gates"
  ]
 },
 {
  "slug": "black-limestone-lintels",
  "cat": "lintels",
  "name": "Black Limestone Lintels",
  "stone": "Limestone",
  "blurb": "Dense, deep black limestone with a refined finish.",
  "desc": "Kadappa Black limestone is a dense, deep black stone with a refined finish. Lintels span doors, windows and arches, adding strength and a finished look to the opening. Cut to your length and section.",
  "finishes": [
   "Sawn",
   "Honed",
   "Chamfered edge"
  ],
  "sizes": "Cut to order, up to 2400 mm long",
  "thickness": "75 - 150 mm",
  "colours": [
   "Black",
   "Charcoal"
  ],
  "uses": [
   "Door heads",
   "Window heads",
   "Fireplaces",
   "Garden gates"
  ]
 },
 {
  "slug": "fossil-mint-sandstone-cobbles",
  "cat": "cobbles",
  "name": "Fossil Mint Sandstone Cobbles",
  "stone": "Sandstone",
  "blurb": "Pale green-beige stone with natural fossil-like markings.",
  "desc": "Fossil Mint sandstone is a pale green-beige stone with natural fossil-like markings. Cobbles give a traditional, textured surface for driveways, edging and decorative borders. Supplied loose or mesh-backed.",
  "finishes": [
   "Natural split",
   "Sawn"
  ],
  "sizes": "100 x 100, 100 x 200, 200 x 200 mm",
  "thickness": "40 - 60 mm",
  "colours": [
   "Mint",
   "Beige",
   "Green"
  ],
  "uses": [
   "Driveways",
   "Borders",
   "Water channels",
   "Edging"
  ]
 },
 {
  "slug": "kadappa-black-limestone-cobbles",
  "cat": "cobbles",
  "name": "Kadappa Black Limestone Cobbles",
  "stone": "Limestone",
  "blurb": "Dense, deep black limestone with a refined finish.",
  "desc": "Kadappa Black limestone is a dense, deep black stone with a refined finish. Cobbles give a traditional, textured surface for driveways, edging and decorative borders. Supplied loose or mesh-backed.",
  "finishes": [
   "Natural split",
   "Sawn"
  ],
  "sizes": "100 x 100, 100 x 200, 200 x 200 mm",
  "thickness": "40 - 60 mm",
  "colours": [
   "Black",
   "Charcoal"
  ],
  "uses": [
   "Driveways",
   "Borders",
   "Water channels",
   "Edging"
  ]
 },
 {
  "slug": "tandur-yellow-limestone-cobbles",
  "cat": "cobbles",
  "name": "Tandur Yellow Limestone Cobbles",
  "stone": "Limestone",
  "blurb": "Bright, even yellow limestone with a smooth fine texture.",
  "desc": "Tandur Yellow limestone is a bright, even yellow stone with a smooth, fine texture. Cobbles give a traditional, textured surface for driveways, edging and decorative borders. Supplied loose or mesh-backed.",
  "finishes": [
   "Natural split",
   "Sawn"
  ],
  "sizes": "100 x 100, 100 x 200, 200 x 200 mm",
  "thickness": "40 - 60 mm",
  "colours": [
   "Yellow",
   "Cream",
   "Gold"
  ],
  "uses": [
   "Driveways",
   "Borders",
   "Water channels",
   "Edging"
  ]
 },
 {
  "slug": "tandur-grey-limestone-cobbles",
  "cat": "cobbles",
  "name": "Tandur Grey Limestone Cobbles",
  "stone": "Limestone",
  "blurb": "Cool blue-grey limestone with a clean, uniform look.",
  "desc": "Tandur Grey limestone is a cool blue-grey stone with a clean, uniform look. Cobbles give a traditional, textured surface for driveways, edging and decorative borders. Supplied loose or mesh-backed.",
  "finishes": [
   "Natural split",
   "Sawn"
  ],
  "sizes": "100 x 100, 100 x 200, 200 x 200 mm",
  "thickness": "40 - 60 mm",
  "colours": [
   "Blue grey",
   "Grey",
   "Charcoal"
  ],
  "uses": [
   "Driveways",
   "Borders",
   "Water channels",
   "Edging"
  ]
 },
 {
  "slug": "tumbled-cobbles",
  "cat": "tumbled-cobbles",
  "name": "Tumbled Cobbles",
  "stone": "Sandstone / Limestone",
  "blurb": "Softened, rounded setts with an aged look.",
  "desc": "Tumbled cobbles have rounded edges and a weathered surface, giving driveways and borders an instantly aged character.",
  "finishes": [
   "Tumbled"
  ],
  "sizes": "100 x 100, 100 x 200, 200 x 200 mm",
  "thickness": "40 - 60 mm",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Driveways",
   "Borders",
   "Courtyards",
   "Edging"
  ]
 },
 {
  "slug": "sahara-sandstone-steppers",
  "cat": "steppers",
  "name": "Sahara Sandstone Steppers",
  "stone": "Sandstone",
  "blurb": "Warm golden sandstone that brightens outdoor spaces.",
  "desc": "Sahara sandstone is warm and golden, with sandy tones that brighten outdoor spaces. Steppers are individual stones set into lawns, gravel or planting beds to make a route. Available round, square or rectangular.",
  "finishes": [
   "Natural",
   "Honed",
   "Sawn"
  ],
  "sizes": "Round 300, 400, 500 mm; square 400 x 400 mm",
  "thickness": "30 - 50 mm",
  "colours": [
   "Gold",
   "Beige",
   "Brown"
  ],
  "uses": [
   "Lawns",
   "Gravel gardens",
   "Planting beds"
  ]
 },
 {
  "slug": "kadappa-black-limestone-steppers",
  "cat": "steppers",
  "name": "Kadappa Black Limestone Steppers",
  "stone": "Limestone",
  "blurb": "Dense, deep black limestone with a refined finish.",
  "desc": "Kadappa Black limestone is a dense, deep black stone with a refined finish. Steppers are individual stones set into lawns, gravel or planting beds to make a route. Available round, square or rectangular.",
  "finishes": [
   "Natural",
   "Honed",
   "Sawn"
  ],
  "sizes": "Round 300, 400, 500 mm; square 400 x 400 mm",
  "thickness": "30 - 50 mm",
  "colours": [
   "Black",
   "Charcoal"
  ],
  "uses": [
   "Lawns",
   "Gravel gardens",
   "Planting beds"
  ]
 },
 {
  "slug": "bullnosed-copings",
  "cat": "bullnosed-copings",
  "name": "Bullnosed Copings",
  "stone": "Sandstone / Limestone",
  "blurb": "Rounded-edge copings for pool edges, steps and walls.",
  "desc": "Bullnosed Copings have a rounded front edge that is comfortable underfoot and sheds water well. A common choice for pool edges, steps and wall tops.",
  "finishes": [
   "Honed",
   "Sawn",
   "Brushed"
  ],
  "sizes": "600 x 300, 600 x 400, 900 x 300 mm and custom",
  "thickness": "30 - 50 mm",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Pool edges",
   "Steps",
   "Terrace edges",
   "Walls"
  ]
 },
 {
  "slug": "wall-copings",
  "cat": "wall-copings",
  "name": "Wall Copings",
  "stone": "Sandstone / Limestone",
  "blurb": "Weathered caps to protect the top of a wall.",
  "desc": "Wall Copings cap the top of garden and boundary walls, keeping water out of the masonry. Available flat, single-weathered or double-weathered.",
  "finishes": [
   "Sawn",
   "Chamfered",
   "Weathered"
  ],
  "sizes": "Widths 150 - 450 mm, lengths up to 1000 mm",
  "thickness": "40 - 75 mm",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Boundary walls",
   "Garden walls",
   "Piers"
  ]
 },
 {
  "slug": "walling-stone",
  "cat": "walling-stone",
  "name": "Walling Stone",
  "stone": "Sandstone / Limestone",
  "blurb": "Rough-dressed building stone for walls and retaining work.",
  "desc": "Walling Stone is quarried and dressed into building blocks for boundary walls, retaining walls and facades, in random lengths and set heights.",
  "finishes": [
   "Rock face",
   "Pitched",
   "Sawn bed"
  ],
  "sizes": "Heights 65, 100, 140, 215 mm; random lengths",
  "thickness": "100 - 150 mm",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Boundary walls",
   "Retaining walls",
   "Facades",
   "Landscaping"
  ]
 },
 {
  "slug": "cnc-products",
  "cat": "cnc-products",
  "name": "CNC Products",
  "stone": "Sandstone / Limestone",
  "blurb": "Carved jaalis, medallions, fountains and custom pieces.",
  "desc": "CNC Products are cut on CNC machines: intricate patterns, jaali screens, medallions, planters, name plates and fountains. Send a drawing or reference photo and we will quote and cut a sample.",
  "finishes": [
   "Carved",
   "Honed",
   "Polished"
  ],
  "sizes": "Made to your drawing",
  "thickness": "As required",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Jaali screens",
   "Fountains",
   "Planters",
   "Signage",
   "Decorative panels"
  ]
 },
 {
  "slug": "ledge-panels",
  "cat": "wall-panels",
  "name": "Ledge Panels",
  "stone": "Sandstone",
  "blurb": "Thin stone strips stacked into ready-to-fix panels.",
  "desc": "Ledge panels are thin stone strips bonded into ready-to-fix panels, giving the look of dry-stack walling with simple installation.",
  "finishes": [
   "Split face",
   "Textured"
  ],
  "sizes": "600 x 150 mm, 600 x 200 mm panels",
  "thickness": "10 - 25 mm",
  "colours": [
   "Buff",
   "Rose",
   "Mint",
   "Autumn"
  ],
  "uses": [
   "Feature walls",
   "Fireplaces",
   "Facades",
   "Entrances"
  ]
 },
 {
  "slug": "castle-stone",
  "cat": "wall-panels",
  "name": "Castle Stone",
  "stone": "Sandstone",
  "blurb": "Large rock-faced blocks with a bold, castle-wall look.",
  "desc": "Himalayan sandstone blends soft grey, pink and brown tones with a fine natural grain. Castle stone is made of large, irregular rock-faced blocks that give walls a strong, traditional character.",
  "finishes": [
   "Rock face",
   "Split face"
  ],
  "sizes": "Random lengths, heights 150 - 250 mm",
  "thickness": "30 - 60 mm",
  "colours": [
   "Grey",
   "Pink",
   "Brown"
  ],
  "uses": [
   "Feature walls",
   "Gate piers",
   "Facades",
   "Landscaping"
  ]
 },
 {
  "slug": "field-stone",
  "cat": "wall-panels",
  "name": "Field Stone",
  "stone": "Limestone",
  "blurb": "Rounded, naturally weathered stones for rustic walls.",
  "desc": "Field stone panels use rounded, weathered stones for a rustic, hand-built wall look.",
  "finishes": [
   "Natural",
   "Tumbled"
  ],
  "sizes": "Random sizes, supplied as panels or loose",
  "thickness": "30 - 60 mm",
  "colours": [
   "Grey",
   "Kota green",
   "Silver"
  ],
  "uses": [
   "Feature walls",
   "Garden walls",
   "Fireplaces",
   "Entrances"
  ]
 },
 {
  "slug": "shotblasted-wall-panels",
  "cat": "wall-panels",
  "name": "Shotblasted Wall Panels",
  "stone": "Limestone",
  "blurb": "Even, textured panels with a shotblasted surface.",
  "desc": "Tandur Grey limestone is a cool blue-grey stone with a clean, uniform look. Shotblasted wall panels have a surface treated by shotblasting for an even, textured finish that suits modern facades.",
  "finishes": [
   "Shotblasted"
  ],
  "sizes": "600 x 150, 600 x 200 mm panels",
  "thickness": "10 - 25 mm",
  "colours": [
   "Blue grey",
   "Grey",
   "Charcoal"
  ],
  "uses": [
   "Facades",
   "Feature walls",
   "Entrances",
   "Commercial cladding"
  ]
 },
 {
  "slug": "rockface-wall-panels",
  "cat": "wall-panels",
  "name": "Rockface Wall Panels",
  "stone": "Sandstone",
  "blurb": "Split-face panels with a natural rock texture.",
  "desc": "Sahara sandstone is warm and golden, with sandy tones that brighten outdoor spaces. Rockface wall panels keep the natural split surface of the stone, giving walls depth and texture.",
  "finishes": [
   "Rock face",
   "Split face"
  ],
  "sizes": "600 x 150, 600 x 200 mm panels",
  "thickness": "15 - 30 mm",
  "colours": [
   "Gold",
   "Beige",
   "Brown"
  ],
  "uses": [
   "Feature walls",
   "Facades",
   "Fireplaces",
   "Entrances"
  ]
 },
 {
  "slug": "boulders",
  "cat": "boulders",
  "name": "Boulders",
  "stone": "Sandstone / Limestone",
  "blurb": "Natural boulders for landscaping and garden features.",
  "desc": "Boulders are natural, unshaped stones for landscaping, water features, seating and garden accents. Select your sizes and we will load them.",
  "finishes": [
   "Natural"
  ],
  "sizes": "300 - 1500 mm, by selection",
  "thickness": "Natural",
  "colours": [
   "Buff",
   "Rose",
   "Grey"
  ],
  "uses": [
   "Landscaping",
   "Water features",
   "Garden features",
   "Seating"
  ]
 }
];
