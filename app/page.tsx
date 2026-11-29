import CtrlBuild from '@/components/CtrlBuild';

/** Club links and Instagram handles. */
const CLUB_LINKS = {
  rceoUrl: 'https://www.instagram.com/rotmanceo/',
  rcigUrl: 'https://www.rotmancommerceinnovationgroup.org/',
  rcvcUrl: 'https://www.instagram.com/rcvcuoft/',
  rcigHandle: '@rc.ig',
  rcvcHandle: '@rcvcuoft',
  rcigIg: 'https://www.instagram.com/rc.ig/',
  rcvcIg: 'https://www.instagram.com/rcvcuoft/',
};

/**
 * Instagram posts shown in each club's panel, newest first, up to three per club.
 * `href` is the post link; `img` is an image saved under public/posts/ (for example '/posts/rceo-1.jpg').
 * A club with no posts listed shows placeholder tiles that link to its profile.
 */
type ClubPost = { href: string; img: string; alt: string };
const CLUB_POSTS: Record<'rceo' | 'rcig' | 'rcvc', ClubPost[]> = {
  rceo: [],
  rcig: [],
  rcvc: [],
};

export default function Page() {
  return <CtrlBuild {...CLUB_LINKS} posts={CLUB_POSTS} />;
}
