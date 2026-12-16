# How the code is organised

| Folder | What goes inside |
|---|---|
| `app` | The screens. Each screen has its own folder. |
| `components` | Pieces used on more than one screen, such as buttons and text fields. |
| `helpers` | Small jobs used on more than one screen, such as checking an email. |
| `hooks` | Small helpers for components, such as the entrance animation and the light or dark colours. |
| `theme` | Colours, fonts and sizes. |
| `data` | Information the screens share, and sample data for the demo. |

## Screens

The folder path is also the screen's address:

| Folder | Address |
|---|---|
| `app/onboarding/welcome` | `/onboarding/welcome` |

To open a screen: `router.push('/onboarding/welcome')`

Each screen folder has one file, `index.tsx`. Every file inside `app` becomes a page, so shared pieces must go in `components`.

The five screens with the bottom tab bar are in `app/(tabs)`. The brackets mean the folder is not part of the address, so `app/(tabs)/home` is `/home`.

Some files in `app` are not screens:

- `_layout.tsx` wraps every screen. The one in `(tabs)` adds the tab bar.
- `index.tsx` chooses the first screen.

## Adding a screen

1. Create a folder in the right group, for example `app/register/phone-number`.
2. Add `index.tsx` inside it.
3. Build the screen, test it on the phone, then update `SCREENS.md`.
