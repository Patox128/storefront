# Build and understand the Storefront microfrontend PoC

This guide retraces how we built a storefront with **Nx, pnpm, Rspack, React, and Module Federation**. The result is one page composed from independently served apps: Shell routes the user, Product shows the catalog and detail, Inspire recommends products, and Checkout provides the purchase button and cart counter. The guide follows the final architecture, not every experiment along the way.

## 1. Run the finished demo first

Use the Node and pnpm versions supported by the workspace. **Node 24 LTS** is a suitable choice; the [root package manifest](../package.json) declares the pnpm version. Run these commands from the `storefront/` workspace root:

```sh
node --version
pnpm --version
pnpm install --frozen-lockfile
pnpm exec nx show projects
pnpm exec nx run-many -t build -p shell product inspire checkout
pnpm exec nx run-many -t serve -p shell product inspire checkout --parallel=4
```

Open [Shell at localhost:8100](http://localhost:8100/). Pick a product, then click **Add to cart** twice. The header should show **Cart: 2**. Go back to **Catalog** and open another product: the count should stay at **2**. Refresh the page and the count should reset to **0**. Use **Ctrl+C** to stop the dev servers.

- `pnpm install --frozen-lockfile` installs the versions in `pnpm-lock.yaml` and links local workspace packages. It fails rather than silently updating an out-of-date lockfile.
- `pnpm exec nx` runs the Nx executable installed in the workspace. `pnpm dlx`, which we used to create the workspace, runs a package without permanently installing it as a workspace dependency.
- `nx show projects` lists the project names Nx recognizes. `run-many -t build -p …` runs the `build` target for those projects. The `serve` command runs their dev servers, with `--parallel=4` allowing four tasks at once.

**Why does `nx serve product` also start Shell?** Product's `serve` target depends on `shell:serve`, as do Inspire's and Checkout's. The dependency goes one way: `nx serve shell` starts only Shell. This is **Nx task orchestration**, separate from the browser loading a remote. Read the [`project.json` for Product](../apps/product/project.json) and [Nx's target dependency documentation](https://nx.dev/docs/reference/project-configuration#dependson).

References: [pnpm exec](https://pnpm.io/cli/exec) · [pnpm workspaces](https://pnpm.io/workspaces) · [Nx: running tasks](https://nx.dev/docs/getting-started/tutorials/running-tasks).

## 2. Scaffold the workspace and the federated apps

The initial command was `pnpm dlx create-nx-workspace@latest storefront --pm=pnpm`. The interactive setup produced a conventional React app first. We replaced that starter with a federated Shell and three remotes. **Do not rerun the generators in the finished checkout**; these commands describe the milestones.

```sh
# In a fresh Nx workspace with @nx/react installed and apps/shell available:
pnpm exec nx g @nx/react:consumer apps/shell --bundler=rspack --providerNames=product,inspire,checkout

# Later, to scaffold the source-only React library used for the cart:
pnpm exec nx g @nx/react:library libs/shared --bundler=none --component=false
```

If starting without the React plugin, `pnpm exec nx add @nx/react` adds the matching plugin to the workspace. Use `--dry-run` on a generator if you want to inspect the planned file changes before writing them. `--bundler=none` means the shared library has no separate bundle; the apps compile the source they import. It does **not** by itself share anything at runtime.

| Tool | What it does here |
|---|---|
| **pnpm** | Installs dependencies and links workspace packages such as `@storefront/shared`. |
| **Nx** | Scaffolds projects and runs their tasks in dependency order. |
| **Rspack** | Builds each app's JavaScript, CSS, and assets and serves them in development. |
| **Module Federation** | Lets one build publish modules that another build can load at runtime. |
| **React + TypeScript** | Render the components and type-check the contracts between them. |
| **React Router** | Matches browser URLs to pages. Shell owns the router. |
| **Tailwind CSS** | Generates CSS utilities for Shell, Product, and Checkout. Inspire uses plain CSS. |

References: [create-nx-workspace](https://nx.dev/docs/reference/create-nx-workspace) · [Nx consumer and provider generators](https://nx.dev/docs/kb/consumer-and-provider) · [Nx React library generator](https://nx.dev/docs/technologies/react/generators#library).

## 3. Load the remote UI at runtime

```text
Shell (:8100)
├── Product (:8101) → product/Catalog or product/App
│   └── Checkout (:8103) → checkout/BuyButton
├── Inspire (:8102) → inspire/App
└── Checkout (:8103) → checkout/CartCounter
```

The tree shows who loads each module. Both Checkout branches point to the same remote server.

Each remote publishes a `remoteEntry.js`. In [Shell's `mf.ts`](../apps/shell/src/mf.ts), `registerRemotes()` maps remote names to those entry URLs. `loadRemote('product/Catalog')` asks for the exposed catalog module. The **entry file is how the runtime finds the module**; it is not the entire catalog. The browser can then load the corresponding chunks and assets.

There are two related packages in the manifests:

- `@module-federation/enhanced/rspack` provides the **build plugin**. For example, [Checkout's config](../apps/checkout/rspack.config.ts) maps `./BuyButton` and `./CartCounter` to their source files and configures shared dependencies.
- `@module-federation/runtime` provides the **runtime loading APIs** used by Shell. [Product's `checkout.ts`](../apps/product/src/checkout.ts) imports the same kind of APIs via `@module-federation/enhanced/runtime` and registers Checkout itself so the purchase button can also load when Product is opened standalone.

`React.lazy()` waits for a module with a `default` component export. `Suspense` displays a loading state. Shell wraps each remote region in [`ProviderBoundary`](../apps/shell/src/components/ProviderBoundary.tsx) so one failure does not take down the whole page. Product handles a failed Checkout **load** by substituting an unavailable message for the button; that fallback is not an error boundary for the button once it renders. The dashed frames in the UI show **which app owns each region**, not where CSS is isolated.

References: [Module Federation runtime](https://module-federation.io/guide/runtime/) · [Exposes](https://module-federation.io/configure/exposes) · [React lazy](https://react.dev/reference/react/lazy) · [Suspense](https://react.dev/reference/react/Suspense).

## 4. Navigate from the catalog to a product

[`AppRoutes.tsx`](../apps/shell/src/routes/AppRoutes.tsx) puts `/` and `/product/:id` under a layout route. [`StorefrontLayout.tsx`](../apps/shell/src/layouts/StorefrontLayout.tsx) owns the header, cart counter, and `<Outlet />`. The outlet changes as you navigate; the header stays. The current detail URL is **`/product/1`**, singular. The older `/products/1` is no longer a route.

```text
/ → Shell renders CatalogPage → loads Product's Catalog
    Shell passes renderProductLink(id, name) as a prop
    Product calls that function for each row to render a link
                              ↓ click
/product/2 → Shell reads :id → passes productId="2" to Product's detail
            → Shell also mounts Inspire alongside it
```

This is a **render prop**: Product calls a function that returns JSX. Product owns the [sample catalog data](../apps/product/src/productData.ts); Shell owns the URLs and supplies the actual React Router `<Link>`. A federated component receives props just like a local React component. Inspire's recommendations are fixed demo data, not filtered by product ID.

**Why did a direct refresh originally fail?** In-app navigation had already loaded Shell's JavaScript. On a refresh of a nested URL, Rspack's history fallback returned Shell's HTML, but a relative `main.js` resolved under the nested path. [Shell's Rspack config](../apps/shell/rspack.config.ts) sets `HtmlRspackPlugin.publicPath` to `/`, so the generated HTML points at `/main.js`. This is appropriate because the demo is served from the origin root. A real server needs its own SPA fallback, and a subpath deployment would need a matching base for routing and assets.

References: [React Router: layout routes and dynamic segments](https://reactrouter.com/start/declarative/routing) · [Rspack: HTML public path](https://rspack.dev/plugins/rspack/html-rspack-plugin#publicpath).

## 5. Share the cart without sharing page ownership

The final cart uses **React `useState` + Context**, not a module-global store. [`CartContext.tsx`](../libs/shared/src/lib/context/CartContext.tsx) exposes `CartProvider` and `useCart()`. The provider owns the count and the operation that increments it. Checkout owns the UI for that operation.

```text
Shell bootstrap mounts one CartProvider
├── Header → Checkout/CartCounter → useCart().count
└── Detail → Product → Checkout/BuyButton → useCart().addToCart()

Click → provider updates its state → React updates the counter
```

There are **two separate guarantees**:

1. **Same Context object.** Shell, Product, and Checkout declare `@storefront/shared` as `workspace:*` and configure it as `singleton` in their federation `shared` settings. pnpm links the source during development; Module Federation selects a shared module instance in the page. Without matching Context identity, a consumer can fail to see the provider even if it is beneath it in the React tree.
2. **Same mounted provider.** [Shell's bootstrap](../apps/shell/src/bootstrap.tsx) mounts one provider above the routes. [Product's standalone bootstrap](../apps/product/src/bootstrap.tsx) mounts a separate provider for `:8101`. That bootstrap does **not** execute when Shell loads `product/App`, so there is no second provider inside Shell. A separate browser page or a refresh is not the same cart.

We briefly loaded the provider from Checkout itself. That made loading a remote a prerequisite for mounting the provider; substituting a fragment on failure did not supply a Context. The workspace library lets Shell mount the provider without fetching it from Checkout. The purchase button and counter remain federated. The earlier external store worked, but React's built-in state is sufficient for an in-memory counter.

**Design rule:** share a package as a singleton when its identity must be shared. A workspace package of generic UI components does not need to appear in federation `shared` just to reuse its source code.

References: [React Context](https://react.dev/learn/passing-data-deeply-with-context) · [React: when to use an external store](https://react.dev/reference/react/useSyncExternalStore#usage) · [Module Federation: shared and singleton](https://module-federation.io/configure/shared.html#singleton).

## 6. Ship styles and images with the component that owns them

- **Tailwind and Rspack.** Shell, Product, and Checkout use `@tailwindcss/webpack` with Rspack's native CSS support. Shell includes **Preflight**, a document-wide reset. Product and Checkout import Tailwind theme and utilities without another reset. Checkout imports its stylesheet from `BuyButton.tsx`, so the CSS arrives with the exposed component even when Checkout's standalone bootstrap is not used. Its explicit button styles prevent it from relying on the browser's defaults. Inspire keeps its selectors under `.inspire-recommendations`.
- **No CSS isolation by default.** Module Federation loads modules into the same document, not an iframe. Shell's Preflight can affect remote elements. That is why the original unstyled button looked different in Shell and standalone Product even though it was the same component.
- **Local images.** Product and Inspire use `new URL('./assets/file.jpg', import.meta.url).href`. Rspack recognizes the asset and emits a loadable URL. The `<img src>` points at the local build asset; Wikimedia links are attribution, not image requests. Inspect the **Network → Img** tab while on the Shell page to see where the image came from.
- **Two kinds of declarations.** `assets.d.ts` tells TypeScript that CSS side-effect imports are valid; Rspack still resolves and processes the CSS. `@mf-types/` contains generated declarations describing remote exports, and `.mf/` contains generated federation diagnostics. Both generated directories are ignored by Git; source assets and handwritten declarations are not.

References: [Rspack: Tailwind v4](https://rspack.dev/guide/languages/css#tailwind-css) · [Tailwind: Preflight](https://tailwindcss.com/docs/preflight) · [Rspack: asset modules](https://rspack.dev/guide/features/asset-module) · [TypeScript: side-effect imports](https://www.typescriptlang.org/tsconfig/noUncheckedSideEffectImports.html) · [Federation type generation](https://module-federation.io/configure/dts.html).

## 7. Verify what the PoC demonstrates

- [ ] Open `/` and check the three entries and their photos. Open two products and confirm their names and prices differ.
- [ ] Open `/product/2` directly and refresh. The detail and the shared header should load. Try `/product/999` to see the missing-product message.
- [ ] On a detail page, click **Add to cart** twice, navigate away and back, and verify the count stays at **2**. A full refresh resets it.
- [ ] Compare a wide and a narrow window. Shell places Product and Inspire side by side or stacks them. The dashed labels identify the app responsible for each region.
- [ ] Open Product on [localhost:8101](http://localhost:8101/) while Checkout is running. The standalone default detail and the button should load without relying on Shell's provider.
- [ ] Stop the full stack. Run `pnpm exec nx run-many -t serve -p shell product checkout --parallel=3` to omit Inspire. Its region should show an error without breaking Product or the cart. Restart with `pnpm exec nx run-many -t serve -p shell product inspire --parallel=3` to omit Checkout. Product and navigation should remain available, with a fallback in place of each Checkout control.

**Scope:** the cart stores only an in-memory count, not line items. There is no backend, persistence, payment flow, or production deployment. A production build compiles the apps but does not replace the hardcoded localhost remote URLs; deployment would need reachable remote URLs and proper static hosting configuration.
