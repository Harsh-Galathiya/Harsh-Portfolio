# Verify this portfolio in Google Search Console

Your downloaded file is now copied unchanged to `public/google5cb43e9e1fc8e2ee.html`. Next.js serves files in `public` directly from the website root. The original downloaded file in the repository root is also preserved.

Cloudflare's `assets.html_handling` is set to `none` in `wrangler.jsonc` so its default HTML handling does not redirect this filename to an extensionless URL. Next.js continues handling normal application routes. See [Cloudflare HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/).

The expected public address is:

https://app.harshgalathiya.workers.dev/google5cb43e9e1fc8e2ee.html

Expected body:

```text
google-site-verification: google5cb43e9e1fc8e2ee.html
```

## Current status

The live verification URL returned **404** when checked on 19 December 2026, before deployment of this file. The live sitemap returned HTTP 200. Local file placement is corrected; uploading/deploying the updated site is required before Google can verify it.

Validation completed: production/Worker build passed; the local Cloudflare Worker returned HTTP 200 with the exact original verification bytes and no redirect. All 21 published pages and the existing asset/redirect/crawler checks also passed after the Cloudflare configuration adjustment. Nothing was deployed during this follow-up.

## Next steps

1. From the project folder, build and deploy the updated website:

   ```powershell
   npm run build:cloudflare
   npm run deploy:cloudflare
   ```

   This publishes the current workspace, including the earlier SEO changes. The production URL stays on the existing free Cloudflare domain. These instructions do not change your domain or require a paid service.

2. Open the verification address above in an incognito window. It must show the exact verification text, with HTTP 200, without a login or redirect. If it still shows a 404, do not click Verify yet: confirm that the deployment succeeded for Worker `app` and includes the public file.

3. In [Google Search Console](https://search.google.com/search-console), select the existing URL-prefix property **https://app.harshgalathiya.workers.dev/**. Choose **HTML file** verification, then click **Verify**. Do not choose HTML tag unless you deliberately want to configure that alternative method.

4. After verification succeeds, open **Sitemaps**. Enter `sitemap.xml` in the field after your property URL and submit it. The complete address is https://app.harshgalathiya.workers.dev/sitemap.xml.

5. Open **URL inspection**, paste the homepage URL and select **Test live URL**. If it is accessible and eligible, select **Request indexing**. Repeat for the six new project/service URLs listed in `seo-geo-change-report.md` after deploying them. Requesting indexing does not guarantee inclusion or immediate results.

6. Leave the verification file in `public` for future deployments. Google periodically rechecks ownership. You do not need an iframe, homepage link, sitemap entry for the verification file, environment variable, custom domain or DNS change for this HTML-file method.

Optional deployment check:

```powershell
npm run check:production -- https://app.harshgalathiya.workers.dev
```

This command checks the website and any `public/google*.html` verification files for HTTP 200 and an exact response body. It will also expect the earlier SEO routes to be deployed.

HTML-tag verification through `GOOGLE_SITE_VERIFICATION` remains available as an optional alternative; it is not required alongside the downloaded file.

See [Google's official HTML-file verification instructions](https://support.google.com/webmasters/answer/9008080#html_verification).
