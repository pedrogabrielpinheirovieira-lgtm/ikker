'use client';

import { useEffect } from 'react';
import { Card } from '../ui/card';

// ADICIONE SEU SCRIPT DA VTURB AQUI
const VTURB_SCRIPT_ID = 'SEU_ID_DA_VTURB_AQUI';

export function VSLPlayer() {
  useEffect(() => {
    const script = document.createElement('script');
    script.src = `https://scripts.vturbo.com.br/${VTURB_SCRIPT_ID}.js`;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Limpa o script se o componente for desmontado
      document.body.removeChild(script);
    };
  }, []);

  return (
    <Card className="overflow-hidden shadow-2xl w-full max-w-sm mx-auto">
      <div className="aspect-[9/16] relative bg-black">
        <div id={`vstr_${VTURB_SCRIPT_ID}`}></div>
      </div>
    </Card>
  );
}
