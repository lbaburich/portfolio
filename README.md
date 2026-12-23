# Portfolio

My personal site. React 19, TypeScript, Vite and Tailwind 4, with no backend.

## Run it

Needs Node 20.19+ or 22.12+.

```
npm install
npm run dev
```

Then open http://localhost:5173. Changes show up as soon as you save.

| Command | What it does |
| --- | --- |
| `npm run dev` | Runs the site locally with live reload |
| `npm run build` | Checks types and builds the site into `dist` |
| `npm run preview` | Serves the built version, to check it before deploying |
| `npm run lint` | Looks for common mistakes |

## How it works

The page is a list of shelves. `src/shelves/config.ts` says which shelves each kind of visitor sees and in what order. `src/shelves/registry.ts` maps each shelf name to a component, and `App.tsx` draws them.

What a visitor picks lives in `src/state` and is mirrored in the URL, so any view can be linked:

| Link | Opens |
| --- | --- |
| `/?for=hiring` or `/?for=engineer` | The page in that order |
| `/?company=multicom` | That company's projects (`mstart`, `multicom` or `tripadvisor`) |
| `/?tech=kubernetes` | The projects that used it |

They can be combined, as in `/?for=hiring&company=multicom`.

## Change things

- **Projects and technologies:** `src/content/experience.ts`. A skill in `skills.ts` becomes clickable when a project lists the same name.
- **Text:** everything else in `src/content`.
- **Photo:** put a square picture in `public`, for example `public/luka.jpg`, and set `photo: '/luka.jpg'` in `src/content/profile.ts`.
- **Colours and font:** the `@theme` block in `src/index.css`.
- **New shelf:** add its name to `ShelfId` in `config.ts`, write the component, then add it to the registry. TypeScript points out anything you missed.
- **Search engines:** the `noindex` line in `index.html` keeps the site out of search results. Delete it to be listed.
