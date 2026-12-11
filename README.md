# PromptBooster

Asks the author clarifying questions about a rough prompt (what, why, purpose, outcome, goal, context, constraints, audience), turns the prompt plus answers into a better one, optionally blends rewrites from several models, then answers it with several models and blends the answers. One static HTML file (`app.html`), run from an [itty.bitty](https://itty.bitty.site) link. Calls go to OpenRouter.

The OpenRouter key is AES-GCM encrypted into the page; the password decrypts it in the browser (PBKDF2, 300k iterations). Use a strong password and set a credit limit on the key.

Models: edit `W` (writer/blender) and `M` (fan-out list) at the top of the script in `app.html`.

Deploy: every push to `main` builds the page and publishes it to GitHub Pages (`.github/workflows/pages.yml`), at https://mitchwyle.github.io/mp/. The key and password come from repo secrets:

    gh secret set OPENROUTER_API_KEY
    gh secret set MP_PASSWORD

Local build:

    read -rs OPENROUTER_API_KEY; read -rs MP_PASSWORD; export OPENROUTER_API_KEY MP_PASSWORD
    node build.mjs     # writes dist/index.html and dist/link.txt
