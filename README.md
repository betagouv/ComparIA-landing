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
of the Amphitheatre platform (`/fr`, `/dk`, ...). The old `/fr/...`, `/en/...`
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

## Deploying

A push to the `prod` branch builds the image and the Helm chart and pushes both
to the registry of the Amphitheatre platform (`.github/workflows/amphi-deploy.yml`).
The chart is versioned `0.1.<run>-prod` and the image is tagged with the app
version of that chart. The platform follows the newest chart of the `prod`
channel, so a push is a deployment. Promote by merging `main` into `prod`.

The workflow needs two repository secrets, the registry endpoint and its push
key, both outputs of the base Terraform root of the platform repository:

```sh
gh secret set SCW_REGISTRY_ENDPOINT -R betagouv/ComparIA-landing \
  --body "$(terraform -chdir=terraform/base output -raw registry_endpoint)"
gh secret set SCW_REGISTRY_SECRET_KEY -R betagouv/ComparIA-landing \
  --body "$(terraform -chdir=terraform/base output -raw registry_push_secret_key)"
```

## Utilities

```sh
# Run locales files cleaning/ordering.
python -m scripts.i18n
```
