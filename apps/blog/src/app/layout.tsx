import "@jeehoon/theme";
import { Layout, Infra, pretendard } from '@jeehoon/ui';
import { FALLBACK_THEME, url } from '@jeehoon/utils';
import type { Metadata } from 'next';
import StandardLayout from '@/shared/ui/layouts/StandardLayout';
import '@/styles/globals.scss';

export const metadata: Metadata = {
	// canonical·og:url 같은 상대 주소가 이 도메인 기준의 절대 주소가 된다
	metadataBase: new URL(url.blog),
	title: '박지훈 기술 블로그',
	description:
		'프론트엔드 개발과 관련된 최신 기술, 개발 경험, 문제 해결 과정을 공유합니다.',
	openGraph: {
		url: 'https://blog.baakhan.com/',
		siteName: 'baakhan-blog',
		locale: 'ko',
		type: 'website',
	},
	icons: { icon: '/favicon.ico' },
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const gaId = process.env.GTM_ID;

	// 서버는 쿠키를 읽지 않고 항상 기본 테마로 그린다 — cookies()를 부르면 모든 페이지가 요청마다 렌더링되어 정적 생성이 꺼진다.
	// 실제 테마(저장된 테마, 없으면 OS 설정)는 <head>의 ThemeScript가 화면을 그리기 전에 적용한다
	return (
		<html lang="ko" data-theme={FALLBACK_THEME} suppressHydrationWarning>
			<head>
				<Infra.ThemeScript />
			</head>
			<body className={pretendard.variable}>
				<Layout.Blob />
				<StandardLayout>{children}</StandardLayout>
				{gaId ? <Infra.GoogleAnalytics gaId={gaId} /> : null}
			</body>
		</html>
	);
}
