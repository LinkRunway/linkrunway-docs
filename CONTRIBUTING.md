# Contributing

Documentation corrections, missing steps, and reproducible examples are welcome. Search existing issues, fork this repository, and open a focused pull request. For a larger change, explain the user problem in an issue first.

Edit guides in docs/ and keep catalog.json consistent. Use relative Markdown links for other guides and placeholders for credentials. Keep SDK installation instructions aligned with the actual released artifact; never imply an unpublished registry package exists.

Run node scripts/check.mjs with Node.js 22 or newer. Preview Markdown, validate commands against the applicable SDK/API, and state which device or service checks you actually ran. Use brief commit subjects. Never commit credentials, .env files, customer data, or generated build output.

Maintainers reconcile accepted edits into the website's canonical source, regenerate SDK chapters where applicable, run the website checks, and publish both destinations. Public repository changes are not automatically deployed to the website.

Contributions are licensed under the repository's MIT license. Follow [the code of conduct](CODE_OF_CONDUCT.md). Report vulnerabilities privately using [SECURITY.md](SECURITY.md).
