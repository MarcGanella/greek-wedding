# Greek Wedding V2.1 Home visual QA

The visual target is the selected [Until the Sun Sets reference](/home/marcg/.codex/generated_images/01a25193-c80a-7c81-ae15-bcfc16433664/exec-9b336eb7-59d3-4a7f-b845-8e77b9c99708.png), 921 × 1708 pixels. The reference provides a single composition and no CSS viewport or pixel density.

Reviewed the Catalan Home at the top of the page with the menu closed. Headless Chrome rendered the [mobile capture](/tmp/greek-v21-qa/home-390.png) at 390 × 844 CSS pixels (full page 390 × 1138), and the [desktop capture](/tmp/greek-v21-qa/home-1440.png) at 1440 × 900 (full page 1440 × 1711), both at 1×. The [full comparison](/tmp/greek-v21-qa/full.png) and [hero detail](/tmp/greek-v21-qa/hero.png) scale reference and mobile to equal widths while preserving aspect ratios. Desktop is shown separately at a reduced width.

- The first mobile render placed the announcement near Marc’s face (P2). Reduced the image box to 85% of the hero height and feathered the lower edge. The revised hero detail shows both faces above the names, with the date and scroll control on twilight.
- Large Old Standard TT italics, a centred two-line invitation and a narrow ruled directory carry the reference’s hierarchy. Actual mobile copy wraps according to available width. The directory uses at least 48 CSS pixels per link.
- The twilight ground continues through the invitation into the coast. Ivory text and fine gold rules follow the reference. The original sunset has a brighter sky, and the upper navigation has a stronger contrast gradient. The original harbour photo includes the pier and mountain horizon.
- The desktop composition moves the names towards the open water and exposes the existing desktop menu. Mobile retains the menu toggle. Both layouts use the original photographs at their natural proportions.
- Reviewed the [seven-width contact sheet](/tmp/greek-v21-qa/widths.png). Layout checks at 320, 375, 390, 430, 768, 1024 and 1440 CSS pixels passed in Catalan, Spanish and Greek, including header control fit, translated main language, four directory links and document width. Regular and italic font coverage includes all three alphabets and their accented characters.
- Browser checks exercised the invitation scroll and focus, mobile menu open and Escape, four directory routes, two hidden routes via direct navigation, and the home link. No runtime exceptions were recorded. External map destinations and physical iOS/Android devices were outside the browser run.

final result: passed

# Greek Wedding V2.2.2 Program visual QA

The approved Home and Venue establish the visual language for this extension. Program has an independently composed, compact text layout as authorised in the brief. The reference pages contain different information, so this review checks shared design language and navigation rather than identical page geometry.

## Evidence

All captures are in `screenshots/v2.2.2/` relative to the project root.

- Source visual truth is `home-reference-390.png`, `venue-reference-390.png`, `home-reference-1440.png` and `venue-reference-1440.png`.
- Implementation is `program-ca-390.png` and `program-ca-1440.png`, with Spanish and Greek captures named using `es` and `el`.
- Combined comparisons are `visual-comparison-390.png` and `visual-comparison-1440.png`. The mobile comparison uses equal 390 × 844 crops at 1×. The desktop comparison uses equal 1440 × 900 crops, uniformly reduced to 600 × 375 for the comparison sheet.
- Original full-page captures use device scale factor 1. Program screenshots are 390 × 844 and 1440 × 900 pixels. Source pages are longer and are cropped only in the comparison sheets.
- The comparison state is the top of each page in Catalan with navigation closed. Full-size Program screenshots and Greek 768px and menu 375px captures were also opened to inspect typography, wrapping and controls in detail.
- `responsive-ca.png`, `responsive-es.png` and `responsive-el.png` show all seven requested widths. Individual screenshots retain native resolution. `validation.json` records viewport sizes, document widths, visible copy, heading sizes and navigation bounds.

## Findings and design decisions

First comparison passed with no actionable P0/P1/P2 findings. No visual correction cycle was required.

- Typography follows the shared Old Standard TT and the existing Liberation Serif Greek subset through the cinematic font stack. Italic display type echoes Home and Venue. Mobile titles are 44px at 320–430px, body text is at least 18px, and headings and Greek text fit without truncation. Desktop uses a two-column editorial arrangement.
- Spacing uses a single content column on phones and aligned heading/content columns from 768px. A fine gold separator introduces the dress-code section. Content occupies its natural height within the shared minimum viewport background. No additional content sections were introduced.
- Colours reuse twilight #132F39, ivory #FAF0E2 and gold #E5BF86. Calculated solid-colour contrast is 12.47:1 for ivory and 8.12:1 for gold against twilight. The navigation uses the existing masthead gradient and focus treatment.
- Program uses typography without photographic assets. Home and Venue before/after screenshots are pixel-identical at 390px and 1440px.
- Visible copy uses the existing title, subtitle, dress-code paragraph and provisional message in all three languages. The confirmation message now sits with the page heading. All six schedule entries, the false feature flag and timeline JSX match the original source exactly. Schedule and dress-code translations are preserved. Future timeline styling uses gold times and simple row rules.

## Behaviour and checks

- Chrome with its sandbox enabled tested 320, 375, 390, 430, 768, 1024 and 1440 CSS pixels in Catalan, Spanish and Greek. Mobile viewport height was 844px and tablet/desktop height was 900px.
- All 21 combinations passed document-width and header-control bounds assertions. The timeline was absent from the rendered document in every combination.
- Pointer clicks opened mobile menus in all languages and Escape closed them. The 320px Program menu uses the same icon-only treatment as Venue, retaining the translated accessible label.
- At 390px and 1440px, clicks through the Home directory and upper navigation opened Program at scrollY 0. Header links returned Home at 0. Travel-to-Program navigation also reached 0. Measurements followed route rendering.
- Home invitation scrolling and all three Travel section jumps retained their focus and scroll behaviour. Runtime exception collection was empty.
- `npm run build`, `npm run lint` and `git diff --check` passed.
- Remaining limits are physical-device and Safari/Firefox testing. The hidden timeline was verified in source and styled for future use, but was intentionally not enabled in the application.

final result: passed

# V2.2.3 Travel review

The visual references and implementation captures are in `screenshots/v2.2.3/`. The comparison uses the approved Home, Venue and Program identity, with the original Travel page as the content baseline. The mobile source and result use a 390 × 844 CSS viewport at 1×. Desktop uses 1440 × 900 at 1×. Full-page capture heights vary with content. `before-after.png` places equivalent top-of-page crops together, with Program alongside for visual reference. `responsive.png` shows the full default Catalan page at all seven widths. Individual captures retain native resolution.

The twilight surface, ivory serif type, gold accents and italic heading follow the approved pages. Program and Travel share the masthead alignment. A single stack at narrow widths becomes a map beside a ruled list at desktop width. The narrow Greek controls wrap within the page. The selected route has an underline, and its lines, transport icons and legend update together. The original map shape and point coordinates are preserved. In the focused guide capture, the ivory reading surface clearly separates the steps and the original ticket-window photograph retains its sign and surroundings.

The three summaries each expose the itinerary, transport, reason to choose it, and estimates with the instructions closed. Regional-bus changes, car hire conditions and conditional island connections open in place. The photo guide opens independently. Comparing whitespace-delimited visible main text before and after, Catalan fell from 902 to 187 words, Spanish from 903 to 186 and Greek from 853 to 177. Counts include numbers, labels and standalone symbols. At 390px, the Catalan default page fell from 8,881 to 2,052 CSS pixels tall.

QA covered Catalan, Spanish and Greek at 320, 375, 390, 430, 768, 1024 and 1440px. The stored per-language captures cover all 21 states. Mobile and desktop browser tests exercised Home directory and Navbar entry, Header return, map selection, the three instruction disclosures, and opening and closing the guide. Destination scroll position measured 0px after rendering. Keyboard activation with Space passed. All ten images decoded, with alt text, in an eleven-step guide. The same five external destinations are present before and after. The external checker could not open Rentalcars. Browser runtime exception checks, build and lint passed.

The photo detail is in `guide-expanded-mobile.png`; the full expanded page is in `guide-expanded-full.png`. Mobile testing used Chrome viewport emulation. Guest comprehension in 30 seconds requires a timed guest test. Future fares, ferry schedules and vehicle availability remain estimates. The first combined visual comparison yielded no blocking design findings.

final result: passed
