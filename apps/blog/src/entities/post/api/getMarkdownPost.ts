import { getPostsInFolderOrder } from './getMarkdownAllPosts';
import { PostType } from '@/shared/types/slug';

/**
 * 파일을 하나씩 다시 읽지 않고, 파싱해 둔 목록에서 슬러그로 찾는다.
 * 같은 슬러그가 여럿이면 지금까지처럼 폴더 순서에서 먼저 나오는 글을 고른다.
 * 없는 슬러그면 null을 돌려준다 — 404로 응답할지는 부르는 쪽(페이지)이 정한다.
 */
const getMarkdownPost = async (slug: string): Promise<PostType | null> => {
	const decodingSlug = decodeURIComponent(slug);
	const post = getPostsInFolderOrder().find(({ slug: postSlug }) => postSlug === decodingSlug);

	return post ?? null;
};

export default getMarkdownPost;
