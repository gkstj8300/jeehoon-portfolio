'use client';

import React from 'react';

/**
 * 페이지에서 난 오류를 보여 준다. 이 화면은 루트 레이아웃 안에 그려지고 레이아웃이 이미 <html>·<body>를 그리므로,
 * 여기서는 내용만 그린다(<html>을 다시 그리면 문서 안에 <html>이 중첩된다).
 */
export default function RootError({
	error,
	reset,
}: {
	error: Error;
	reset: () => void;
}) {
	return (
		<div style={{ padding: 24 }}>
			<h1>문제가 발생했습니다.</h1>
			<p>{error?.message}</p>
			<button onClick={() => reset()}>다시 시도</button>
		</div>
	);
}
