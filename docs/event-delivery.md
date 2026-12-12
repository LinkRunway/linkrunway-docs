# Webhooks, postbacks and exports

Use a webhook when your backend needs an update from LinkRunway. Use a postback when an ad network expects a conversion matched to its click identifier. For an analyst reviewing a period, use an export from the relevant report.

## Deliver an event

Configure the receiving endpoint in the correct workspace. For webhooks, verify the delivery signature and handle repeat deliveries. For a network postback, inspect the event, destination, network click ID and delivery status. The [event webhooks guide](webhooks.md) includes a signature verification example.

## Check exported figures

Choose the workspace, time range and report filters before exporting. Keep the currency and reporting window with the file so another person can reproduce the figures. Compare a sample row with the same filtered report if totals differ.
