import assert from 'node:assert/strict';
import test from 'node:test';

import {
  education,
  experience,
  independentProjects,
  publicLinks,
  technologies,
} from '../src/content/facts.ts';
import { getContent } from '../src/content/index.ts';
import { locales } from '../src/content/schema.ts';
import { sectionIds } from '../src/data/sections.ts';
import { formatDate } from '../src/utils/formatDate.ts';
import { languageHash } from '../src/utils/languageHash.ts';

const english = getContent('en');
const french = getContent('fr');
const korean = getContent('ko');
const contents = locales.map(getContent);

test('all locales cover every section, role, employer and education entry', () => {
  for (const content of contents) {
    assert.deepEqual(Object.keys(content.sections), [...sectionIds]);
    assert.deepEqual(
      Object.keys(content.experienceCopy),
      experience.map(({ id }) => id),
    );
    assert.deepEqual(
      Object.keys(content.roleTitles),
      experience.flatMap(({ roles }) => roles.map(({ id }) => id)),
    );
    assert.deepEqual(
      Object.keys(content.educationCopy),
      education.map(({ id }) => id),
    );
    assert.deepEqual(
      Object.keys(content.independentProjects.projects),
      independentProjects.map(({ id }) => id),
    );
    for (const label of Object.values(content.ui.themeLabels)) {
      assert.ok(label.length > 0);
    }
  }
});

test('translation preserves story, skill and experience-detail coverage', () => {
  const technologyNames = new Set(Object.values(technologies));
  const sharedSkillItems = ({ skillGroups }) =>
    skillGroups.map(({ items }) =>
      items
        .map((item) => (item === 'Model Context Protocol (MCP)' ? technologies.mcp : item))
        .filter((item) => technologyNames.has(item)),
    );

  for (const content of contents) {
    assert.equal(content.about.length, english.about.length);
    assert.deepEqual(
      content.selectedWork.map(({ id, employerId }) => [id, employerId]),
      english.selectedWork.map(({ id, employerId }) => [id, employerId]),
    );
    assert.deepEqual(
      content.skillGroups.map(({ id, items, note }) => [id, items.length, Boolean(note)]),
      english.skillGroups.map(({ id, items, note }) => [id, items.length, Boolean(note)]),
    );
    for (const { id } of experience) {
      assert.equal(
        content.experienceCopy[id].details?.length,
        english.experienceCopy[id].details?.length,
      );
    }
    const items = sharedSkillItems(content);
    assert.deepEqual(items, sharedSkillItems(english));
    assert.deepEqual(items.flat().sort(), [...technologyNames].sort());
    assert.ok(
      !content.skillGroups.some(({ items }) =>
        items.some((item) =>
          ['Structured outputs', 'Sorties structurées', '구조화된 출력'].includes(item),
        ),
      ),
    );
  }
});

test('Glassdome product and deployment contributions use the approved wording and order', () => {
  const approved = {
    en: [
      'Contributed to the development and delivery of both Product Carbon Footprint (PCF) and Continuous Improvement (CI) solutions, supporting carbon management and manufacturing operations.',
      'Helped make the software platform portable across deployment models, supporting both cloud-hosted SaaS and on-premises deployments at customer sites.',
    ],
    fr: [
      'Contribué au développement et à la livraison de solutions d’empreinte carbone des produits (PCF) et d’amélioration continue (CI), destinées à la gestion des émissions de carbone et aux opérations industrielles.',
      'Contribué à rendre la plateforme logicielle portable entre différents modes de déploiement, permettant son utilisation en mode SaaS hébergé dans le cloud ou son déploiement sur site chez les clients (on-premises).',
    ],
    ko: [
      '제품 탄소발자국(PCF) 및 지속적 개선(CI) 솔루션의 개발과 제공에 기여하며 탄소 관리와 제조 운영을 지원했습니다.',
      '다양한 배포 환경에서 사용할 수 있도록 소프트웨어 플랫폼의 이식성을 개선하는 데 기여했습니다. 이를 통해 클라우드 기반 SaaS와 고객사 현장의 온프레미스 배포를 모두 지원했습니다.',
    ],
  };

  for (const { locale, experienceCopy } of contents) {
    const { details } = experienceCopy.glassdome;
    assert.equal(details.length, 9);
    assert.deepEqual([details[1], details[4]], approved[locale]);
  }
});

test('Korean copy uses AI 활용 and retains the reviewed title and provisional credential', () => {
  assert.equal(korean.skillGroups.find(({ id }) => id === 'ai')?.title, 'AI 활용 및 연동');
  assert.equal(
    korean.independentProjects.projects.clinicalTrialsExplorer.context,
    'AI 활용 · 백엔드 개발 · 데이터 분석',
  );
  assert.match(korean.experienceCopy.glassdome.details?.join(' ') ?? '', /AI 활용 가능성/);
  assert.doesNotMatch(JSON.stringify(korean), /AI 응용/);
  assert.equal(korean.roleTitles.glassdomeHead, '클라이언트 소프트웨어 엔지니어링 총괄');
  assert.equal(korean.educationCopy.lca.title, '전과정평가(LCA) 실무자 자격');
});

test('approved work, skill categories and project links stay in order', () => {
  assert.deepEqual(
    english.selectedWork.map(({ id, employerId }) => [id, employerId]),
    [
      ['modernization', 'glassdome'],
      ['exchangeScalability', 'korbit'],
      ['practices', 'glassdome'],
    ],
  );
  assert.deepEqual(
    english.skillGroups.map(({ id }) => id),
    ['backend', 'ai', 'frontend', 'leadership', 'quality', 'cloud'],
  );
  assert.deepEqual(independentProjects, [
    {
      id: 'publishingHub',
      technologies: [
        'TypeScript',
        'NestJS',
        'Next.js',
        'PostgreSQL',
        'Drizzle ORM',
        'Zod',
        'MCP',
        'Railway',
      ],
      repositoryUrl: 'https://github.com/TuuZzee/publication-hub',
      liveUrl: 'https://web-production-6afe6e31.up.railway.app',
      overviewUrl:
        'https://github.com/TuuZzee/publication-hub/blob/main/docs/portfolio-overview.md',
    },
    {
      id: 'clinicalTrialsExplorer',
      technologies: [
        'Python',
        'FastAPI',
        'OpenAI API',
        'Next.js',
        'React',
        'TypeScript',
        'Pytest',
        'Playwright',
      ],
      repositoryUrl: 'https://github.com/TuuZzee/clinical-trials-explorer',
    },
  ]);
  for (const key of ['title', 'liveLink', 'sourceLink', 'overviewLink']) {
    assert.equal(
      new Set(contents.map((content) => content.independentProjects[key])).size,
      locales.length,
    );
  }
  for (const content of contents) {
    const { publishingHub, clinicalTrialsExplorer } = content.independentProjects.projects;
    assert.equal(publishingHub.title, 'Publishing Hub');
    assert.match(publishingHub.summary, /Model Context Protocol/);
    assert.equal(clinicalTrialsExplorer.title, 'Clinical Trials Explorer');
    assert.match(clinicalTrialsExplorer.summary, /experimental|expérimentale|실험용/);
    assert.match(content.experienceCopy.korbit.details.join(' '), /delayed_job/);
  }
});

test('project copy and link labels match each locale', () => {
  assert.deepEqual(english.independentProjects, {
    title: 'Independent projects',
    sourceLink: 'View source',
    liveLink: 'Live application',
    overviewLink: 'Engineering overview',
    projects: {
      publishingHub: {
        title: 'Publishing Hub',
        context: 'Full-Stack Engineering · MCP Integration',
        summary:
          'A full-stack content publishing platform with editorial workflows, secure API access, and AI-assisted drafting through the Model Context Protocol (MCP). Built with Next.js, NestJS, and PostgreSQL, it separates AI-assisted content creation from human-controlled review and publication.',
      },
      clinicalTrialsExplorer: {
        title: 'Clinical Trials Explorer',
        context: 'Applied AI · Backend Engineering · Data Analytics',
        summary:
          'An experimental full-stack application that translates natural-language questions into structured clinical trial queries. A Python backend combines LLM-powered query interpretation with deterministic data retrieval and aggregation, supporting interactive visualizations and verifiable source citations.',
      },
    },
  });
  assert.deepEqual(french.independentProjects, {
    title: 'Projets personnels',
    sourceLink: 'Voir le code',
    liveLink: 'Voir l’application',
    overviewLink: 'Présentation technique',
    projects: {
      publishingHub: {
        title: 'Publishing Hub',
        context: 'Développement full-stack · Intégration MCP',
        summary:
          'Une plateforme full-stack de publication de contenus intégrant des processus éditoriaux, un accès sécurisé par API et une assistance à la rédaction par IA via le Model Context Protocol (MCP). Développée avec Next.js, NestJS et PostgreSQL, elle sépare la création de contenus assistée par IA de leur validation et de leur publication, qui restent sous le contrôle de l’administrateur.',
      },
      clinicalTrialsExplorer: {
        title: 'Clinical Trials Explorer',
        context: 'IA appliquée · Développement backend · Analyse de données',
        summary:
          'Une application full-stack expérimentale qui transforme des questions en langage naturel en requêtes structurées sur les essais cliniques. Le backend Python utilise un grand modèle de langage (LLM) pour interpréter les questions, puis des règles déterministes pour récupérer et agréger les données. Les résultats sont présentés sous forme de graphiques interactifs avec des références vérifiables.',
      },
    },
  });
  assert.deepEqual(korean.independentProjects, {
    title: '개인 프로젝트',
    sourceLink: '소스 코드 보기',
    liveLink: '서비스 바로가기',
    overviewLink: '기술 개요',
    projects: {
      publishingHub: {
        title: 'Publishing Hub',
        context: '풀스택 개발 · MCP 연동',
        summary:
          '편집 워크플로, 안전한 API 접근, Model Context Protocol(MCP)을 통한 AI 초안 작성 지원 기능을 갖춘 풀스택 콘텐츠 발행 플랫폼입니다. Next.js, NestJS, PostgreSQL을 기반으로 AI 보조 콘텐츠 작성과 사람이 직접 관리하는 검토 및 발행 절차를 분리했습니다.',
      },
      clinicalTrialsExplorer: {
        title: 'Clinical Trials Explorer',
        context: 'AI 활용 · 백엔드 개발 · 데이터 분석',
        summary:
          '자연어 질문을 구조화된 임상시험 검색 쿼리로 변환하는 실험용 풀스택 애플리케이션입니다. Python 백엔드에서 대규모 언어 모델(LLM)로 질문을 해석하고 정해진 규칙에 따라 데이터를 조회하고 집계합니다. 인터랙티브 차트로 결과를 살펴보고 인용된 출처를 확인할 수 있습니다.',
      },
    },
  });
});

test('French and Korean localize controls and use approved punctuation', () => {
  assert.equal(french.metadata.ogLocale, 'fr_FR');
  assert.equal(french.locationLabels['Seoul, South Korea'], 'Séoul, Corée du Sud');
  assert.equal(korean.metadata.ogLocale, 'ko_KR');
  assert.equal(korean.locationLabels['Seoul, South Korea'], '대한민국 서울');
  for (const key of [
    'skipLink',
    'mainNavigation',
    'themeGroup',
    'backToTop',
    'sourceCode',
    'portraitAlt',
    'languageNavigation',
  ]) {
    assert.equal(new Set(contents.map(({ ui }) => ui[key])).size, locales.length);
  }
  for (const content of contents) {
    assert.ok(!/[—;]/.test(JSON.stringify(content)));
  }
});

test('dates localize month names without changing year-only precision', () => {
  assert.equal(formatDate('2024-11', 'fr'), 'novembre 2024');
  assert.equal(formatDate('2023-05', 'fr'), 'mai 2023');
  assert.equal(formatDate('2011', 'fr'), '2011');
  assert.equal(formatDate('2024-11', 'en'), 'November 2024');
  assert.equal(formatDate('2024-11', 'ko'), '2024년 11월');
  assert.equal(formatDate('2011', 'ko'), '2011년');
  assert.equal(korean.dateSeparator, '–');
  assert.equal(french.dateSeparator, 'à');
  assert.equal(english.dateSeparator, 'to');
});

test('language switching retains only shared section hashes', () => {
  for (const id of sectionIds) {
    assert.equal(languageHash('#' + id), '#' + id);
  }

  for (const hash of ['', '#missing', '#fr', 'experience', '#experience?bad']) {
    assert.equal(languageHash(hash), '');
  }
});

test('source-code labels are translated without changing the Contact profile link', () => {
  assert.equal(english.ui.sourceCode, 'Source code');
  assert.equal(french.ui.sourceCode, 'Code source');
  assert.equal(publicLinks.source, 'https://github.com/TuuZzee/portfolio');
  assert.equal(publicLinks.github, 'https://github.com/TuuZzee');
});
