# Root Law Archives

Dark-fantasy manga / light-novel platform where the interface is the cursed system. The
site delivers Berserk-level intensity without explicit gore by leaning on cosmic dread,
fate pressure, and ritual cost.

## World Layers (Routes)

- `/brand` - main story chapters (cursed path)
- `/abyss` - sealed lore, apostles, forbidden contracts, fate records
- `/causality` - timeline, prophecy engine, destiny chains
- `/root` - God-hand level control panel (author only)

## Lore System Files

- `data/branded.json` - characters, trauma, contracts, willpower, corruption
- `data/entities.json` - apostles, watchers, void beings
- `data/causality.yaml` - prophecy chains, unavoidable events
- `data/laws_of_sacrifice.md` - power cost rules
- `data/symbols.md` - meaning of every mark, seal, and sigil

## Running Locally

```bash
npm install
npm run dev
```

Set a production root token:

```bash
ROOT_TOKEN="your-secret" npm start
```

The Root Panel uses `ROOT_TOKEN` to authorize all mutations.

## Production Notes

- The Root Panel writes to `data/overrides.json` for fate edits and locks.
- All routes render server-side with EJS templates.
- UI effects are implemented in `public/css/style.css` and `public/js`.
