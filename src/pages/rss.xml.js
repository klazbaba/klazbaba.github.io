import rss from '@astrojs/rss';
import { profile } from '../data/profile';
import { getPublishedPosts } from '../data/posts';

export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: `${profile.name}: Writing`,
    description: `Notes on things ${profile.name} has built.`,
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.pubDate,
      link: `/writing/${post.id}/`,
    })),
  });
}
