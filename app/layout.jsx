import { Caveat, Fraunces, Karla } from 'next/font/google';
import { config } from '../config';
import { Defs } from '../components/Svg';
import './globals.css';

const caveat = Caveat({ subsets: ['latin'], weight: ['500', '700'], variable: '--font-caveat', display: 'swap' });
const fraunces = Fraunces({ subsets: ['latin'], weight: ['500', '700'], style: ['normal', 'italic'], variable: '--font-fraunces', display: 'swap' });
const karla = Karla({ subsets: ['latin'], weight: ['400', '500', '700'], variable: '--font-karla', display: 'swap' });

export const metadata = {
  title: `Walimatul Urus ${config.couple.bride} & ${config.couple.groom}`,
  description: 'Jemputan ke majlis perkahwinan kami.',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#3a2a1c',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ms" className={`${caveat.variable} ${fraunces.variable} ${karla.variable}`}>
      <body>
        <Defs />
        {children}
      </body>
    </html>
  );
}
