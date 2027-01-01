# Images needed

Every placeholder image in the site. Replace each file in `public/images/` with a
real photo **using the same filename**, so no code changes are needed. Export as
WebP (quality 75–80); AVIF variants can be added in Phase 4.

| File | Where it's used | What it should show | Ideal size |
| --- | --- | --- | --- |

### Return Gifts page (Phase 2)

Product photos (`-400` small variant beside each 800 × 800 px file). Rows marked
**Own photo** are Laughing Earth's own pictures (from `Sample Images` in the v3 folder),
cropped square and lightly enhanced. The rest are **stand-ins from Wikimedia Commons**,
credited in the Return Gifts footer (`data/gifts-credits.json`); replace each with a
photo of the real gift, 800 × 800 px square, under 90 KB, same file name.

| File | Product | Real photo needed |
| --- | --- | --- |
| `product-little-smiles.webp` | Little Smiles | **Own photo**: Little Smiles.jpeg |
| `product-elite-packing.webp` | Elite Packing | Flowering sapling in the elite gift packaging |
| `product-green-hug.webp` | The Green Hug | Flowering sapling in the recycled-bottle bag |
| `product-bamboo-bliss.webp` | Bamboo Bliss | The gift box: three bamboo shoots, glass container, pebbles, card |
| `product-the-minis.webp` | The Minis | **Own photo**: Minis.jpeg |
| `product-indoor-greenies.webp` | Indoor Greenies (the banner's featured gift only) | **Own photo** (19 Nov 2026): Indoor Greenies/Indoor Greenies 1.jpeg, the aglaonema in the white Laughing Earth planter |
| `product-{snake-plant,aglaonema,pothos,jade,cactus-succulents,syngonium}.webp` | The six Indoor Greenies | **Client photos** (Dec 2026): Eco Favours/Indoor Greenies photos/In the catalogue, cropped square |
| `product-butterfly-box.webp` | Butterfly Box | **Own photo**: Butterfly seed box.jpeg |
| `product-cotton-potli.webp` | Cotton Potli | **Own photo**: Potli Bag.webp (close crop of the coloured potlis) |
| `product-jute-potli.webp` | Jute Potli | **Own photo**: Potli Bag.webp |
| `product-single-seed-ball.webp` | Single Seed Ball Pack | **Own photo** (19 Nov 2026): Seed Balls.jpeg, the thank-you card with seed balls |
| `product-seed-pens-pencils.webp` | Seed Pens & Pencils | The seed pens and pencils |
| `product-diy-grow-kit.webp` | DIY Grow Kit | **Own photo** (19 Nov 2026): DIY Kit.jpeg, the kit laid out by its box |
| `product-thamboolam-bags.webp` | The thamboolam bag (all six sizes) | **Own photo**: Thamboolam Bags.jpeg. One photo for every size; add one per size if you have them |

Single Seed Ball Pack and DIY Grow Kit also have a card of their own below the banner,
after the three kinds of gift: `product-single-seed-ball-wide.webp` and
`product-diy-grow-kit-wide.webp` (16:10, 960 x 600, cut from the same photos).
| `product-aesthetic-seed-paper-wedding-card.webp` | Aesthetic seed-paper wedding card | Still an illustrated placeholder: seed-paper card, seeds visible |

### About page

| File | Where it's used | Source now |
| --- | --- | --- |
| `about-gifts-aglaonema.webp` (+ `-720`) | Banner, gifts half | **Client photo**: Eco Favours/Indoor Greenies photos/In the catalogue/02 Aglaonema.jpg |

The landscaping half and the forest photo reuse `land-studio/svc-hardscape-design-g2` and
`land-studio/svc-miyawaki-butterfly-g1`.

### Videos (Return Gifts page)

These are **stock clips from Mixkit** (free licence, commercial website use allowed), standing in
until Laughing Earth's own footage arrives. Each video has a `-720.mp4` (tablet/desktop) and
`-360.mp4` (phone) file in `public/videos/`, plus a poster frame `poster-<name>.webp` in
`public/images/` that shows while loading and for visitors who prefer reduced motion.
Replace with the client's footage using the same names: 8–12 s seamless loops, no audio,
1280×720 H.264 under 3 MB, plus a 640×360 version under 800 KB.

| Name | Where it's used | Stock clip now (Mixkit #) | Ideal replacement |
| --- | --- | --- | --- |
| `gifts-hero-watering-plant` | Return Gifts hero background | Hand watering a small plant (#33422) | Hands arranging Laughing Earth return gifts, or watering saplings at the nursery |
| `gifts-band-planting-seedling` | "From a seed to a smile" band | Planting a seedling (#46092) | A guest planting a Laughing Earth sapling / seed-paper card |
| `gallery-wedding-table` | Event gallery: Weddings | Decorated wedding table (#5224) | Thamboolam bags at a real wedding |
| `gallery-gifts-at-the-door` | Event gallery: Housewarmings | Neighbours arriving with gifts (#4725) | Saplings handed out at a housewarming |
| `gallery-giving-a-gift` | Event gallery: Birthdays & thank-yous | Handing over a gift (#14839) | A guest receiving a seeded gift |
| `gallery-succulent-closeup` | Event gallery: Plants that last | Succulent macro (#1892) | Close-up of a jute-wrapped succulent |
| `gallery-planting-seeds` | Event gallery: Seeds that sprout | Planting seeds (#47080) | Seed-paper card being planted |
| `gallery-flower-shop` | Event gallery: Made to order | Flower shop shelves (#4742) | The Laughing Earth workspace / packing gifts |

Before launch, check each stock clip's page on mixkit.co for its current licence terms.

## Logo

Done (Dec 2026): the client's new full logo, `Landscape-studio/Laughing-Earth-logo.png`,
trimmed to `src/assets/brand/logo.webp` and used on every page with the name as live text.
`public/favicon-32.png`, `favicon-48.png` and `apple-touch-icon.png` are its globe and leaves
only, since the lettering is unreadable that small. The previous logo is kept in
`src/assets/brand/` (`logo-original.jpeg`, `logo-mark*`), no longer used.

### Landscaping page (Phase 3, stone and paving restyle)

The page is built around stone paving and stonework. **None of these pictures is
Laughing Earth's own work.** They are openly licensed photographs of paving from
Wikimedia Commons and Openverse, credited in the page footer as their licences
require. CC BY-SA pictures must stay credited, and any edited version must be
shared under the same licence. Each is in `public/images/land/` at 1600 px
(`name.webp`) and 800 px (`name-800.webp`). Credits are generated from
`data/landscaping-credits.json`, so update that file when replacing one.

| File | Where it's used | Source now | Ideal replacement |
| --- | --- | --- | --- |
| `land/patio-steps.webp` (+ `-800`) | Intro, tall photo | Blake Hall Essex south-east face patio 01, Acabashi, CC BY-SA 4.0 ([source](https://commons.wikimedia.org/wiki/File:Blake_Hall_Essex_south-east_face_patio_01.jpg)) | A finished Laughing Earth terrace with steps down to a lawn |
| `land/stonework-chelsea.webp` (+ `-800`) | Intro, small photo (show-garden stonework) | Sanctuary Garden, Bridgerton Garden - Chelsea Flower Show 2024 - DSC02342, Daderot, CC0 ([source](https://commons.wikimedia.org/wiki/File:Sanctuary_Garden,_Bridgerton_Garden_-_Chelsea_Flower_Show_2024_-_DSC02342.jpg)) | Close-up of the finest stonework Laughing Earth has laid: benches, steps or coping |
| `land/patio-barn.webp` (+ `-800`) | "Sandstone patios" row; visit card background | Blake Hall Essex listed barn patio 02, Acabashi, CC BY-SA 4.0 ([source](https://commons.wikimedia.org/wiki/File:Blake_Hall_Essex_listed_barn_patio_02.jpg)) | A wide sandstone patio they laid, with the garden around it |
| `land/brick-herringbone.webp` (+ `-800`) | "Brick paths" row | A close-up view of a paved surface featuring multi-toned bricks (brown, grey, and tan) arranged in a distinct herringbone pattern, creating a textured ground covering. Captured from Portland, Bigul Malayi, CC0 ([source](https://wordpress.org/photos/photo/85468af49c/)) | Their herringbone brick path, close up |
| `land/crazy-paving.webp` (+ `-800`) | "Crazy paving" row; chooser panel (paving-only crop `-panel`) | Bluestone Flagstone - Stone Paver Pathway & Patio Entry - Buechel Stone, Shelterpro, CC BY-SA 4.0 ([source](https://commons.wikimedia.org/wiki/File:Bluestone_Flagstone_-_Stone_Paver_Pathway_%26_Patio_Entry_-_Buechel_Stone.jpg)) | Their crazy paving or stepping stones |
| `land/granite-setts.webp` (+ `-800`) | "Granite drives" row; chooser panel (`-panel` crop) | Granite setts - geograph.org.uk - 4997354, Bill Harrison, CC BY-SA 2.0 ([source](https://commons.wikimedia.org/wiki/File:Granite_setts_-_geograph.org.uk_-_4997354.jpg)) | A granite-sett driveway they laid |
| `land/temple-granite.webp` (+ `-800`) | "Steps, walls and edging" row | "The Stone Construction Method of The Big Temple", Thamizhpparithi Maari, CC BY-SA 3.0 ([source](https://commons.wikimedia.org/wiki/File:%22The_Stone_Construction_Method_of_The_Big_Temple%22.JPG)) | Their stone steps or retaining wall |
| `land/flag-planting.webp` (+ `-800`) | "Lawns and planting" row | Potentilla nana around flagstone patio (19902497671), Patrick Standish from Aurora, Colorado, USA, CC BY 2.0 ([source](https://commons.wikimedia.org/wiki/File:Potentilla_nana_around_flagstone_patio_(19902497671).jpg)) | Planting softening the edge of their paving |
| `land/brick-moss.webp` (+ `-800`) | Chooser panel: Clay brick paviours | "Catskill" Paving Stones, Prospect Park, EPiCphotos (Eileen P. Collins), CC BY-SA 4.0 ([source](https://commons.wikimedia.org/wiki/File:%22Catskill%22_Paving_Stones,_Prospect_Park.jpg)) | Close-up of the clay paviours they stock |
| `land/sandstone-wet.webp` (+ `-800`) | Chooser panel: Indian sandstone (`-panel` crop); Questions, square photo | Wet Paving Stones, Dominic's pics, CC BY 2.0 ([source](https://www.flickr.com/photos/64097751@N00/52618753951)) | The Indian sandstone they stock, wet |
| `land/kota-slabs.webp` (+ `-800`) | Process step 1 ("On the first visit") | Kota stone Rough 9252041982, Naksh stone, CC BY-SA 4.0 ([source](https://commons.wikimedia.org/wiki/File:Kota_stone_Rough_9252041982.jpg)) | Stone samples laid out on a client site |
| `land/pavers-study.webp` (+ `-800`) | Process step 2 ("Then a drawing"), a 1914 drawing by Umberto Boccioni | Study for "The Street Pavers": Man Laying Paving Stones, Umberto Boccioni, CC0 ([source](https://commons.wikimedia.org/wiki/File:Study_for_%22The_Street_Pavers%22-_Man_Laying_Paving_Stones_MET_DP-1569-001.jpg)) | One of their own garden plans |
| `land/setts-laying.webp` (+ `-800`) | Process step 3 ("On site") | Placing the new granite setts - geograph.org.uk - 3506618, John Haynes, CC BY-SA 2.0 ([source](https://commons.wikimedia.org/wiki/File:Placing_the_new_granite_setts_-_geograph.org.uk_-_3506618.jpg)) | Their team laying paving |
| `land/path-hedge.webp` (+ `-800`) | Questions, tall photo | Garden path Harlow Museum & Walled Gardens, Essex 02, Acabashi, CC BY-SA 4.0 ([source](https://commons.wikimedia.org/wiki/File:Garden_path_Harlow_Museum_%26_Walled_Gardens,_Essex_02.jpg)) | A path they laid through a garden |

Videos (H.264, no audio, with a poster `poster-<name>.webp` in `public/images/`).

**The two banner films** (`land-hero-banner`, `land-services-aerial`) are the
client's own HD exports, used at their original resolution as a single file each
(no phone version): 1920×1080 and 2688×1512, 10 s. They were re-laid losslessly
for the web (index first, audio and video interleaved) but not re-encoded, so
they are heavy (16 MB and 22 MB, about 14–19 Mbps). A 1080p re-encode at about
4–5 Mbps would look the same and stream on mobile.

**The six stock clips** (`land-story-gardener-soil`, `land-band-lawn-mowing`,
`land-rain-stones`, `gallery-land-sprinkler-lawn`, `land-stone-water` and
`land-slab-cut`) are served as `<name>-1080.mp4` (1920×1080, screens 768px and
wider) and `<name>-720.mp4` (1280×720, phones), with 1920×1080 posters. They were
**AI-upscaled** (Real-ESRGAN general-x4v3) from the 720p Mixkit downloads. That
makes them clearly sharper, but it is not true 1080p detail. Mixkit also offers
its clips at 1080p: re-encoding those originals under the same names would be
sharper again.

Replace with the client's footage using the same names: 8–12 s seamless loops,
no audio, filmed at 1080p or higher. Supply a 1920×1080 H.264 file (about
5.5 MB for 12 s) and a 1280×720 version (about 2.8 MB), with the `moov` atom at
the front (`-movflags +faststart`) so playback starts quickly.

| Name | Where it's used | Clip now | Ideal replacement |
| --- | --- | --- | --- |
| `land-hero-banner` | Hero background (10 s loop) | The client's banner film: lit stepping stones at dusk, no logo in the picture (client's 1920×1080 `Landscape-studio/Banner-video.mp4`, Dec 2026, re-encoded for the web without sound) | Done |
| `land-services-aerial` | "Our services" background (10 s loop) | The client's aerial garden film, Laughing Earth logo in the corner (client's 2688×1512 export, `Garden video.mp4`) | Done; a lighter 1080p encode would help mobile |
| `land-hero-stone-wall` | Hero background (16 s loop) | Stone retaining wall and steps below a lawn (#15318) | Slow pass along a wall, steps or patio Laughing Earth built |
| `land-rain-stones` | Monsoon curtain, frame 1 | Rain on smooth stones (#21194) | Rain running off one of their patios |
| `land-pebble-path` | Monsoon curtain, frame 2 | Pebbles close up (#20299) | A pebble drainage channel they laid |
| `land-stone-water` | Monsoon curtain, frame 3 | Water over stones (#17943) | A stone-edged pond or water feature they built |
| `land-slab-cut` | Process step 4 | A slab cut on a saw (#46079) | Their team cutting stone on site |
| `land-hero-villa-garden` | Hero background (17 s loop, version 3) | Villa garden with lawn and pool (#47286) | A slow pass over a garden Laughing Earth built |
| `land-story-gardener-soil` | Intro, tall video | Gloved hands planting (#43697) | The team planting on a real site |
| `land-band-lawn-mowing` | "A garden is never finished" band | Trimmer edging a lawn (#47172) | A maintenance visit: mowing, edging, pruning |
| `gallery-land-sprinkler-lawn` | "Lawn setup" row (still) and the "Sun and monsoon" curtain | Lawn sprinkler (#19551) | A finished lawn with its irrigation running |
| `gallery-land-garden-stream` | "Garden design" row (still) | Stone stream with flowers (#18741) | A garden they designed |
| `gallery-land-watering-garden` | "Vertical gardens" row (still) | Watering potted plants (#10479) | A vertical or balcony garden by Laughing Earth |
| `gallery-land-nursery` | "Terrace gardens" row (still) | Hanging baskets in a nursery (#43696) | A terrace garden they planted |
| `gallery-land-garden-sunset` | "Garden maintenance" row (still) | Garden at sunset (#4205) | A well-kept client garden |

The paving drawing in "Choose your paving" is generated in code
(`src/lib/paving-patterns.ts`) and needs no images.

**Our clients logos** (`public/images/clients/*.webp`, trimmed to their
artwork, 160 px tall at most). Fetched from the internet; please confirm each
is the right company and that the client is happy to be listed. Swap in the
client's own logo file where they supply one.

| File | Client | Source |
| --- | --- | --- |
| `switch.webp` | Switch Mobility | Wikimedia Commons, Switch-Mobility-logo-blue.png (CC BY-SA 4.0). Small source, replace with a larger file if possible |
| `pmj.webp` | PMJ Jewels | pmjjewels.com |
| `tvs.webp` | TVS Motor Company | English Wikipedia, TVS_Motor_logo.svg (non-free logo, trademark of TVS Motor Company). Get the client's permission to show it, or a file from TVS |
| `lucas-tvs.webp` | Lucas TVS | lucas-tvs.com |
| `indian-oil.webp` | Indian Oil | Wikimedia Commons (public domain) |
| `hp.webp` | Hindustan Petroleum | Wikimedia Commons (public domain). Confirm this "HP" is HPCL, not Hewlett-Packard |
| `ca.webp` | CA India (ICAI) | Wikimedia Commons (CC0). Confirm which "CA" is meant |
| `zoho.webp` | Zoho | Wikimedia Commons (public domain) |
| `equitas.webp` | Equitas Small Finance Bank | Wikimedia Commons (CC BY-SA 4.0). Small source |
| `hdfc.webp` | HDFC Bank | Wikimedia Commons (public domain) |
| `shriram.webp` | Shriram Group | shriramcapital.com (Shriram Capital, the group holding company) |
| `lt.webp` | L&T | Wikimedia Commons (public domain) |
| `idfc.webp` | IDFC First Bank | Wikimedia Commons (public domain) |
| `parker.webp` | Parker | Wikimedia Commons, Parker Hannifin (public domain) |
| `eone.webp` | Eone Technologies | eonetechnologies.com |

### Landscaping: services ring and studio sections (November 2026 layout)

All service pictures are **supplied by the client**. Originals are kept outside the repo
in `Sample Images/Final Images/` of the old v3 folder (the second batch, 19 Nov 2026,
came as zips, unpacked into folders of the same name). Every picture gets the same
light touch-up with `sharp` (saturation +4%, contrast +4%, unsharp mask after the resize,
gentle on flat areas so JPEG blocks are not sharpened; WebP quality 80).

**Ring card and details picture** (from 19 Nov 2026 one of the second-batch photos;
the first batch, 16 Nov, is in git history). Each is cut into
`public/images/land-studio/<name>-480.webp` (4:5, ring card), `<name>-detail.webp`
(4:5, 800 x 1000, details panel on desktop) and `<name>-720.webp` (4:3, details panel
on phones). To replace one, export the same three sizes under the same names.

| Name | Service | Client file (crop) |
| --- | --- | --- |
| `svc-landscape-design` | Landscape design | Landscape/Landscape 2 (centre) |
| `svc-hardscape-design` | Hardscape design | Hardscape3.jpeg (centre) |
| `svc-landscape-maintenance` | Landscape maintenance | Landscape Maintenance/Landscape Maintenance 2 (left, on the gardener) |
| `svc-gardening-services` | Gardening services | Gardening service.jpeg (top panel, right of its label; enlarged 1.8x for the desktop picture) |
| `svc-miyawaki-butterfly` | Miyawaki & butterfly gardens | Butterfly Garden/Butterfly Garden 1 (centre) |
| `svc-irrigation` | Automated water irrigation | Water Irrigation/Water Irrigation 1 (right, on the controller) |
| `svc-wall-cladding` | Wall cladding – natural stone | Landscape-studio/natural Stones12 (centre) |

**Photos in each service's slider** (the pictures side of the details panel, after the
card's own picture, in story order), resized keeping their own shape to
`<name>-g<n>-1200.webp` and `-720.webp`; the slider crops them to its frame, around the
focal point set as `pos` in `landscaping.astro`. g-numbers follow the source order; the
photo used for the card is left out, so its g-number is skipped.

| Name | Client files (g-number) |
| --- | --- |
| `svc-landscape-design` | Landscape/Landscape 1 (g1), Landscape.jpeg (g3) |
| `svc-hardscape-design` | Hardscape/Hardscape 1–2 (g1–g2), Hardscape1.jpeg (g4), Hardscape2.jpeg (g5) |
| `svc-landscape-maintenance` | Landscape Maintenance/Landscape Maintenance 1 (g1) |
| `svc-gardening-services` | Gardening service.jpeg (g1, the labelled collage, whole) |
| `svc-miyawaki-butterfly` | Miyawaki/Miyawaki 1–3 (g1–g3), Butterfly Garden/Butterfly Garden 2 (g5) |
| `svc-irrigation` | Water Irrigation/Water Irrigation 2 (g2) |
| `svc-wall-cladding` | Landscape-studio/natural Stones 19, 1, 13, 20, 21, 22, 23 (g1–g7) |

**Hand fan behind each ring card** (hover, pointer devices only): `<name>-fan<k>.webp`,
4:5, 360 x 450, WebP quality 74, same touch-up. Loaded only where hover exists.

| Name | fan1, fan2, fan3 |
| --- | --- |
| `svc-landscape-design` | Landscape Design.jpg.jpeg (first batch), Landscape.jpeg, Landscape/Landscape 1 (fan3 is the one that peeks over the top, so it needs foliage, not sky, along its top edge) |
| `svc-hardscape-design` | Hardscape/Hardscape 1, Hardscape1.jpeg, Hardscape2.jpeg |
| `svc-landscape-maintenance` | Landscape Maintenance/Landscape Maintenance 1, Landscape Maintenance.jpg.jpeg (first batch) |
| `svc-gardening-services` | Gardening Services.jpg.jpeg (first batch), the collage's "Potting" and "Soil Preparation" panels (cropped clear of their labels) |
| `svc-miyawaki-butterfly` | Miyawaki/Miyawaki 1–2, Butterfly Garden/Butterfly Garden 2 |
| `svc-irrigation` | Water Irrigation/Water Irrigation 2, Automated Water Irrigation Systems.jpg.jpeg (first batch) |
| `svc-wall-cladding` | Landscape-studio/natural Stones 19, 21, 22 |

`about-aerial-{800,1400}.webp` (3:2, About section) is cut from the client's own aerial
film poster, cropped from the left so the video's watermark is left out.
