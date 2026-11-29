import CtrlBuild from '@/components/CtrlBuild';

/** Club links and handles. Fill in the blanks when the clubs confirm them. */
const CLUB_LINKS = {
  rceoUrl: 'https://www.instagram.com/rotmanceo/',
  rcigUrl: 'https://www.rotmancommerceinnovationgroup.org/',
  rcvcUrl: '',
  rcigHandle: '',
  rcvcHandle: '',
  rcigIg: '',
  rcvcIg: '',
};

export default function Page() {
  return <CtrlBuild {...CLUB_LINKS} />;
}
