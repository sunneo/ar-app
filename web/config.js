// ttsEndpoint: Cloudflare Worker base URL that serves POST /edge-tts (see worker/). Empty = phone's built-in voice.
export const config = {
  ttsEndpoint: '',
  shortLinksBase: 'https://raw.githubusercontent.com/sunneo/ar-app/short-links/',
  onlineDictionary: true,
  idleMs: 30000,
};
