'use client';

import { useEffect } from 'react';

// These IDs are from the Vturb snippet provided by the user
const ACCOUNT_ID = '30a34537-645c-49b8-badb-c48e0095f017';
const PLAYER_ID = '6971666edd2fe7b48873e349';

export function VSLPlayer() {
  useEffect(() => {
    // Check if the script is already added to avoid duplicates
    const scriptId = `vturb-script-${PLAYER_ID}`;
    if (document.getElementById(scriptId)) {
        return;
    }

    const script = document.createElement('script');
    script.id = scriptId;
    script.src = `https://scripts.converteai.net/${ACCOUNT_ID}/players/${PLAYER_ID}/v4/player.js`;
    script.async = true;
    document.head.appendChild(script);

  }, []);

  // The Vturb script will automatically find this custom element by its ID and render the video player.
  // The container div provides the consistent styling (shadow, rounded corners).
  // The parent element in page.tsx controls the max-width.
  return (
      <div className="overflow-hidden shadow-2xl w-full bg-black rounded-lg aspect-[9/16] relative">
        {/* @ts-expect-error Vturb custom element */}
        <vturb-smartplayer id={`vid-${PLAYER_ID}`}></vturb-smartplayer>
    </div>
  );
}
