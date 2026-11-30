import CtrlBuild from '@/components/CtrlBuild';

/**
 * Where every "Get notified" button goes. Paste the Google Form link here (https://forms.gle/...).
 * While it is empty, the buttons open an email to ctrlbuildto@gmail.com instead.
 */
const NOTIFY_URL = '';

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
 * `href` is the post link; `img` is an image saved under public/posts/ (4:5 portrait, like Instagram's grid).
 * A club with no posts listed shows placeholder tiles that link to its profile.
 */
type ClubPost = { href: string; img: string; alt: string };
const CLUB_POSTS: Record<'rceo' | 'rcig' | 'rcvc', ClubPost[]> = {
  rceo: [
    {
      href: 'https://www.instagram.com/p/DgVULppG_F_/',
      img: '/posts/rceo-1.webp',
      alt: 'RCEO x Chexy Acquisition and Retention Challenge: meet the team, Nov 30',
    },
    {
      href: 'https://www.instagram.com/reel/DgJOwbnxbBq/',
      img: '/posts/rceo-2.webp',
      alt: 'Chexy reel announcing the Acquisition and Retention Challenge',
    },
    {
      href: 'https://www.instagram.com/p/Df4-9ZZOJwg/',
      img: '/posts/rceo-3.webp',
      alt: 'Acquisition and Retention Challenge, $1,000 cash prize pool, Nov 30 at UTSU Student Union',
    },
  ],
  rcig: [
    {
      href: 'https://www.instagram.com/p/DgDUkB7nJGa/',
      img: '/posts/rcig-1.webp',
      alt: 'RCIG networking night rep reveal: finance reps, Nov 26 at Bar Maaya',
    },
    {
      href: 'https://www.instagram.com/p/Df-K3gRJU8U/',
      img: '/posts/rcig-2.webp',
      alt: 'RCIG networking night rep reveal: industry reps, tech and other',
    },
    {
      href: 'https://www.instagram.com/p/DgDrLOJnWki/',
      img: '/posts/rcig-3.webp',
      alt: 'RCIG networking night rep reveal: consulting reps',
    },
  ],
  rcvc: [
    {
      href: 'https://www.instagram.com/p/DfsxeI2RX-k/',
      img: '/posts/rcvc-1.webp',
      alt: 'RCVC is hiring venture research analysts for 2026-27',
    },
    { href: 'https://www.instagram.com/p/DfsI7weFT4K/', img: '/posts/rcvc-2.webp', alt: 'RCVC Meet the Investors recap' },
    { href: 'https://www.instagram.com/p/DfOIlMguwKD/', img: '/posts/rcvc-3.webp', alt: 'RCVC investors panel: meet the investors' },
  ],
};

export default function Page() {
  return <CtrlBuild {...CLUB_LINKS} posts={CLUB_POSTS} notifyUrl={NOTIFY_URL} />;
}
