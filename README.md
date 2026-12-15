# Open Source LLM Arena landing page

<p align="center">
  <a href="https://comparia.beta.gouv.fr/">🇫🇷 French platform</a>
</p>

<p align="center">
  <img src="https://github.com/simonaszilinskas/fourre-tout/blob/main/Frame%2014254.png?raw=true" alt="Supported by DINUM, Ministry of Culture, ALT-EDIC, Denmark, and recognised as a Digital Public Good" />
</p>

## Routing

The landing answers the bare domain: `/` sends the visitor to the page of their
language (`/lang/fr/`, `/lang/en/`, `/lang/da/`), chosen by the language cookie,
then the browser language, then French. Every language lives under the reserved
`/lang/<locale>/` prefix, so no landing address collides with the Instance paths
of the Amphitheatre platform (`/fr`, `/da`, ...). The old `/fr/...`, `/en/...`
and `/da/...` addresses redirect to the prefix.

With the `NOINDEX` setting, meant for the time before the launch, every page
answers `X-Robots-Tag: noindex` and `/robots.txt` disallows everything. Without
it, `/robots.txt` allows indexing.

## Developing

```sh
cd app
cp .env.example .env
yarn
yarn dev
```

`PUBLIC_ARENA_URL` points at the arena app, `MATOMO_URL` and `MATOMO_ID` turn on analytics.
Leave the Matomo pair empty and the tracker is left out of the page.

```sh
yarn lint
yarn run check   # `yarn check` runs yarn's own command, not this script
yarn build
```

## Utilities

```sh
# Run locales files cleaning/ordering.
python -m scripts.i18n
```
