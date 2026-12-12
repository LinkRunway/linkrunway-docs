# Analytics API

Read your workspace's link analytics from your backend, and report visits to a redirect you run yourself so they appear in the same numbers. Both routes require a server key; publishable keys are refused.

## Ask Analytics in the console

Open **Analytics → Ask Analytics** to ask about clicks, visitors, signups, verified payments, net revenue or top traffic sources for the selected workspace and filters. Each answer links to the live report and a CSV of the rows observed when you asked. Open **History** to revisit it from Ask Analytics or Product guide. Ask again to include new events. On another workspace screen, choose **Product guide → Workspace reports**. Check the displayed workspace and filters before asking. A new thread there starts with the last 30 days of workspace traffic. To see campaign performance, try “Which campaigns drove the most verified payments?” You can rank campaigns, countries, devices, browsers or links by clicks, signups or payment count. Open the live ranking to inspect later changes. Choose **Ask about this chart** on Analytics to ask about the selected clicks, signups or payments chart. **Source periods** shows each time bucket. The percentage compares complete periods with a nonzero starting value. In **Agent Hub → Run history**, owners can choose **Analyze review** to compare two completed runs and open their evidence source. Revisit the original comparison in **Product guide → History** while you have workspace owner and source feature access. In **Product guide → Registered apps**, select a UTC date and up to twenty registered apps. Ask about first installs, attribution, registration evidence, Apple receipts or verified payments. Payment answers show gross, refunded and net amounts by app and original currency. Opening history or loading earlier questions checks your current access to all displayed app reports. **Download app evidence** exports the observation in the answer.

Choose **Product guide → Ad revenue health** to ask which apps have AdMob callback issues. Select up to twenty registered apps and submit your question. Check the live and test receipts, integration status and reported issues for the last seven days. The link under each app opens its current callback records. Reopening the answer shows the original observation while you have access to cost reports.

Ask report questions in English, Spanish or French. For example, try “¿Qué fuentes de tráfico generaron más clics?” or “Combien de paiements vérifiés ?”. A follow-up can change the currency or select the last 7, 30 or 90 days.

For setup help, select **Product guide** in the bottom bar or ask “How do I” in **Ask Analytics**. The answer quotes a published guide section. Select **Guide language** to read Spanish or French setup instructions on any of the 25 documentation topics. Follow its title to read the full instructions. On any workspace page, ask “What is this page for?” to open its instructions. For example, on Apple attribution the guide explains which postback sequences can describe the same install. The Product guide saves your questions and the cited answers in **History**. Search by name, reopen an earlier conversation or choose **Manage conversation** to pin, rename or delete it. Only you can see it in that workspace. After four hours without activity, an open chat starts over. Reopen the previous conversation in History to continue it. An unpinned conversation expires 30 days after its last question.

To propose a routing change, choose **Review a link change** or enter `Change Android destination for <issued URL> to <new URL>`. Editors and owners can preview the web, iOS or Android destination, check the exact address, and submit the request with a reason. A different workspace owner publishes the change in **Links → Destination reviews**. If another person changes the published version first, refresh your preview and check their changes.

## Query analytics

`GET /v1/server/analytics` answers one question at a time: one grouping over a time range in a time zone, narrowed by any filters. The console's Analytics page sends the same query.

```bash
curl --fail-with-body \
  'https://api.linkrunway.com/v1/server/analytics?groupBy=countries&interval=30d&timezone=America/Chicago&device=Mobile' \
  -H "Authorization: Bearer $LINKRUNWAY_SERVER_KEY"
```

| Parameter      | Values                                                                                                                                                                                                                                                                                 |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `groupBy`      | `count` (default), `timeseries`, `continents`, `countries`, `regions`, `cities`, `devices`, `browsers`, `os`, `triggers`, `languages`, `referers`, `referer_urls`, `top_links`, `top_urls`, `top_partners`, `utm_sources`, `utm_mediums`, `utm_campaigns`, `utm_terms`, `utm_contents` |
| `event`        | `composite` (default), `clicks`, `leads` or `sales`: the metric a grouping is ranked by. Every row carries all three                                                                                                                                                                   |
| `interval`     | `24h`, `7d`, `30d` (default), `90d`, `mtd`, `qtd`, `ytd`, `1y` or `all`                                                                                                                                                                                                                |
| `start`, `end` | Instead of an interval: calendar days such as `2026-11-01` (both inclusive) or ISO 8601 timestamps with an offset                                                                                                                                                                      |
| `timezone`     | An IANA time zone, default `UTC`. Day and month boundaries and series labels follow it                                                                                                                                                                                                 |
| `limit`        | Rows for a grouping, 1 to 1,000 (default 100)                                                                                                                                                                                                                                          |
| `format`       | `json` (default) or `csv`                                                                                                                                                                                                                                                              |

`count` returns `totals` with `clicks`, `leads`, `sales`, `saleAmount` and `uniqueVisitors`. `timeseries` returns `series`, one point per hour, day or month (by the length of the range) with every empty bucket included. Every other grouping returns ranked `rows` with a `value` (`null` when unknown) and the same metrics; places also carry `country` and `region`, and `top_links` carries the link's `shortUrl`.

Clicks are human link visits; bots and visits flagged as fraud are excluded. Leads are `SIGNUP` events and sales are verified `PURCHASE` and `SUBSCRIPTION` events credited to those visits. `saleAmount` holds verified sales less refunds in integer minor units, per currency.

## Filters

Every filter narrows the whole answer. `link`, `partner`, `domain`, `tag`, `continent`, `country`, `device`, `browser`, `os`, `trigger` and `language` accept comma-separated values. `region`, `city`, `referer`, `refererUrl`, `url`, `utmSource`, `utmMedium`, `utmCampaign`, `utmTerm` and `utmContent` accept one value per repeated parameter. Prefix a value with `!` to exclude it, and use `(none)` for a missing value: `referer=(none)` is direct traffic and `referer=!(none)` is everything else. Values of one filter are alternatives; separate filters must all match.

Places come from the visitor's address, which is never stored. IP Geolocation by [DB-IP](https://db-ip.com).

## Report visits from your own redirect

When your own server redirects visitors, report each visit with `POST /v1/server/clicks`. It is recorded like a visit to a LinkRunway short link and counts as a view against your plan.

```bash
curl --fail-with-body https://api.linkrunway.com/v1/server/clicks \
  -H "Authorization: Bearer $LINKRUNWAY_SERVER_KEY" \
  -H 'Content-Type: application/json' \
  --data '{"linkId":"LINK_ID","externalId":"visit-789","ip":"203.0.113.7","userAgent":"Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)","referrer":"https://www.example.com/post","url":"https://go.example.com/spring?utm_source=newsletter"}'
```

| Field            | Notes                                                                                      |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `linkId`         | A link in your workspace                                                                   |
| `externalId`     | Your identifier for the visit: letters, digits and `_.:-`, at most 200 characters          |
| `occurredAt`     | Optional ISO 8601 time of the visit, within the last seven days                            |
| `ip`             | Optional visitor address, used to place the visit and estimate unique visitors; not stored |
| `userAgent`      | Optional visitor user agent                                                                |
| `referrer`       | Optional referring page                                                                    |
| `acceptLanguage` | Optional `Accept-Language` header                                                          |
| `url`            | Optional address the visitor opened; its `utm_*` tags and `qr=1` are recorded              |
| `destination`    | Optional address the visitor was sent to                                                   |
| `country`        | Optional two-letter country when your edge knows it better than the address                |
| `privacy`        | `true` when the visitor sent Global Privacy Control or Do Not Track                        |

The response carries `clickId`, `duplicate` and, for an attributable visit, a `clickToken`. Reporting the same `externalId` again returns the first click with `duplicate: true`. A later server-key event can name the visit with `clickExternalId` instead of a click token; see [events](events.md).

## Product sessions

In **Growth intelligence → Product sessions**, choose a platform or game store and a session segment. Read the onboarding counts and the sequence from open or install to signup or tutorial completion and verified payment. A gap of 30 minutes starts a new session on the same customer's installation and property.

Send activities from your backend with the customer ID, installation UUID and consent. The report includes consenting customers and verified events. For a storefront integration, send the studio's session, milestone and purchase receipts. The report shows up to twelve steps per displayed path. **View or edit report SQL** supports a grouped count by event path, platform, funnel stage, first event or last event.

## Scheduled workspace reviews

Owners can open **Agent Hub**, select **New review agent** and choose a topic and a daily or weekly schedule. Available sources include verified events, creative visits and payments, fraud signals, app versions, experiment delivery, audience destinations, metered usage and cost connections. Select **Run history** to inspect the definitions, observations and source behind a finding. **Pause** stops subsequent runs while leaving previous observations available.
