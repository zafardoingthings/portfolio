import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title:'Zafar Ali | Senior Frontend Developer',description:'Senior Frontend Developer. React, Next.js, TypeScript and scalable accessible applications.' };
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
