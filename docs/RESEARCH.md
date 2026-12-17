# Research translated into design decisions

| Reference                                  | Observed pattern                                                                     | Nexuel application                                                                   |
| ------------------------------------------ | ------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------ |
| [Obys](https://obys.agency/)               | The project index pairs names with disciplines.                                      | Separate project titles, type and remit before opening a detail page.                |
| [Locomotive](https://locomotive.ca/en)     | Featured projects link directly to detail views alongside a short agency navigation. | Give the whole project card one destination; use a short image transition on hover.  |
| [Clay](https://clay.global/)               | Service explanations accompany examples of the work.                                 | Pair each capability with relevant local imagery and an explanation of business fit. |
| [Linear](https://linear.app/)              | Product storytelling puts interface details beside the workflow they support.        | Use actual dashboard and vehicle entry screens when describing Drivezy.              |
| [Instrument](https://www.instrument.com/)  | Work, services and contact are distinct paths.                                       | Let clients explore examples or enter a brief from any page.                         |
| [BASIC/DEPT](https://www.basicagency.com/) | Work-led agency presentation.                                                        | Allocate visual space to two full project covers instead of a long client list.      |
| [Katharos](https://katharos-reinigung.de/) | The service directory groups cleaning needs by premises and task.                    | Show responsive views alongside the original sector-specific print spreads.          |

Conversion design follows the same order as a real studio conversation. Establish the work, explain where a service fits, then ask for the project brief before contact details. Optional fields are labeled. Submissions have a recoverable error state, with phone and WhatsApp available independently.

Native dialog, keyboard focus, normal links and reduced-motion styling keep the primary journeys accessible. Local WebP images and statically generated routes keep galleries independent of external embeds. The Worker handles only the dynamic form endpoint. Resend accepts a verified sender and supports a separate reply-to; application credentials remain in secret bindings. See DEPLOYMENT.md for implementation sources.
