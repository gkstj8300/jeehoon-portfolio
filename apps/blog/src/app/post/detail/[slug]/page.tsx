import { url } from '@jeehoon/utils';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import getMarkdownAllPosts from '@/entities/post/api/getMarkdownAllPosts';
import getMarkdownPost from '@/entities/post/api/getMarkdownPost';
import PostDetailPage from '@/features/postDetail/ui/PostDetailPage';

interface PostDetailProps {
	params: Promise<{ slug: string }>;
}

/** 게시글은 배포 시점에 고정되는 파일이라 모든 글을 빌드 때 미리 그린다 */
export async function generateStaticParams() {
	const { postList } = await getMarkdownAllPosts();
	return postList.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PostDetailProps): Promise<Metadata> {
	const { slug } = await params;
	const post = await getMarkdownPost(slug);

	if (!post) {
		notFound();
	}

	// 상대 주소는 루트 레이아웃의 metadataBase(블로그 도메인)를 기준으로 절대 주소가 된다
	const postPath = url.postDetail(post.slug);

	return {
		title: `${post.title} | Baakhan`,
		description: post.description,
		keywords: post.mainTag,
		alternates: { canonical: postPath },
		openGraph: {
			url: postPath,
			type: 'website',
			siteName: `${post.title} | Baakhan`,
			title: `${post.title} | Baakhan`,
			description: post.description,
			images: [
				{
					url: post.thumbnailImage,
					width: 1200,
					height: 630,
					alt: 'Baakhan',
				},
			],
		},
		twitter: {
			card: 'summary_large_image',
			title: `${post.title} | Baakhan`,
			description: post.description,
			images: [post.thumbnailImage],
			site: '@Baakhan',
		},
	}
}

export default async function PostDetail({ params }: PostDetailProps) {
	const { slug } = await params;
	const post = await getMarkdownPost(slug);

	if (!post) {
		notFound();
	}

	return <PostDetailPage {...post} />;
}
