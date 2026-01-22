import type { Metadata } from 'next';
import Script from 'next/script';
import { Toaster } from "@/components/ui/toaster"
import './globals.css';
import { ThemeProvider } from '@/components/theme-provider';
import { FacebookPixel } from '@/components/analytics/facebook-pixel';

export const metadata: Metadata = {
  title: 'Night Guardian | Transforme noites de caos em momentos de paz',
  description: 'O guia da Rotina 3-3-3 para mães exaustas que buscam alívio e previsibilidade.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Alegreya:ital,wght@0,400..900;1,400..900&family=Belleza&display=swap" rel="stylesheet" />

        {/* Vturb pre-connect and pre-load */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(i,n){i._plt=i._plt||(n&&n.timeOrigin?n.timeOrigin+n.now():Date.now())}(window,performance);`,
          }}
        />
        <link rel="preload" href="https://scripts.converteai.net/30a34537-645c-49b8-badb-c48e0095f017/players/6971666edd2fe7b48873e349/v4/player.js" as="script" />
        <link rel="preload" href="https://scripts.converteai.net/lib/js/smartplayer-wc/v4/smartplayer.js" as="script" />
        <link rel="preload" href="https://cdn.converteai.net/30a34537-645c-49b8-badb-c48e0095f017/69716664521058214cae8fa5/main.m3u8" as="fetch" />
        <link rel="dns-prefetch" href="https://cdn.converteai.net" />
        <link rel="dns-prefetch" href="https://scripts.converteai.net" />
        <link rel="dns-prefetch" href="https://images.converteai.net" />
        <link rel="dns-prefetch" href="https://api.vturb.com.br" />
      </head>
      <body className="font-body antialiased">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
        <FacebookPixel />
        <Script
            src="https://cdn.utmify.com.br/scripts/utms/latest.js"
            data-utmify-prevent-xcod-sck
            data-utmify-prevent-subids
            strategy="afterInteractive"
        />
        <Script id="back-redirect" strategy="afterInteractive">
          {`
            // ALTERE O LINK PARA A PÁGINA QUE QUISER MOSTRAR QUANDO O USUÁRIO TENTAR SAIR
            const link = 'https://meubackredirect.com.br';

            function setBackRedirect(url) {
              let urlBackRedirect = url;
              urlBackRedirect = urlBackRedirect.trim() +
                (urlBackRedirect.indexOf('?') > 0 ? '&' : '?') +
                document.location.search.replace('?', '').toString();

              history.pushState({}, '', location.href);
              history.pushState({}, '', location.href);
              history.pushState({}, '', location.href);

              window.addEventListener('popstate', () => {
                console.log('onpopstate', urlBackRedirect);
                setTimeout(() => {
                  location.href = urlBackRedirect;
                }, 1);
              });
            }

            setBackRedirect(link);
          `}
        </Script>
      </body>
    </html>
  );
}
