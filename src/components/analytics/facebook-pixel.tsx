'use client'

import Script from 'next/script'

// SUBSTITUA 'YOUR_PIXEL_ID_HERE' PELO SEU ID REAL DO PIXEL DO FACEBOOK
const FACEBOOK_PIXEL_ID = 'YOUR_PIXEL_ID_HERE' 

declare global {
  interface Window {
    fbq: (...args: any[]) => void;
  }
}

export function FacebookPixel() {
    if(!FACEBOOK_PIXEL_ID || FACEBOOK_PIXEL_ID === 'YOUR_PIXEL_ID_HERE') {
        console.warn('O ID do Pixel do Facebook não foi definido. O rastreamento está desativado.');
        return null;
    }

    return (
        <>
            <Script id="fb-pixel" strategy="afterInteractive">
                {`
                !function(f,b,e,v,n,t,s)
                {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
                n.callMethod.apply(n,arguments):n.queue.push(arguments)};
                if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
                n.queue=[];t=b.createElement(e);t.async=!0;
                t.src=v;s=b.getElementsByTagName(e)[0];
                s.parentNode.insertBefore(t,s)}(window, document,'script',
                'https://connect.facebook.net/en_US/fbevents.js');
                fbq('init', '${FACEBOOK_PIXEL_ID}');
                fbq('track', 'PageView');
                `}
            </Script>
            <noscript>
                <img
                height="1"
                width="1"
                style={{ display: 'none' }}
                src={`https://www.facebook.com/tr?id=${FACEBOOK_PIXEL_ID}&ev=PageView&noscript=1`}
                />
            </noscript>
        </>
    )
}
