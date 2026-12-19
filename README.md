# ChimeraGaming v2.0

This is the source for https://chimeragaming.github.io/. Keep the repository’s .git directory. Extract the contents here, replacing existing files, including .github/workflows/deploy.yml. Remove any other old Pages workflows only after checking what they do. Verify the Changes tab includes mkdocs.yml, catalog.py, projects.json, overrides, docs and .github. You control commits and pushes.

## Preview

From the root with Python 3.12, run:

    python -m pip install -r requirements.txt
    python -m mkdocs serve

The supplied snapshot uses GitHub profile totals, rounded language percentages and the available star counts. The sixth featured slot is provisional until sync. Calendar fallback is the saved profile graphic. Run python .github/scripts/sync.py for refreshed public data. This rewrites snapshot.json locally. No token belongs in the repository.

## Publishing

Keep Pages set to GitHub Actions. Push to main, start the workflow manually, or wait for its six-hour schedule. The workflow builds and deploys an artifact, never commits. It uses the Actions token by default. If the calendar needs additional access, set METRICS_TOKEN in repository Actions secrets. The public inventory is required for deployment. Missing optional calendar data falls back to the profile snapshot. Latest Updates combines public releases and push dates. Images on project pages link to GitHub README attachments.

## Editing

Edit projects.json to configure the exclusion list, titles, descriptions, Material icon names, paths, screenshot IDs and Markdown content. Use apps/, extensions/ or guides/ as path prefixes. Public, non-fork projects without overrides appear in Projects under Other. Hidden and archived projects are omitted from listings, detail pages, search and updates. Profile totals cover the full public account. The contribution calendar represents account activity. About and guide Markdown live under docs. Local guide notes remain in progress. Keep backups of your saves and verify instructions against the exact cartridge model before changing firmware or formatting storage.

Run python -m mkdocs build --strict to validate changes. Never upload the generated site directory as source.

## v2.0 language and logo update

Home and About share the same language breakdown from the scheduled sync. Smali starts hidden on each page. The header fits the original transparent chimera.png into the existing space. The previous head.svg is unused and may be removed.
