# First- and last-touch attribution

A touch is an interaction that LinkRunway can associate with a customer journey. First-touch gives credit to the earliest eligible touch in the lookback window. Last-touch uses the most recent eligible touch. The link a person opened most recently may fall outside that window.

## Follow one conversion

Suppose a customer opens a partner link on Monday and a campaign link on Thursday, then purchases on Friday. If both visits are eligible and no other attribution rule takes precedence, first-touch credits Monday’s partner link. Last-touch credits Thursday’s campaign link.

## Check a result

Review the workspace attribution settings, the event time, and its eligible touches. For returning customers, acquisition locks and re-engagement rules can affect credit. Use a trusted backend event to record a purchase and consult the [events guide](events.md) when checking revenue.
