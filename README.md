<p align="left"><img src="assets/linkrunway.svg" width="64" height="64" alt="LinkRunway logo" /></p>

# LinkRunway developer documentation

Public integration guides for LinkRunway's REST API, MCP server, and six SDKs. Read them on [linkrunway.com/docs](https://linkrunway.com/docs) or browse the Markdown below.

## Start here

1. [Quickstart](docs/quickstart.md): connect a client and a trusted backend event.
2. [Keys and consent](docs/authentication.md): choose the correct trust boundary.
3. [Test your integration](docs/testing.md): verify actual application behavior.

## Guides

### Start here

- [Workspace console](docs/workspace.md) — Find the controls and source records for each workspace screen.
- [Quickstart](docs/quickstart.md) — Connect a client, send a trusted event, and verify the result.
- [Keys and consent](docs/authentication.md) — Choose the correct credential and protect customer identity.

### API

- [Analytics API](docs/analytics.md) — Query clicks, leads and sales by place, device and source, and report your own redirects.
- [REST API overview](docs/api.md) — Base URL, authentication, endpoint directory, and response conventions.
- [Server links](docs/links.md) — Create, list, read, and update links with stable keys.
- [Events and revenue](docs/events.md) — Event fields, attribution, idempotency, purchases, and refunds.
- [Client API](docs/client-api.md) — Resolve links, share, match installs, and claim referral codes.
- [Event webhooks](docs/webhooks.md) — Verify signatures, deduplicate deliveries, and handle retries.
- [Errors and retries](docs/errors.md) — Recover safely from invalid requests, limits, and transient failures.

### MCP

- [Set up AI clients](docs/mcp-clients.md) — Claude, ChatGPT, Perplexity, Grok, Gemini, Cursor, VS Code, Codex, and more.
- [Connect with MCP](docs/mcp.md) — Connect an assistant using a scoped, expiring workspace token.
- [MCP tool reference](docs/mcp-tools.md) — Tool inputs, permissions, prompts, resources, and error handling.
- [Migrate links](docs/migration.md) — Preview Branch exports, review unsupported controls, and migrate safely.

### SDKs

- [Choose an SDK](docs/sdks.md) — Release-pinned installation for JavaScript, mobile, and Flutter.
- [JavaScript](docs/sdk-javascript.md) — Browser and server setup, consent, events, queues, and API methods.
- [React Native](docs/sdk-react-native.md) — Native link listeners, storage, install matching, and lifecycle.
- [Expo](docs/sdk-expo.md) — Config plugin, native builds, associations, and runtime integration.
- [iOS](docs/sdk-ios.md) — Swift Package Manager, Universal Links, and native attribution.
- [Android](docs/sdk-android.md) — Kotlin setup, App Links, Play referrers, and event delivery.
- [Flutter](docs/sdk-flutter.md) — Dart integration, platform channels, routing, and consent.

### Guides

- [Domains and mobile links](docs/domains.md) — DNS, verified domains, Universal Links, and Android App Links.
- [Test your integration](docs/testing.md) — Verify real app events, retries, consent, and revenue boundaries.
- [Security and privacy](docs/security.md) — Secret storage, consent withdrawal, data minimization, and reporting.
- [Releases and support](docs/releases.md) — Versioning, upgrade checks, contribution paths, and support.

### Plans and features

- [Pro plan](docs/plan-pro.md) — Run one workspace with up to 2,500 recorded views per month.
- [Business plan](docs/plan-business.md) — Share 25,000 monthly views across up to 50 workspaces.
- [Enterprise plan](docs/plan-enterprise.md) — Plan for higher traffic, more workspaces, or enterprise sign-in.
- [Monthly views and allowances](docs/monthly-views.md) — Check what counts as a view and when a monthly allowance resets.
- [Workspace coverage](docs/workspace-coverage.md) — Find the paying workspace and check which workspaces share its allowance.
- [Trials and billing](docs/subscription-trials.md) — Start a trial, check the first charge date and manage a failed payment.
- [First- and last-touch attribution](docs/touch-attribution.md) — Understand which eligible link visit gets credit for a conversion.
- [Partner commissions and payouts](docs/partner-commissions.md) — Follow a referral from verified revenue to a reviewed commission and payout.
- [Webhooks, postbacks and exports](docs/event-delivery.md) — Choose a delivery method for your backend, ad network or reporting team.
- [Campaign cost and ROAS](docs/campaign-return.md) — Compare reported campaign spend with attributed revenue in the same currency.
- [Cohorts and lifetime value](docs/customer-cohorts.md) — Compare retention and customer value for groups acquired over the same period.
- [Fraud rules and Apple attribution](docs/fraud-and-apple-attribution.md) — Inspect fraud decisions and interpret Apple attribution reports.
- [Audiences and retention controls](docs/audiences-and-retention.md) — Review segment membership, consent and workspace data retention.
- [Enterprise single sign-on](docs/enterprise-sso.md) — Connect a verified work domain to an OpenID Connect identity provider.
- [Enterprise deployment planning](docs/deployment-planning.md) — Scope the workspaces, domains, integrations and checks for a rollout.

## Use this repository

Clone this repository independently of the SDK repositories:

```sh
git clone https://github.com/LinkRunway/linkrunway-docs.git
cd linkrunway-docs
node scripts/check.mjs
```

The checker requires Node.js 22 or newer and no installed dependencies. It validates the catalog, Markdown files, relative file links, and absence of private source paths. View Markdown directly on GitHub or in your editor. This repository contains documentation; it is not the application server or an SDK package.

The same content is published on the website from a maintained canonical source. SDK chapters are generated from the SDK guides and version catalog. Maintainers reconcile accepted public contributions before exporting again, so changes are not lost on the next publication.

## Contribute and get help

Read [CONTRIBUTING](CONTRIBUTING.md), [SUPPORT](SUPPORT.md), [SECURITY](SECURITY.md), and the [code of conduct](CODE_OF_CONDUCT.md). Report documentation issues with a page URL and sanitized reproduction. For integration or account help, email [support@linkrunway.com](mailto:support@linkrunway.com). Never post credentials or customer data.

Documentation and examples are under the [MIT license](LICENSE). LinkRunway names and marks identify the project; this license does not grant trademark rights. SDK versions and distribution methods are listed in the [SDK directory](docs/sdks.md). Examples use placeholders and do not imply a payment or deployment was verified.
