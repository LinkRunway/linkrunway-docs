# Enterprise single sign-on

Enterprise workspace owners can connect their organization’s identity provider through OpenID Connect (OIDC). Members then use **Use single sign-on** on the customer sign-in page and enter an address on the verified domain.

## Configure the connection

Verify the exact email domain in your workspace. Register the callback URL displayed by LinkRunway in the identity provider. Enter the issuer URL, client ID and client secret, select the role new members should receive and save the connection.

## Test before requiring SSO

Use a test member on the verified domain. Complete the provider’s sign-in in the same browser and check which workspace and role the member receives. Enable required single sign-on only after this round trip succeeds. Keep credentials in the workspace settings and out of support messages.
