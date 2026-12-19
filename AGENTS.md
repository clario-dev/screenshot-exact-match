<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

- Catalog content and business contact details live in `src/data/catalog.ts`; WhatsApp message builders live in `src/lib/whatsapp.ts` so every order uses the same destination and format.
- Serve all static media from local `public/images`, `public/videos`, and `public/fonts`, preserving original bytes; register files and SHA-256 checksums in `public/static-resources.json` and media paths in `src/data/static-assets.ts`. Do not import CDN pointers into runtime code or duplicate images in docs: local resources support independent hosting. Run `bun run check:assets` after adding or changing resources; production builds run this check.
- Reuse the shoe showcase in the homepage and men's shoe collection, deriving models from the catalog and asking WhatsApp to confirm price, size and availability rather than inventing stock.
