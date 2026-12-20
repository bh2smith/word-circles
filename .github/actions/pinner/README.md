# Release pinner Action (vendored)

A copy of the Action from [bh2smith/dappnode-release-pinner](https://github.com/bh2smith/dappnode-release-pinner) at commit 674cc0e, used by the `pin` job in `docker-publish.yml`. That repository is still private, and a public repository can't use an Action from a private one.

Once it is public, replace `uses: ./.github/actions/pinner` with `uses: bh2smith/dappnode-release-pinner/action@v1`, drop the checkout step before it, and delete this folder. Don't edit `dist/index.cjs` here; it is the pinner's build output.
