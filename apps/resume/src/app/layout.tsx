import "@jeehoon/theme";
import { Infra, pretendard } from '@jeehoon/ui';
import { FALLBACK_THEME } from '@jeehoon/utils';
import type { Metadata } from 'next';
import StandardLayout from '@/shared/layouts/StandardLayout';
import '@/styles/globals.scss';

export const metadata: Metadata = {
	title: '박지훈 이력서 | FE 박지훈',
	description:
		'프론트엔드 개발자 박지훈 이력서 | 지금까지의 이력을 보려드립니다.',
	openGraph: {
		url: 'https://resume.baakhan.com/',
		siteName: 'baakhan-resume',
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
        <StandardLayout>{children}</StandardLayout>
				{gaId ? <Infra.GoogleAnalytics gaId={gaId} /> : null}
			</body>
		</html>
	);
}
