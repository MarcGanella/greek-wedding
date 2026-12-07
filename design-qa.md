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
