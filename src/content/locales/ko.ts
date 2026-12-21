import { locations, technologies as tech } from '../facts.ts';
import type { PortfolioContent } from '../schema';

export const koreanContent = {
  locale: 'ko',
  metadata: {
    title: 'Guillaume Becker | 시니어 소프트웨어 엔지니어 · 엔지니어링 리더',
    description:
      '서울에서 활동하는 시니어 소프트웨어 엔지니어이자 엔지니어링 리더입니다. 풀스택 개발, 소프트웨어 아키텍처 설계, 제품 개발, AI 활용 경험을 소개합니다.',
    ogLocale: 'ko_KR',
  },
  hero: {
    discipline: '소프트웨어 엔지니어링 · 풀스택 · AI 활용',
    heading: '시니어 소프트웨어 엔지니어 · 엔지니어링 리더',
    introduction:
      '서울에서 활동하는 소프트웨어 엔지니어입니다. 11년 이상의 경력을 바탕으로 소프트웨어 제품 개발, 애플리케이션 아키텍처 설계, 엔지니어링 팀 리딩을 경험해 왔습니다. 풀스택 개발에 직접 참여하며 기술 리더십과 제품 개발을 병행하고 있으며, 최근에는 AI 활용 분야에도 역량을 넓혀가고 있습니다.',
    action: '프로젝트 살펴보기',
  },
  sections: {
    about: { title: '소개', navigationLabel: '소개' },
    work: { title: '주요 프로젝트', navigationLabel: '프로젝트' },
    experience: { title: '경력', navigationLabel: '경력' },
    skills: { title: '기술 및 전문 분야', navigationLabel: '기술' },
    education: { title: '학력 및 자격', navigationLabel: '학력' },
    contact: { title: '연락하기', navigationLabel: '연락처' },
  },
  about: [
    '산업용 SaaS, IoT, 에듀테크(EdTech), 핀테크 분야에서 일해 왔습니다. 프론트엔드와 백엔드 개발, 소프트웨어 아키텍처 설계, 제품 출시, 엔지니어링 팀 운영을 경험했습니다.',
    '기술 요구사항을 정하고 시스템을 설계하는 단계부터 구현, 테스트, 배포까지 제품 개발의 전 과정을 함께하는 일을 좋아합니다. 최근 개인 프로젝트에서는 TypeScript와 Python으로 풀스택 플랫폼을 구축하고 백엔드 API와 데이터베이스를 개발했으며 AI 기능도 연동했습니다.',
    '유지보수성, 신뢰성, 보안을 중요하게 생각하며 제품에 필요한 것이 무엇인지에 따라 기술적 결정을 내립니다.',
  ],
  contact:
    '소프트웨어 엔지니어링, 제품 개발, AI 활용, 엔지니어링 리더십에 관해 이야기를 나누고 싶다면 LinkedIn으로 연락해 주세요.',
  links: { linkedin: 'LinkedIn', github: 'GitHub' },
  experienceDetails: {
    show: '상세 내용 보기',
    hide: '상세 내용 숨기기',
    forCompany: '({company} 경력)',
  },
  ui: {
    skipLink: '본문 바로가기',
    mainNavigation: '주요 메뉴',
    themeGroup: '테마 선택',
    themeLabels: { system: '시스템 설정', light: '라이트', dark: '다크' },
    backToTop: '맨 위로',
    sourceCode: '소스 코드',
    portraitAlt: 'Guillaume Becker의 인물 사진',
    languageNavigation: '언어',
  },
  dateSeparator: '–',
  earlierExperienceLabel: '초기 경력',
  locationLabels: {
    [locations.seoul]: '대한민국 서울',
    [locations.france]: '프랑스',
    [locations.toulouseParis]: '프랑스 툴루즈·파리',
  },
  selectedWork: [
    {
      id: 'modernization',
      employerId: 'glassdome',
      title: '제품 개발을 이어가며 프론트엔드 현대화',
      context: '프론트엔드 아키텍처',
      summary:
        '기존 React 애플리케이션을 모듈형 Next.js 프론트엔드 플랫폼으로 전환하는 작업을 주도했습니다. 기존 페이지와 새 페이지를 함께 운영할 수 있게 설계해 제품 개발을 이어가면서 아키텍처를 개선할 수 있도록 했습니다.',
    },
    {
      id: 'exchangeScalability',
      employerId: 'korbit',
      title: '시장 급성장에 맞춘 가상자산 거래소 개선',
      context: '풀스택 개발 및 확장성',
      summary:
        '사내 트레이더와 협업해 스톱 주문 시스템을 설계하고 구현했습니다. Ruby on Rails와 비동기 백그라운드 작업으로 재시도와 동시 실행을 처리하고 중복 주문을 방지했습니다. 시장이 급성장하던 시기에 웹과 API 서비스를 분리하는 작업의 일환으로 거래소 웹 애플리케이션을 Heroku에서 AWS로 이전하는 데 참여했습니다.',
    },
    {
      id: 'practices',
      employerId: 'glassdome',
      title: '일상 업무에 엔지니어링 표준 정착시키기',
      context: '개발자 경험 및 팀 리더십',
      summary:
        '명확한 문서화, 코드 리뷰, 테스트 기반, 자동화된 검사를 통해 팀이 엔지니어링 표준을 더 쉽게 따를 수 있도록 개선을 주도했습니다. 일상적인 개발과 배포 속도를 유지하면서 팀이 일관된 판단을 내리도록 돕는 것이 목표였습니다.',
    },
  ],
  independentProjects: {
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
  },
  roleTitles: {
    glassdomeHead: '클라이언트 소프트웨어 엔지니어링 총괄',
    glassdomeLead: '시니어 소프트웨어 엔지니어 / 프론트엔드 리드',
    gofluentLead: '프론트엔드 소프트웨어 엔지니어(리드)',
    awairLead: '프론트엔드 소프트웨어 엔지니어(리드)',
    plutusdsLead: '프론트엔드 리드 / 프로덕트 매니저 / 소프트웨어 엔지니어',
    korbitEngineer: '소프트웨어 엔지니어',
    earlierEngineer: '소프트웨어 엔지니어링 인턴 및 파트타임 근무',
  },
  experienceCopy: {
    glassdome: {
      summary:
        '프론트엔드 팀을 이끌고 백엔드, 프로덕트, 디자인, QA 팀과 협업해 새 기능을 출시하면서 플랫폼을 현대화했습니다. 공통 인증 및 API 기반 설계에 기여하고 프론트엔드 개발 표준을 수립했으며 AI 활용 연구와 개념 검증, 보안 및 규정 준수 활동에 참여했습니다.',
      details: [
        '합류 당시 최대 7명 규모였던 프론트엔드 팀을 이끌며 멘토링, 기술 방향 설정, 채용 참여, 개발 및 배포 일정 조율을 맡았습니다.',
        '제품 탄소발자국(PCF) 및 지속적 개선(CI) 솔루션의 개발과 제공에 기여하며 탄소 관리와 제조 운영을 지원했습니다.',
        '기존 프론트엔드 애플리케이션을 평가하고, 제품 개발 및 배포를 이어가면서 모듈형 React/Next.js 워크스페이스로 단계적으로 전환하는 작업을 주도했습니다.',
        '제조업 고객용 및 관리자용 애플리케이션의 공통 기반을 구축하는 데 기여했습니다. 이 기반에는 재사용 가능한 도메인 모듈, 인증 인프라, API 인프라가 포함됐습니다.',
        '다양한 배포 환경에서 사용할 수 있도록 소프트웨어 플랫폼의 이식성을 개선하는 데 기여했습니다. 이를 통해 클라우드 기반 SaaS와 고객사 현장의 온프레미스 배포를 모두 지원했습니다.',
        '프로덕트, 디자인, QA, 백엔드 팀과 협업해 아키텍처 문서, 개발 표준, 리뷰 방식, 테스트 기반, CI/CD 자동화를 개선했습니다.',
        '아키텍처 결정 기록(ADR), 코딩 표준, 온보딩 체계, 리뷰 절차, 릴리스 방식, 아키텍처 가이드라인을 마련해 프론트엔드 기술 운영 체계를 세웠습니다. 이 기준과 절차는 엔지니어링 조직 전반에 도입됐습니다.',
        '기술 조사와 개념 검증을 통해 AI 활용 가능성을 살펴봤습니다. 개발 워크플로에 AI를 도입하는 방안과 제조업 지속가능성 애플리케이션의 자동화 등을 검토했습니다.',
        'SOC 2, ISO 27001, TISAX 관련 보안 및 규정 준수 활동을 주도하고 지원했습니다.',
      ],
    },
    gofluent: {
      summary:
        '사내 웹 및 모바일 애플리케이션 개발, 프론트엔드 아키텍처 개선안 제시, 개발 및 배포 절차 개선에 참여했습니다.',
      details: [],
    },
    awair: {
      summary:
        '프론트엔드 팀을 이끌고 공통 플랫폼 기반을 구축했습니다. 애플리케이션 현대화, 릴리스 자동화, 여러 직군이 협업하는 제품 개발 및 배포를 지원했습니다.',
      details: [
        '팀원 코칭, 엔지니어링 표준 적용, 팀 간 조율을 통해 프론트엔드 팀을 이끌었습니다.',
        '여러 제품에서 공통으로 사용하는 프론트엔드 워크스페이스와 모노레포 기반을 설계했습니다.',
        '고객용 애플리케이션을 Next.js 기반으로 현대화하고 릴리스 및 미리보기 절차를 개선하는 데 기여했습니다.',
      ],
    },
    plutusds: {
      summary:
        '가상자산 거래소와 탈중앙화 금융(DeFi) 제품의 관리를 맡고 프론트엔드 개발을 이끌었습니다. 고객용 애플리케이션과 공통 프론트엔드 기반을 개발하는 데 기여하고 릴리스 절차와 운영 도구를 지원했습니다.',
      details: [
        '가상자산 거래소와 DeFi 제품의 제품 관리와 프론트엔드 리딩을 겸했습니다.',
        '고객용 인터페이스와 재사용 가능한 프론트엔드 기반을 만드는 데 기여했으며 릴리스 절차와 운영 도구 관련 작업을 지원했습니다.',
      ],
    },
    korbit: {
      summary:
        '프론트엔드, 백엔드, 클라우드 인프라 전반에서 가상자산 거래 및 금융 서비스를 개발하고 유지보수했습니다. 거래 기능 개발, 애플리케이션 현대화, 외부 금융 서비스 연동, 확장성 개선 및 프로덕션 운영에 기여했습니다.',
      details: [
        '사내 트레이더와 협업해 스톱 주문 시스템을 설계하고 구현했습니다. Ruby on Rails와 delayed_job을 활용해 비동기 주문 처리를 구현하고, 재시도 및 동시 실행을 관리하며 중복 주문을 방지하는 메커니즘을 마련했습니다.',
        '거래소에 새로운 가상자산을 추가하는 작업에 참여했습니다.',
        '외부 금융 서비스와 거래소 계정을 연동하는 송금 기능의 프론트엔드와 백엔드를 모두 개발했습니다.',
        'jQuery에 의존하던 기존 Rails 애플리케이션에 React를 도입했습니다.',
        '웹과 API 서비스를 분리하는 작업의 일환으로 거래소 웹 애플리케이션을 Heroku에서 AWS로 이전하는 데 기여했습니다.',
        '온콜 근무와 프로덕션 장애 대응에 참여하고 PagerDuty와 Papertrail을 활용해 인프라를 모니터링했습니다.',
        '핫 월렛 운영에 참여해 다중 서명 방식으로 고객 출금을 지원했습니다.',
        'GraphQL을 사용했으며 내부 관리 도구 개발에 기여했습니다.',
      ],
    },
    earlier: {
      summary: '학위 과정 중 Webedia와 Yoopies에서 웹 및 백엔드 프로젝트에 참여했습니다.',
      details: [],
    },
  },
  skillGroups: [
    {
      id: 'backend',
      title: '풀스택 및 백엔드 개발',
      items: [
        tech.typescript,
        tech.javascript,
        tech.node,
        tech.nest,
        tech.python,
        tech.fastapi,
        tech.rails,
        'REST API',
        tech.graphql,
        tech.openapi,
        tech.sql,
        tech.postgres,
        tech.drizzle,
        tech.zod,
        '인증 및 권한 관리',
        'API 설계 및 검증',
        '비동기 처리',
        '백그라운드 작업',
      ],
    },
    {
      id: 'ai',
      title: 'AI 활용 및 연동',
      note: '실무에서의 기술 연구, 개념 검증(PoC) 및 개인 풀스택 프로젝트를 통해 쌓은 실질적인 경험입니다.',
      items: [
        'LLM 연동',
        tech.openai,
        `Model Context Protocol (${tech.mcp})`,
        'LLM 구조화 출력',
        '데이터 조회 및 처리',
        '사람의 검토 및 승인을 거치는 워크플로',
        'AI 보조 개발',
      ],
    },
    {
      id: 'frontend',
      title: '프론트엔드 개발',
      items: [
        tech.react,
        tech.next,
        '상태 관리',
        tech.tanstack,
        tech.tailwind,
        '디자인 시스템',
        '데이터 시각화',
        '접근성',
        '프론트엔드 아키텍처',
        '국제화',
        tech.storybook,
      ],
    },
    {
      id: 'leadership',
      title: '아키텍처 및 리더십',
      items: [
        '소프트웨어 아키텍처',
        '시스템 설계',
        '애플리케이션 확장성',
        '서비스 분리',
        '엔지니어링 관리',
        '팀 리더십',
        '기술 전략',
        '제품 개발',
        '멘토링',
        '모노레포',
        '엔지니어링 거버넌스',
      ],
    },
    {
      id: 'quality',
      title: '소프트웨어 품질 및 배포',
      items: [
        tech.cicd,
        tech.actions,
        tech.playwright,
        tech.jest,
        tech.vitest,
        tech.pytest,
        '통합 테스트',
        '코드 리뷰',
        '릴리스 절차',
        '프로덕션 운영',
        '장애 관리',
        '보안 및 규정 준수',
      ],
    },
    {
      id: 'cloud',
      title: '클라우드 및 관측성',
      items: [
        tech.aws,
        tech.heroku,
        tech.docker,
        tech.railway,
        tech.cloudflare,
        tech.vercel,
        tech.sentry,
        tech.posthog,
        tech.openTelemetry,
        tech.grafana,
        tech.pagerDuty,
        tech.papertrail,
      ],
    },
  ],
  educationCopy: {
    lca: { title: '전과정평가(LCA) 실무자 자격' },
    epitech: { title: '컴퓨터과학 석사' },
    chungAng: { title: '교환학생 프로그램' },
  },
} as const satisfies PortfolioContent;
