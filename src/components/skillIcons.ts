import IconBrain from '@tabler/icons-astro/icons/brain';
import IconBrowser from '@tabler/icons-astro/icons/browser';
import IconChecks from '@tabler/icons-astro/icons/checks';
import IconCloud from '@tabler/icons-astro/icons/cloud';
import IconServer from '@tabler/icons-astro/icons/server';
import IconSitemap from '@tabler/icons-astro/icons/sitemap';

import type { SkillGroup } from '../content/schema';

export const skillIcons = {
  backend: IconServer,
  ai: IconBrain,
  frontend: IconBrowser,
  leadership: IconSitemap,
  quality: IconChecks,
  cloud: IconCloud,
} satisfies Record<SkillGroup['id'], typeof IconServer>;
