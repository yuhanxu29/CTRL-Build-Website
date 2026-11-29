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

export default function Page() {
  return <CtrlBuild {...CLUB_LINKS} />;
}
