import { montserrat } from './ui/fonts';
import './ui/global.css'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${montserrat.className} antialiased`}>
        <h1>Separación del Layout</h1>
        <div style={{ border: '1px solid #000'}}>
          ESTO ES PARTE DEL LAYOUT
          {children}
          <footer className='py-10 flex justify-center items-center'>
            Hecho con amor por Vercel.
          </footer>
        </div>
      </body>
    </html>
  );
}
