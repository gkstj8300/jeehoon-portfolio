import "@jeehoon/theme";
import { Infra, pretendard } from '@jeehoon/ui';
import { FALLBACK_THEME } from '@jeehoon/utils';
import type { Metadata } from 'next';
import StandardLayout from '@/shared/layouts/StandardLayout';
import LenisProvider from '@/shared/providers/LenisProvider';
import '@/styles/globals.scss';

export const metadata: Metadata = {
	title: '박지훈 | Frontend Engineer Portfolio',
	description:
		'사용자 중심으로 사고하는 3년차 프론트엔드 개발자 박지훈의 포트폴리오입니다. 성능 최적화와 UX 개선으로 비즈니스 가치를 만듭니다.',
	openGraph: {
		url: 'https://www.baakhan.com/',
		siteName: 'baakhan',
		title: '박지훈 | Frontend Engineer Portfolio',
		description:
			'사용자 중심으로 사고하는 3년차 프론트엔드 개발자 박지훈의 포트폴리오입니다.',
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
				<LenisProvider>
					<StandardLayout>{children}</StandardLayout>
				</LenisProvider>
				{gaId ? <Infra.GoogleAnalytics gaId={gaId} /> : null}
			</body>
		</html>
	);
}
