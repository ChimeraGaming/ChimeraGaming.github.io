# ChimeraGaming Website v1.0

Source for https://chimeragaming.github.io/.

## Local preview

```sh
python -m pip install -r requirements.txt
mkdocs serve
```

## Deployment

Use GitHub Actions as the Pages source in Settings > Pages. Push to main to run the build and deploy workflow. Each workflow attempt uses a distinct Pages artifact name to prevent duplicate-artifact conflicts on reruns.

The build refreshes public GitHub data every six hours. An optional METRICS_TOKEN repository secret enables contribution-calendar access. Without it, contribution data may be unavailable; the rest of the website still works.

The home mascot is a transparent PNG at docs/assets/images/chimera.png.
