# @journey18miles/ui

Private shared design-system package for independently deployed Journey 18 Miles websites.

## Package contents

- Configurable `Navbar`
- Configurable `Footer`
- `ScrollToTop`
- `Button`
- `Card`
- `Section`
- Shared CSS design tokens, component styling, responsive rules and reduced-motion support

Product-specific pages, hero compositions, backgrounds, animation players and content remain in each product repository.

## 1. Create the private GitHub repository

Create a **private** repository named `journey18miles-ui` under the Journey 18 Miles GitHub account/organisation. Push this folder's contents to its `main` branch.

Before publishing the first release, update the package if required and run:

```bash
npm install
npm run build
```

Commit and push. Create a Git tag after validating the package:

```bash
git tag v1.0.0
git push origin v1.0.0
```

## 2. Install it in a consuming website

Use an SSH Git URL and pin it to a version tag. Replace `YOUR_GITHUB_OWNER` with the GitHub username or organisation that owns the repository.

```bash
npm install "git+ssh://git@github.com/YOUR_GITHUB_OWNER/journey18miles-ui.git#v1.0.0"
```

The consumer app's `package.json` should record a dependency similar to:

```json
{
  "dependencies": {
    "@journey18miles/ui": "git+ssh://git@github.com/YOUR_GITHUB_OWNER/journey18miles-ui.git#v1.0.0"
  }
}
```

Commit both `package.json` and `package-lock.json`. Do not use a moving branch as the production dependency; use a release tag.

## 3. Import the CSS in Next.js App Router

In the consumer app's `app/layout.tsx`, import the shared CSS once:

```tsx
import "@journey18miles/ui/styles.css";
import "./globals.css";
```

Keep product-specific CSS in the product's own `app/globals.css`. Avoid redefining the `.j18m-*` component classes there unless intentionally overriding them.

## 4. Use the shared components

```tsx
import {
  Navbar,
  Footer,
  ScrollToTop,
  Card,
  Button,
  Section
} from "@journey18miles/ui";

export default function Page() {
  return (
    <>
      <Navbar
        links={[
          { label: "How it works", href: "#how-it-works" },
          { label: "Features", href: "#features" },
          { label: "Contact", href: "#contact" }
        ]}
        action={{ label: "Request a demo", href: "#contact" }}
      />

      <main>
        <Section id="features" spacing="spacious" width="wide">
          <div className="product-specific-grid">
            <Card interactive>
              <h2>Product-specific card</h2>
              <p>The content and number of cards stay in this product repository.</p>
              <Button href="#contact">Learn more</Button>
            </Card>
          </div>
        </Section>
      </main>

      <Footer
        headline="Grocery retail and delivery, simplified."
        description="Product-specific footer description."
        groups={[
          { title: "Platform", links: [{ label: "Features", href: "#features" }] },
          { title: "Contact", links: [{ label: "Enquire", href: "#contact" }] }
        ]}
      />
      <ScrollToTop />
    </>
  );
}
```

`product-specific-grid` is intentionally an example class: define its layout in the consuming website's CSS or Tailwind classes.

## 5. Local package development

The simplest reliable workflow is to clone this repository beside the website repository, build it, and install a local tarball into the website:

```bash
# In journey18miles-ui
npm install
npm run build
npm pack
```

This creates a file such as `journey18miles-ui-1.0.0.tgz`. Copy its path, then in the consumer website:

```bash
npm install ../journey18miles-ui/journey18miles-ui-1.0.0.tgz
```

After changing the package, rebuild and pack again, then reinstall the new tarball. This avoids unreliable symlink behaviour in Next.js.

## 6. Render / Docker access to a private repository

A private Git dependency must be accessible while Docker runs `npm install`. Do not embed a personal access token in the Dockerfile or Git URL.

Configure an SSH deploy key with read access to this package repository and make it available securely to the Render build using Render's supported secret/build-secret mechanism. Ensure the Docker build uses BuildKit SSH forwarding for the dependency installation step. The exact Dockerfile configuration depends on the consumer project's existing build process.

If a repository deploy key cannot be provided securely to the Render build environment, use an authenticated package registry or a controlled build pipeline that supplies the key as a build secret. Never commit the private key to GitHub.

## Versioning policy

- Patch (`v1.0.1`): fixes that do not change the component API.
- Minor (`v1.1.0`): backward-compatible additions.
- Major (`v2.0.0`): breaking component API or styling changes.

Update each product dependency explicitly, test it, then deploy that product independently.

## Video-engine-only authentication

Use `VideoEngineNavbar`, `AuthProvider`, `AuthModal` and `useAuth` only in the video-engine site. Other product sites should use the regular `Navbar`, which has no account menu or credits display.

The supplied authentication files use the existing video engine endpoints: `/api/auth/me`, `/api/user/credits`, `/api/auth/login`, `/api/auth/register`, and `/api/auth/forgot-password`, plus the `authToken` localStorage key. This package does not implement those backend endpoints.

`AuthModal` uses `next/navigation` and Tailwind utility classes. The video-engine site must retain compatible Next.js and Tailwind configuration and ensure Tailwind scans package source if those classes are not included in generated CSS.

## Footer product links

`Footer` has a configurable `products` prop and defaults to the planned portfolio list. The URLs are proposed domains; change them if a product domain is not live. Pass `products={[]}` to hide the product list on a product-specific footer.
