# Spanish Fork Connect: Design Notes

## Wireframes

```
DESKTOP                                         MOBILE
+-----------------------------------------+     +-------------------+
| [SF] Spanish Fork Connect  Events  Proc |     | [SF] SF Connect   |
|              English Español [⚙ A11y]   |     | Events  Process   |
+-----------------------------------------+     | Eng Esp [⚙ A11y]  |
| HERO: H1 headline                       |     +-------------------+
| subline                [Browse events]  |     | H1 headline       |
+-----------------------------------------+     | [Browse events]   |
| Events                                  |     +-------------------+
| [ Search............... ]               |     | [ Search....... ] |
| (All)(Festivals)(Library)(Family)(Hol.) |     | (All)(Fest)(Lib)  |
| 6 events found                          |     | 6 events found    |
| +---------+ +---------+ +---------+     |     | +---------------+ |
| | tags    | | tags    | | tags    |     |     | | card          | |
| | Title   | | Title   | | Title   |     |     | +---------------+ |
| | desc    | | desc    | | desc    |     |     | +---------------+ |
| | When/Wh | | When/Wh | | When/Wh |     |     | | card          | |
| | Info →  | | Info →  | | Info →  |     |     | +---------------+ |
| +---------+ +---------+ +---------+     |     +-------------------+
+-----------------------------------------+
| Footer: source note                     |
+-----------------------------------------+
```

Screenshots of the built site are in [`mockups/`](./mockups): desktop, mobile, Spanish, high contrast, dyslexia with large text, and the process page.

## Rationale (one line each)

| Decision                                                  | Why                                                                                                                                                                       |
| --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| One primary blue (#0b4f8a) on white, warm gold accent     | A minimal palette keeps attention on the content. Blue on white is about 8.6:1, which passes WCAG 2.2 AA and AAA.                                                         |
| Poppins for headings, Inter for body text                 | Both are common, highly legible sans-serifs. Poppins sets the visual tone, and Inter is built for reading on screens.                                                     |
| OpenDyslexic option                                       | Lets dyslexic readers pick the font they prefer. It also adds letter and word spacing (British Dyslexia Association style guide).                                         |
| Event cards                                               | Each card groups what, when and where, so people can scan the list quickly. On hover the card lifts, which shows it is interactive.                                       |
| Search with live results and category chips               | Covers the main thing people come to do in one place. Search ignores accents, so "ninos" also finds "niños".                                                              |
| Accessibility settings dialog                             | Uses the native `<dialog>` element, which traps focus and closes with Esc. Settings are saved on the device and applied before the page draws, so the page doesn't flash. |
| High-contrast theme (yellow/black)                        | A familiar low-vision scheme with contrast well above 7:1.                                                                                                                |
| Spanish via URL (`/es`)                                   | Each language has its own shareable URL that search engines can index. `lang` is set on `<html>` for screen readers.                                                      |
| 44px minimum touch targets, skip link, visible focus ring | Follows WCAG 2.2 Target Size (2.5.8), Bypass Blocks (2.4.1) and Focus Visible (2.4.7).                                                                                    |
| Process wheel page                                        | Shows the loop of research, ideation, testing and iteration that judges look for.                                                                                         |
| Event names left in English in the Spanish version        | They are proper nouns, and the brief says to keep data verbatim.                                                                                                          |

## Sources

- Event info: [Fiesta Days](https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/fiesta-days/), [Grand Parade](https://spanishfork.gov/events/fiestadays/grand_parade.php), [Events & Festivals](https://www.spanishfork.gov/recreation-parks-and-culture/events-and-festivals/), [Children's Library](https://www.spanishfork.org/departments/library/children_s_library.php)
- [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [British Dyslexia Association Style Guide](https://www.bdadyslexia.org.uk/advice/employers/creating-a-dyslexia-friendly-workplace/dyslexia-friendly-style-guide)
