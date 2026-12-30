import type { Metadata } from 'next';
import './fonts.css';
import './globals.css';
import './luxury.css';
import './motion.css';
import './studio-update.css';
import './mobile.css';
import BackToTop from '../components/BackToTop';
import MotionSystem from '../components/MotionSystem';
import { getSiteUrl } from '../lib/site';
const siteUrl = getSiteUrl();
export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: { default: 'Gaami Design Studio | Interior Design & Architecture', template: '%s | Gaami Design Studio' },
  description: 'A Hyderabad-based design studio creating thoughtful residential and commercial spaces through interiors and architecture.',
  ...(siteUrl ? { alternates: { canonical: '/' } } : {}),
};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body suppressHydrationWarning>{children}<MotionSystem/><BackToTop/></body></html>}




