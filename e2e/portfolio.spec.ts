import { expect, test as base } from '@playwright/test';

import { readSiteConfig } from '../config/site.mjs';
import { getContent } from '../src/content';
import { experience, independentProjects, profile, publicLinks } from '../src/content/facts';
import { languageNames, type Locale, locales } from '../src/content/schema';
import { sectionIds } from '../src/data/sections';

const { site, base: configuredBase } = readSiteConfig();
const basePath = configuredBase === '/' ? '/' : `${configuredBase}/`;

function localeRoute(locale: Locale): string {
  return `${basePath}${locale === 'en' ? '' : `${locale}/`}`;
}

// Keep every flow offline except for its loopback production preview.
const test = base.extend({
  page: async ({ page }, use) => {
    const browserErrors: string[] = [];

    page.on('pageerror', (error) => browserErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error') {
        browserErrors.push(message.text());
      }
    });
    page.on('requestfailed', (request) => browserErrors.push(`Failed: ${request.url()}`));
    page.on('response', (response) => {
      if (response.status() >= 400) {
        browserErrors.push(`HTTP ${response.status()}: ${response.url()}`);
      }
    });

    await page.route('**/*', async (route) => {
      if (new URL(route.request().url()).origin !== 'http://127.0.0.1:4173') {
        browserErrors.push(`Unexpected external request: ${route.request().url()}`);
        await route.abort();
      } else {
        await route.continue();
      }
    });
    await use(page);

    expect(browserErrors).toEqual([]);
  },
});

for (const locale of locales) {
  const content = getContent(locale);
  const path = localeRoute(locale);
  const languageName = `${content.ui.languageNavigation} (${locale.toUpperCase()})`;

  test(`${locale}: production page, metadata, portrait and icons`, async ({ page, request }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', locale);
    await expect(page).toHaveTitle(content.metadata.title);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(content.hero.heading);

    const route = localeRoute(locale);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `${site}${route}`);
    await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
      'content',
      content.metadata.ogLocale,
    );
    await expect(page.locator('meta[name="description"]')).toHaveAttribute(
      'content',
      content.metadata.description,
    );
    for (const language of locales) {
      await expect(page.locator(`link[hreflang="${language}"]`)).toHaveAttribute(
        'href',
        `${site}${localeRoute(language)}`,
      );
    }

    const portrait = page.getByRole('img', { name: content.ui.portraitAlt });
    await expect(portrait).toBeVisible();
    expect(
      await portrait.evaluate(
        (image: HTMLImageElement) => image.complete && image.naturalWidth > 0,
      ),
    ).toBe(true);

    const assets = await page
      .locator('link[rel="icon"], link[rel="apple-touch-icon"]')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    for (const asset of assets) {
      expect(asset).toBeTruthy();
      expect((await request.get(asset ?? '')).status()).toBe(200);
    }

    for (const absent of [`${basePath}en/`, `${basePath}resume.pdf`]) {
      expect((await request.get(absent)).status()).toBe(404);
    }
  });

  test(`${locale}: only skill category headings have decorative icons`, async ({ page }) => {
    await page.goto(path);
    const skills = page.locator('#skills');
    await expect(skills.locator('svg')).toHaveCount(content.skillGroups.length);
    for (const { title } of content.skillGroups) {
      const heading = skills.getByRole('heading', { level: 3, name: title, exact: true });
      const icon = heading.locator('svg');
      await expect(icon).toBeVisible();
      await expect(icon).toHaveAttribute('aria-hidden', 'true');
    }
  });

  test(`${locale}: footer links remain visible and keyboard accessible`, async ({ page }) => {
    await page.goto(path);
    const footer = page.getByRole('contentinfo');
    const source = footer.getByRole('link', { name: content.ui.sourceCode, exact: true });
    const backToTop = footer.getByRole('link', { name: content.ui.backToTop });

    await footer.scrollIntoViewIfNeeded();
    await expect(footer).toContainText(`© ${new Date().getUTCFullYear()} ${profile.name}`);
    await expect(source).toBeVisible();
    await expect(source).toHaveAttribute('href', publicLinks.source);
    await expect(backToTop).toHaveAttribute('href', '#top');
    const contact = page.locator('#contact');
    await expect(contact.getByRole('link')).toHaveCount(2);
    for (const site of ['linkedin', 'github'] as const) {
      await expect(
        contact.getByRole('link', { name: content.links[site], exact: true }),
      ).toHaveAttribute('href', publicLinks[site]);
    }

    await source.focus();
    await expect(source).toBeFocused();
    expect(await source.evaluate((link) => getComputedStyle(link).outlineStyle)).not.toBe('none');
    await page.keyboard.press('Tab');
    await expect(backToTop).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#top$/);
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  });

  test(`${locale}: Selected work includes localized projects and keyboard-accessible links`, async ({
    page,
  }) => {
    await page.goto(path);
    const { title, sourceLink, liveLink, overviewLink, projects } = content.independentProjects;
    const work = page.getByRole('region', { name: content.sections.work.title, exact: true });
    await expect(work.getByRole('heading', { level: 2 })).toHaveText(content.sections.work.title);
    await expect(work.getByRole('heading', { level: 3 })).toHaveText([
      ...content.selectedWork.map((story) => story.title),
      title,
    ]);
    await expect(work.getByRole('article')).toHaveCount(5);
    for (const story of content.selectedWork) {
      const company = experience.find((employer) => employer.id === story.employerId)?.company;
      const article = work.getByRole('article', { name: story.title, exact: true });
      await expect(article.locator('p')).toHaveText([
        `${company} · ${story.context}`,
        story.summary,
      ]);
    }

    const subsection = work.getByRole('region', { name: title, exact: true });
    await expect(subsection.locator(':scope > ul > li')).toHaveCount(2);
    await expect(subsection.getByRole('heading', { level: 4 })).toHaveText(
      independentProjects.map(({ id }) => projects[id].title),
    );
    await expect(work.getByRole('link')).toHaveCount(4);
    await page.getByRole('link', { name: content.hero.action, exact: true }).focus();
    for (const project of independentProjects) {
      const copy = projects[project.id];
      const article = subsection.getByRole('article', { name: copy.title, exact: true });
      await expect(article.getByRole('heading', { level: 4 })).toHaveText(copy.title);
      await expect(article.locator('p')).toHaveText([copy.context, copy.summary]);
      await expect(article.getByRole('listitem')).toHaveText([...project.technologies]);
      const links = [
        ...('liveUrl' in project ? [{ name: liveLink, url: project.liveUrl }] : []),
        { name: sourceLink, url: project.repositoryUrl },
        ...('overviewUrl' in project ? [{ name: overviewLink, url: project.overviewUrl }] : []),
      ];
      await expect(article.getByRole('link')).toHaveCount(links.length);
      for (const { name, url } of links) {
        const link = article.getByRole('link', { name, exact: true });
        await expect(link).toHaveAttribute('href', url);
        await page.keyboard.press('Tab');
        await expect(link).toBeFocused();
        await expect(link).toHaveCSS('outline-style', 'solid');
      }
    }
  });

  test(`${locale}: active navigation follows reading position and clears a stale Contact hash`, async ({
    page,
  }) => {
    await page.goto(`${path}#contact`);
    const navigation = page.getByRole('navigation', { name: content.ui.mainNavigation });
    const hrefs = await navigation
      .getByRole('link')
      .evaluateAll((links) => links.map((link) => link.getAttribute('href')));
    expect(hrefs).toEqual(sectionIds.map((id) => `#${id}`));
    const current = page.locator('.site-navigation [aria-current="location"]');
    await expect(current).toHaveAttribute('href', '#contact');

    await page.evaluate(() => window.scrollTo(0, 0));
    await expect(current).toHaveCount(0);
    await expect(page).toHaveURL(/#contact$/);

    for (const id of sectionIds) {
      await page.locator(`#${id}`).evaluate((section) => section.scrollIntoView());
      await expect(current).toHaveCount(1);
      await expect(current).toHaveAttribute('href', `#${id}`);
    }

    const link = page.locator('.site-navigation a[href="#experience"]');
    await link.focus();
    await page.keyboard.press('Enter');
    await expect(current).toHaveAttribute('href', '#experience');

    const heading = page.locator('#experience-heading');
    const unobscured = await heading.evaluate((element) => {
      const header = document.querySelector('header');
      const bottom =
        header && getComputedStyle(header).position === 'sticky'
          ? header.getBoundingClientRect().bottom
          : 0;
      return element.getBoundingClientRect().top >= bottom;
    });
    expect(unobscured).toBe(true);
  });

  for (const target of locales.filter((language) => language !== locale)) {
    test(`${locale} → ${target}: language switch retains the shared section and theme`, async ({
      page,
    }) => {
      await page.goto(path);
      await page.locator('.theme-control summary').click();
      await page.getByRole('button', { name: content.ui.themeLabels.dark, exact: true }).click();
      await page
        .getByRole('navigation', { name: content.ui.mainNavigation })
        .locator('a[href="#experience"]')
        .click();
      await expect(page.locator('.site-navigation [aria-current="location"]')).toHaveAttribute(
        'href',
        '#experience',
      );

      const trigger = page.locator('.language-switcher summary');
      await trigger.focus();
      await page.keyboard.press('Enter');
      const language = page.getByRole('link', { name: languageNames[target], exact: true });
      await expect(language).toHaveAttribute('href', `${localeRoute(target)}#experience`);
      await language.focus();
      await page.keyboard.press('Enter');
      await expect(page).toHaveURL(
        (url) => url.pathname === localeRoute(target) && url.hash === '#experience',
      );
      await expect(page.locator('html')).toHaveAttribute('lang', target);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });
  }

  test(`${locale}: dropdowns use native focus order and dismiss predictably`, async ({ page }) => {
    await page.goto(`${path}#missing`);
    const language = page.locator('.language-switcher');
    const theme = page.locator('.theme-control');
    const languageTrigger = language.locator('summary');
    const themeTrigger = theme.locator('summary');
    await expect(languageTrigger).toHaveAccessibleName(languageName);
    await expect(themeTrigger).toHaveAccessibleName(content.ui.themeGroup);
    await expect(language.getByRole('link')).toHaveCount(0);

    await languageTrigger.focus();
    await page.keyboard.press('Space');
    await expect(language).toHaveAttribute('open', '');
    await expect(language.locator('[aria-current="page"]')).toHaveText(languageNames[locale]);
    for (const target of locales) {
      await page.keyboard.press('Tab');
      const link = language.getByRole('link', { name: languageNames[target], exact: true });
      await expect(link).toBeFocused();
      await expect(link).toHaveAttribute('href', localeRoute(target));
    }
    await page.keyboard.press('Escape');
    await expect(language).not.toHaveAttribute('open');
    await expect(languageTrigger).toBeFocused();
    await expect(languageTrigger).toHaveCSS('outline-style', 'solid');

    await page.keyboard.press('Enter');
    await themeTrigger.click();
    await expect(language).not.toHaveAttribute('open');
    await expect(theme).toHaveAttribute('open', '');
    await themeTrigger.focus();
    await page.keyboard.press('Tab');
    await expect(theme.getByRole('button', { name: content.ui.themeLabels.system })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(theme).not.toHaveAttribute('open');
    await expect(themeTrigger).toBeFocused();
    await expect(themeTrigger).toHaveCSS('outline-style', 'solid');

    await page.keyboard.press('Space');
    await page.locator('.site-header').click({ position: { x: 2, y: 2 } });
    await expect(theme).not.toHaveAttribute('open');

    await languageTrigger.click();
    await page.locator('.site-header').click({ position: { x: 2, y: 2 } });
    await expect(language).not.toHaveAttribute('open');
  });

  test(`${locale}: accessible theme state, persistence and system preference`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto(path);
    const theme = page.locator('.theme-control');
    const trigger = theme.locator('summary');
    const system = theme.getByRole('button', { name: content.ui.themeLabels.system, exact: true });
    const light = theme.getByRole('button', { name: content.ui.themeLabels.light, exact: true });
    const dark = theme.getByRole('button', { name: content.ui.themeLabels.dark, exact: true });
    await trigger.click();
    await expect(system).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await light.focus();
    await page.keyboard.press('Space');
    await expect(trigger).toBeFocused();
    await expect(theme).not.toHaveAttribute('open');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await trigger.click();
    await expect(light).toHaveAttribute('aria-pressed', 'true');
    await expect(trigger.locator('[data-theme-icon="light"]')).toBeVisible();

    await dark.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toBeFocused();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await trigger.click();
    await expect(dark).toHaveAttribute('aria-pressed', 'true');

    await system.click();
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await trigger.click();
    await expect(system).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => localStorage.getItem('portfolio-theme'))).toBeNull();
    await expect(theme.locator('[aria-pressed="true"]')).toHaveCount(1);
  });

  test(`${locale}: skip link and grouped disclosures work with the keyboard`, async ({ page }) => {
    await page.goto(path);
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: content.ui.skipLink })).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.locator('main')).toBeFocused();

    const entries = page.locator('.experience-details');
    await expect(page.locator('.experience-details[open]')).toHaveCount(0);

    const first = entries.nth(0);
    await first.locator('summary').focus();
    await page.keyboard.press('Space');
    await expect(first).toHaveAttribute('open', '');
    await expect(first.getByText(content.experienceDetails.hide, { exact: true })).toBeVisible();

    const second = entries.nth(1);
    await second.locator('summary').focus();
    await page.keyboard.press('Enter');
    await expect(second).toHaveAttribute('open', '');
    await expect(first).not.toHaveAttribute('open');
    await expect(page.locator('.experience-details[open]')).toHaveCount(1);
    expect(
      await second.locator('summary').evaluate((element) => getComputedStyle(element).outlineStyle),
    ).not.toBe('none');
  });

  test(`${locale}: content fits responsive widths in both themes and honors reduced motion`, async ({
    page,
  }) => {
    await page.goto(path);
    const glassdome = page.locator('article[aria-labelledby="company-glassdome"] details');
    await glassdome.locator('summary').click();
    await expect(glassdome).toHaveAttribute('open', '');
    const details = glassdome.locator('li');
    await expect(details).toHaveText(content.experienceCopy.glassdome.details ?? []);
    await expect(details.nth(1)).toBeVisible();
    await expect(details.nth(4)).toBeVisible();

    const responsiveItems = page.locator('#work article :is(a, li)').or(details);
    for (const width of [320, 375, 768, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      for (const colorScheme of ['light', 'dark'] as const) {
        await page.emulateMedia({ colorScheme });
        await expect(page.locator('html')).toHaveAttribute('data-theme', colorScheme);
        for (const selector of ['.language-switcher', '.theme-control']) {
          const dropdown = page.locator(selector);
          const header = page.locator('.site-header');
          const height = (await header.boundingBox())?.height;
          await dropdown.locator('summary').click();
          const panel = dropdown.locator('.header-dropdown-panel');
          await expect(panel).toBeInViewport({ ratio: 1 });
          expect((await header.boundingBox())?.height).toBe(height);
          expect(
            await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth),
          ).toBe(true);
        }

        const languageTrigger = await page.locator('.language-switcher summary').boundingBox();
        const themeTrigger = await page.locator('.theme-control summary').boundingBox();
        expect(languageTrigger?.y).toBe(themeTrigger?.y);
        await page.locator('.theme-control summary').click();
        expect(
          await responsiveItems.evaluateAll((items) =>
            items.every((item) => {
              const rect = item.getBoundingClientRect();
              return (
                rect.left >= 0 &&
                rect.right <= window.innerWidth &&
                item.scrollWidth <= item.clientWidth
              );
            }),
          ),
        ).toBe(true);
        for (const link of await page.locator('#work a').all()) {
          await link.scrollIntoViewIfNeeded();
          await expect(link).toBeInViewport();
        }
        const footer = page.getByRole('contentinfo');
        await footer.scrollIntoViewIfNeeded();
        await expect(
          footer.getByRole('link', { name: content.ui.sourceCode, exact: true }),
        ).toBeInViewport();
        await expect(footer.getByRole('link', { name: content.ui.backToTop })).toBeInViewport();
      }
    }

    await page.emulateMedia({ reducedMotion: 'reduce' });
    await expect
      .poll(() =>
        page
          .locator('.experience-details')
          .first()
          .evaluate((element) => getComputedStyle(element, '::details-content').transitionDuration),
      )
      .toBe('0s');
  });
}

test('theme preference synchronizes across localized tabs', async ({ page, context }) => {
  const other = await context.newPage();
  await page.goto(localeRoute('en'));
  await other.goto(localeRoute('ko'));
  const trigger = page.locator('.theme-control summary');
  await trigger.click();
  await page.locator('[data-theme-option="dark"]').click();
  await expect(other.locator('html')).toHaveAttribute('data-theme', 'dark');
  await other.locator('.theme-control summary').click();
  await expect(other.locator('[data-theme-option="dark"]')).toHaveAttribute('aria-pressed', 'true');
  await other.locator('[data-theme-option="system"]').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await trigger.click();
  await expect(page.locator('[data-theme-option="system"]')).toHaveAttribute(
    'aria-pressed',
    'true',
  );
  await other.close();
});

test.describe('native routing without JavaScript', () => {
  test.use({ javaScriptEnabled: false, colorScheme: 'dark' });
  for (const locale of locales) {
    test(`${locale}: language links and experience disclosures remain usable`, async ({ page }) => {
      for (const target of locales.filter((language) => language !== locale)) {
        await page.goto(localeRoute(locale));
        const disclosure = page.locator('.experience-details').first();
        await disclosure.locator('summary').click();
        await expect(disclosure).toHaveAttribute('open', '');
        await expect(page.locator('.theme-control')).toBeHidden();
        await expect(page.locator('html')).toHaveCSS('color-scheme', 'dark');
        const language = page.locator('.language-switcher');
        await language.locator('summary').click();
        const link = language.getByRole('link', { name: languageNames[target], exact: true });
        await expect(link).toHaveAttribute('href', localeRoute(target));
        await link.click();
        await expect(page.locator('html')).toHaveAttribute('lang', target);
      }
    });
  }
});
