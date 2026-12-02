# Spanish Fork Connect: Design Notes

## Wireframes

```
DESKTOP                                            MOBILE
+--------------------------------------------+     +---------------------+
| [logo] Spanish Fork Connect  Events Process|     | [logo] SF Connect   |
|                      [English|Español] [♿] |     |         [EN|ES] [♿] |
+--------------------------------------------+     | Events  Our Process |
| SPANISH FORK, UTAH          +------------+ |     +---------------------+
| Find what's happening in    | ▼▼▼▼▼▼▼▼▼▼ | |     | SPANISH FORK, UTAH  |
| *Spanish Fork*              | BIGGEST... | |     | Find what's         |
| subline                     | Fiesta Days| |     | happening in        |
| [Browse events] [Process]   | July  desc | |     | *Spanish Fork*      |
|                             +------------+ |     | [Browse] [Process]  |
| /\/\  mountain ridges  /\/\/\/\/\/\/\  |     | /\/\/\ ridges /\/\  |
|  +--------------------------------------+  |     |  +---------------+  |
|  | Events                 [6 found]     |  |     |  | Events [6]    |  |
|  | [search........] (All)(Fest)(Lib)... |  |     |  | [search.....] |  |
|  +--------------------------------------+  |     |  | (All)(Fest).. |  |
| +----------+ +----------+ +----------+     |     |  +---------------+  |
| | ✦ TAGS   | | ✦ TAGS   | | ✦ TAGS   |     |     | +-----------------+ |
| | Title    | | Title    | | Title    |     |     | | ticket card     | |
| | desc     | | desc     | | desc     |     |     | |- - - - - - - - -| |
| |- - - - - | |- - - - - | |- - - - - |     |     | | when · where    | |
| | When/Wh  | | When/Wh  | | When/Wh  |     |     | +-----------------+ |
| +----------+ +----------+ +----------+     |     +---------------------+
| /\/\/\ footer ridges, dark pine footer      |
+--------------------------------------------+
```

Screenshots of the built site are in [`mockups/`](./mockups): desktop, mobile, Spanish, high contrast, dyslexia with large text, and the process page.

## Rationale (one line each)

| Decision                                                  | Why                                                                                                                                                                                                                                                       |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Cream, adobe red (#a63a1b), sage, mustard and sky         | Colors taken from Utah red rock, the Wasatch mountains and summer festivals give the site a sense of place. Body text is 15.7:1 and adobe red links are 6.0:1 on cream, both above WCAG 2.2 AA.                                                           |
| Fraunces for headings, Inter for body text                | Fraunces is a warm serif that makes headlines feel like a small-town poster. Inter is built for reading on screens. "Spanish Fork" is set in italic red in the hero.                                                                                      |
| OpenDyslexic option                                       | Lets dyslexic readers pick the font they prefer. It also adds letter and word spacing (British Dyslexia Association style guide).                                                                                                                         |
| Event cards styled as tickets                             | The top of each card holds what the event is, and a perforated "stub" holds when and where, so people can scan the list quickly. A colored icon marks the main category. On hover the card lifts.                                                         |
| Featured "poster" in the hero                             | Highlights Fiesta Days, the biggest event of the year, with festival bunting. It is hidden on phones because the same event is first in the list.                                                                                                         |
| Mountain ridge dividers                                   | Layered ridges separate the hero from the events and the page from the footer, echoing the mountains around Spanish Fork. They are decorative and hidden from screen readers.                                                                             |
| Search panel that overlaps the hero                       | Search, category filters and the result count sit in one card right under the headline, so the main task is visible without scrolling far. An empty search offers a "Show all events" button.                                                             |
| Search with live results and category chips               | Covers the main thing people come to do in one place. Search ignores accents, so "ninos" also finds "niños".                                                                                                                                              |
| Accessibility settings dialog                             | Uses the native `<dialog>` element, which traps focus and closes with Esc or a click outside. Each option is an on/off switch with a one-line description. Settings are saved on the device and applied before the page draws, so the page doesn't flash. |
| High-contrast theme (yellow/black)                        | A familiar low-vision scheme with contrast well above 7:1.                                                                                                                                                                                                |
| Spanish via URL (`/es`)                                   | Each language has its own shareable URL that search engines can index. `lang` is set on `<html>` for screen readers.                                                                                                                                      |
| 44px minimum touch targets, skip link, visible focus ring | Follows WCAG 2.2 Target Size (2.5.8), Bypass Blocks (2.4.1) and Focus Visible (2.4.7).                                                                                                                                                                    |
| Process wheel page                                        | Shows the loop of research, ideation, testing and iteration that judges look for.                                                                                                                                                                         |
| Event names left in English in the Spanish version        | They are proper nouns, and the brief says to keep data verbatim.                                                                                                                                                                                          |

## Sources

- Event info: [Fiesta Days](https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/fiesta-days/), [Grand Parade](https://spanishfork.gov/events/fiestadays/grand_parade.php), [Events & Festivals](https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/), [Children's Library](https://www.spanishfork.org/departments/library/children_s_library.php)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [British Dyslexia Association Style Guide](https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide)
