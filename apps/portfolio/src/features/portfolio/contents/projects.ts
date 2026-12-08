import { url } from '@jeehoon/utils';

/** 블로그 글 주소. slug는 블로그 글 제목의 공백·?·!를 '-'로 바꾼 값이다(blog의 convertToSlug) */
const blogPostUrl = (slug: string) => `${url.blog}${url.postDetail(slug)}/`;

export type ProjectCategory =
	| 'samsung'
	| 'jh'
	| 'misumi'
	| 'naedam'
	| 'hanwha'
	| 'personal';

/**
 * 프로젝트의 성격. **회사(고객사) 업무와 개인 프로젝트는 평가 축이 달라 섞지 않는다.**
 * 업무는 팀 안의 역할·비즈니스 성과로, 개인은 0→1 전 과정의 소유와 기술적 선택으로 읽힌다.
 * 목록·카드·상세가 모두 이 값으로 갈린다.
 */
export type ProjectKind = 'work' | 'personal';

export interface ProjectLink {
	label: string;
	href: string;
}

export interface Project {
	slug: string;
	kind: ProjectKind;
	category: ProjectCategory;
	categoryLabel: string;
	company: string;
	title: string;
	summary: string;
	durationStart: string;
	durationEnd: string;
	tags: readonly string[];
	highlights: readonly string[];
	links?: readonly ProjectLink[];
	thumbnail?: string;
}

/** 회사별 필터 — 업무 프로젝트에만 쓴다. 개인 프로젝트는 별도 섹션이라 여기 없다 */
export const categoryFilters = [
	{ id: 'all', label: '전체' },
	{ id: 'samsung', label: '삼성물산' },
	{ id: 'jh', label: 'JH Solution' },
	{ id: 'misumi', label: '한국미스미' },
	{ id: 'naedam', label: '내담씨앤씨' },
	{ id: 'hanwha', label: '한화생명' },
] as const;

export const projects: readonly Project[] = [
	{
		slug: 'carbon-reduction',
		kind: 'work',
		category: 'jh',
		categoryLabel: 'JH Solution',
		company: '제이에이치솔루션',
		title: '수원시 탄소중립 그린도시 감축이행평가 서비스',
		summary:
			'감축사업 등록부터 실적 입력·검토·감축량 산정·목표 관리·보고서까지 잇는 공공 서비스 — 화면설계서 기준 구현과 감리 대응, 디자인 시스템·역할별 권한 설계',
		durationStart: '2026-10',
		durationEnd: '진행중',
		thumbnail: '/images/projects/carbon-reduction/home.webp',
		tags: ['React 19', 'TypeScript', 'Vite', 'TanStack Query', 'React Hook Form', 'Zod', 'Tailwind CSS', 'KRDS', 'Vitest', 'Playwright'],
		highlights: [
			'합류 이후 프론트엔드를 단독으로 맡아 홈·사업관리·실적·시민참여·실시간 모니터링·배출량 화면을 화면설계서·피그마 기준으로 구현 — 주요 화면 코드 약 2.4만 줄(93%) 직접 작성',
			'피그마 디자인 시스템을 KRDS 토큰 위에 공용 컴포넌트 91종으로 구축하고, 화면 이관과 설계서 밖 코드 정리로 디자인 시스템 우회 지점을 931건에서 54건(94%↓)으로 축소',
			'설계서에서 지운 요소·옛 문구 33항목을 목록으로 남기고 다시 나타나면 품질 게이트가 실패하도록 구성해 감리 대조 결함의 재발을 방지',
			'역할 v1.15 권한 체계를 프론트·서버에 걸쳐 재구성 — 라우트 가드·접근 거부 화면·공용 역할 목록, 지원부서 조회 전용(서버 쓰기 403)·사업 등록 권한을 API에 적용',
			'표준 템플릿 안내문을 단위로 읽어 배출량이 1,000배로 저장되던 결함을 찾아 파서를 고치고, 원본 셀 주소를 함께 저장해 값의 출처를 추적',
			'단위 테스트 파일 250개·E2E 15종 작성, Claude Code 작업 종료 시 도는 품질 게이트에 검사를 추가해 AI 코딩 결과를 검증',
		],
	},
	{
		slug: 'smb-emission',
		kind: 'work',
		category: 'jh',
		categoryLabel: 'JH Solution',
		company: '제이에이치솔루션',
		title: 'AI 기반 소규모 사업장 오염물질 배출 관리 플랫폼',
		summary:
			'비TMS 폐수배출사업장의 수질·설비 데이터를 AI로 분석하는 국책 R&D 관제 플랫폼 — 3개 역할 16개 화면과 실계측 연동·폴백 설계',
		durationStart: '2026-08',
		durationEnd: '진행중',
		thumbnail: '/images/projects/smb-emission/dashboard.png',
		tags: ['Next.js', 'React 19', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Recharts', 'ThingsBoard', 'Vitest'],
		highlights: [
			'사업장·기초지자체·시스템 관리자 3개 역할의 16개 화면을 FSD(entities·features·widgets) 레이어로 단일 코드베이스에서 운영',
			'조회 범위를 URL 쿼리(scope·site·municipality)로 표현해 역할별 행 수 분기에서 발생하던 SSR 하이드레이션 불일치를 구조적으로 제거',
			'ThingsBoard 계측 서버 실연동 — 자격증명을 서버 라우트 프록시에 가둬 번들 노출·mixed content를 동시에 차단하고, 미도달 시 fixture 자동 폴백(pending·live·fallback 3상태)',
			'결측과 0을 끝까지 구분하는 매퍼 설계 — 타임스탬프 격자를 먼저 만들고 채워, 미가동 구간의 전류 0과 통신 두절의 빈칸이 같은 값으로 뭉개지지 않게 방어',
			'구간 임계를 표본 수가 아닌 «분»으로 정의해 수집 주기 변경(5분→1분)이 판정 기준을 조용히 바꾸던 결함 차단 — 이상 구간 3시간이 36분으로 축소되던 사고',
			'원문 미정의 값을 PROVISIONAL_ 규약 한 파일로 모으고 모든 수치·라벨에 근거 표기([원문 p.nn]·[TBD]·[INC])를 강제 — 테스트 92파일·992케이스로 규약 자체를 잠금',
		],
	},
	{
		slug: 'bees',
		kind: 'work',
		category: 'samsung',
		categoryLabel: '삼성물산',
		company: '삼성물산',
		title: 'BEES 스마트빌딩 통합 관제 플랫폼',
		summary:
			'에너지(BEMS)·설비(BAS)를 3D로 관제하는 통합 플랫폼 — 3개 페르소나 27개 화면과 프론트 주도 BFF 설계',
		durationStart: '2026-03',
		durationEnd: '진행중',
		thumbnail: '/images/projects/bees/BEES-1.png',
		tags: ['React', 'Next.js', 'TypeScript', 'Zustand', 'TanStack Query', 'Three.js', 'WebSocket', 'Django(BFF)'],
		highlights: [
			'관리자·건물주·입주자 3개 페르소나의 27개 화면을 라우팅 단 권한 분리로 단일 코드베이스에서 운영',
			'화면당 6~7건 REST 호출을 프론트 주도 BFF(Django/DRF)로 1건 통합 — PostgreSQL·TimescaleDB를 단일 스냅샷으로 집계',
			'WebSocket 우선 + TanStack Query 폴링(60s) 자동 폴백을 커스텀 훅으로 캡슐화, 재연결 레이스 컨디션 방어',
			'Claude Code 생성 Three.js 코드의 WebGL 메모리 누수를 힙 스냅샷으로 식별 후 dispose 로직 직접 구현',
			'훅 시그니처를 유지한 채 시계열 저장소 교체(InfluxDB→TimescaleDB)를 흡수 — UI 무손상',
		],
	},
	{
		slug: 'sems',
		kind: 'work',
		category: 'samsung',
		categoryLabel: '삼성물산',
		company: '삼성물산',
		title: '연돌 상태 모니터링 시스템 (SEMS)',
		summary:
			'42개 층 IoT 센서·기상청 API 데이터를 실시간 시각화하는 빌딩 관제 플랫폼',
		durationStart: '2026-02',
		durationEnd: '2026-03',
		thumbnail: '/images/projects/sems/overview.png',
		tags: ['React', 'TypeScript', 'Vite', 'Zustand', 'TanStack Query', 'ECharts', 'WebSocket'],
		highlights: [
			'TanStack Query(서버 상태) + Zustand(클라이언트 상태) 분리 설계, WebSocket 기반 실시간 데이터 수신',
			'ECharts 기반 42개 층 압력 프로파일 시각화 — 데이터 샘플링·인스턴스 재사용으로 렌더링 최적화',
			'Figma 디자인 토큰 기반 UI 컴포넌트 설계, 6개 영역 실시간 대시보드 개발',
			'CSV → JSON 자동 변환 다국어 시스템, MSW 기반 Mock/Server 모드 분리로 독립 개발 환경 구축',
			'Claude Code + Figma MCP 연동으로 디자인→코드 전환 자동화, AI 생성 코드의 ECharts 메모리 누수 식별 및 dispose 로직 직접 설계',
		],
	},
	{
		slug: 'jh-solution',
		kind: 'work',
		category: 'jh',
		categoryLabel: 'JH Solution',
		company: 'JH Solution',
		title: '제이에이치솔루션 홈페이지 리뉴얼',
		summary:
			'Markdown 기반 동적 페이지 + GitHub Actions 이중 배포 파이프라인',
		durationStart: '2026-01',
		durationEnd: '2026-02',
		thumbnail: '/images/projects/jh-solution/main.png',
		tags: ['Gatsby', 'React', 'GraphQL', 'AWS S3', 'CloudFront', 'GitHub Actions', 'Docker'],
		highlights: [
			'Markdown frontmatter 기반 동적 페이지 생성 — 콘텐츠 추가 시 코드 변경 없이 페이지 자동 생성',
			'GitHub Actions 기반 dev/prod 이중 배포 파이프라인 및 CloudFront 캐시 무효화 자동화',
			'Google Forms 연동 서버리스 Contact API — 별도 백엔드 없이 문의 플로우 완결',
			'Claude Code + Figma MCP 연동으로 디자인 시안을 코드로 직접 연결, 컴포넌트 마크업·스타일 초안 생성 자동화',
		],
	},
	{
		slug: 'misumi-renewal',
		kind: 'work',
		category: 'misumi',
		categoryLabel: '한국미스미',
		company: '한국미스미',
		title: '커머스 플랫폼 React / Next.js 마이그레이션',
		summary:
			'10년된 레거시(PHP·RxJS·Twig)를 React·Next.js로 전환한 대규모 마이그레이션',
		durationStart: '2024-04',
		durationEnd: '2025-03',
		thumbnail: '/images/projects/misumi-renewal/dashboard.webp',
		tags: ['React', 'TypeScript', 'Next.js', 'Redux', 'Sass', 'Styled-components'],
		highlights: [
			'운영 중단 없이 페이지 단위 점진적 마이그레이션으로 안정적 전환 완료 (월 약 40만 UV)',
			'Lighthouse · web-vitals 기반 성능 분석 후 Lazy Load + S3+CloudFront CDN 적용 → LCP 3.5초 → 1.4초 (60% 단축)',
			'GA4 기준 이탈률 42% → 27% (15%p 감소) 달성',
			'@next/bundle-analyzer로 디바이스별 번들 분석 후 PC/Mobile 분리 타겟 빌드 구조 설계',
			'상품 비교 기능 신규 개발 — 상세 페이지 유입률 27% 증가, 구매 전환율 12% 상승 견인',
			'공통 UI 컴포넌트(Button·Checkbox·Modal 등) Props 인터페이스 기반 설계로 신규 페이지 리드타임 평균 30% 단축',
		],
		links: [
			{ label: '한국미스미 공식 홈페이지', href: 'https://kr.misumi-ec.com/' },
			{ label: '회고 블로그', href: blogPostUrl('Php,-RxJS에서-React,-TypeScript로의-대전환---이커머스-리뉴얼-실무-경험-2편') },
		],
	},
	{
		slug: 'misumi-maintenance',
		kind: 'work',
		category: 'misumi',
		categoryLabel: '한국미스미',
		company: '한국미스미',
		title: 'UI / UX 개선 및 운영',
		summary:
			'GA4 택소노미 + 히트맵 분석 기반 의사결정으로 체류·전환 지표 개선',
		durationStart: '2023-04',
		durationEnd: '2024-04',
		thumbnail: '/images/projects/misumi-maintenance/ui-tobe.webp',
		tags: ['RxJS', 'Twig', 'JavaScript', 'jQuery', 'PHP', 'GA4'],
		highlights: [
			'GA4 이벤트 택소노미 설계 및 dataLayer 기반 주요 이벤트(PV·장바구니·주문·검색) 트래킹 구현',
			'GA4 Explore를 통해 마케팅·기획팀이 직접 데이터를 조회할 수 있는 의사결정 체계 구축',
			'Click Heatmap, Scroll Depth 분석에서 CTA 가시성 부족·이탈 구간 발견 → UI 리뉴얼로 체류시간 평균 18% 증가, 이탈률 약 11% 감소',
			'외부 추천 솔루션 API 연동을 통한 페이지별 개인화 상품 추천 배너 구현 → 재방문율 15% 증가, 구매 전환율 약 8% 상승',
			'Admin 답변 회수 처리 등 운영자 도구 개선으로 CS 처리 지연 단축',
		],
	},
	{
		slug: 'naedam-homepage',
		kind: 'work',
		category: 'naedam',
		categoryLabel: '내담씨앤씨',
		company: '내담씨앤씨',
		title: '내담씨앤씨 홈페이지 리뉴얼',
		summary:
			'전체 기획·관리자 페이지·다국어까지 단독 리드한 IT 기업 홈페이지',
		durationStart: '2022-12',
		durationEnd: '2023-04',
		thumbnail: '/images/projects/naedam-homepage/main.webp',
		tags: ['Java', 'Spring Boot', 'JavaScript', 'jQuery', 'MariaDB'],
		highlights: [
			'사이트맵·정보 구조 기획 주도 — 부서별 자료 수집과 관리자 데이터 구조 설계까지 단독 진행',
			'CMS 연동 — 관리자 페이지에서 메뉴·이미지·텍스트를 동적으로 제어하는 구조 구현',
			'쿠키 기반 다국어(국/영) 전환 기능 개발',
			'스크롤 인터랙션과 반응형 UI를 적용한 IT 기업 톤의 비주얼 구현',
			'카페24 도메인 기반 무중단 배포(Root 파일 교체) 운영 환경 구성',
		],
		links: [
			{ label: '내담씨앤씨 공식 홈페이지', href: 'http://ndcc.co.kr/' },
			{ label: '회고 블로그', href: blogPostUrl('회사의-얼굴을-만드는-일---IT-기업-홈페이지-리뉴얼기') },
		],
	},
	{
		slug: 'hanwha-core',
		kind: 'work',
		category: 'hanwha',
		categoryLabel: '한화생명',
		company: '한화생명',
		title: '코어 시스템 구축 프로젝트',
		summary:
			'Kendo UI 기반 수수료 업무 화면 구현 및 ETL 기반 시스템 재구축 협업',
		durationStart: '2022-05',
		durationEnd: '2022-12',
		thumbnail: '/images/projects/hanwha-core/fee-payment.webp',
		tags: ['Java', 'JavaScript', 'Oracle', 'KendoUI'],
		highlights: [
			'수수료 확인·계산·지급 의뢰 등 업무 화면 신규 설계 및 구현',
			'JobPass(Job Scheduler) + TeraStream(ETL) 기반 시스템 전환 시 프론트 연동 담당',
			'보험 정책 변경에 따른 수수료 로직 유지보수 및 재정비 주도',
			'데이터 마이그레이션 검증 협업 — Core 시스템과 레거시 청산 과정',
		],
	},
	{
		slug: 'zipboda',
		kind: 'personal',
		category: 'personal',
		categoryLabel: '개인 프로젝트',
		company: '개인 프로젝트 · 1인 개발',
		title: '집보다 — 공공 청약 · 3D 집구경 주거 플랫폼',
		summary:
			'LH·SH 현황도를 3D로 옮겨 1인칭으로 둘러보는 주거 플랫폼 — 기획부터 디자인 시스템·웹까지 AI 코딩 에이전트와 1인 개발',
		durationStart: '2026-07',
		durationEnd: '진행중',
		thumbnail: '/images/projects/zipboda/walkthrough.webp',
		tags: ['Next.js', 'TypeScript', 'Three.js', 'React Three Fiber', 'OpenCV.js', 'Tailwind CSS', 'Vitest', 'Claude Code', 'Codex'],
		highlights: [
			'요구사항·화면·API 정의서부터 디자인 시스템 패키지 3종과 웹 21개 화면까지 기획·설계·개발 전 과정을 1인 수행',
			'LH·SH 현황도 PDF → 2D 평면 모델 → Three.js 3D 집구경(1·3인칭) 파이프라인 구축 — 9개 주택 66개 평형 카탈로그',
			'OpenCV 자동 추출 초안이 승격 기준을 통과하지 못하자 인쇄 치수선 실측 트레이싱으로 전환 — 검수 통과 20개 평형만 3D 노출',
			'Claude Code·Codex가 같은 규칙(AGENTS.md → 상황별 규칙 11종)을 읽도록 구성하고 작업 난도별 모델 선택 기준을 문서화',
			'테스트 파일 120개로 3D 노출 정책·1인칭 이동 규칙 등 회귀를 고정',
		],
		links: [
			{ label: 'GitHub · ZIPBODA', href: 'https://github.com/ZIPBODA' },
			{ label: 'zipboda-web 저장소', href: 'https://github.com/ZIPBODA/zipboda-web' },
		],
	},
];

/** 회사·고객사 업무로 수행한 프로젝트 — 회사별 필터가 걸리는 목록 */
export const workProjects = projects.filter(p => p.kind === 'work');

/** 회사 밖에서 혼자 진행한 프로젝트 — 업무 목록과 섞지 않고 별도 섹션에 둔다 */
export const personalProjects = projects.filter(p => p.kind === 'personal');
