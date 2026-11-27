export type AdFormat =
  | '728x90'
  | '468x60'
  | '300x250'
  | '160x300'
  | '160x600'
  | '320x50'
  | 'native'
  | 'smartlink'
  | 'popunder'
  | 'social-bar';

export interface AdFormatSpec {
  format: AdFormat;
  label: string;
  width: number;
  height: number;
  description: string;
  adsterraType: string;
}

export const AD_FORMAT_SPECS: Record<AdFormat, AdFormatSpec> = {
  '728x90': {
    format: '728x90',
    label: 'Leaderboard Banner',
    width: 728,
    height: 90,
    description: 'Desktop wide display placement (responsive downscale on mobile viewports)',
    adsterraType: 'Banner 728x90',
  },
  '468x60': {
    format: '468x60',
    label: 'Standard Banner',
    width: 468,
    height: 60,
    description: 'Mid-column horizontal display unit between editorial subsections',
    adsterraType: 'Banner 468x60',
  },
  '300x250': {
    format: '300x250',
    label: 'Medium Rectangle',
    width: 300,
    height: 250,
    description: 'High-visibility rectangular unit for sidebars and inline article breaks',
    adsterraType: 'Banner 300x250',
  },
  '160x300': {
    format: '160x300',
    label: 'Small Skyscraper',
    width: 160,
    height: 300,
    description: 'Compact vertical sidebar placement for left and right editorial rails',
    adsterraType: 'Banner 160x300',
  },
  '160x600': {
    format: '160x600',
    label: 'Wide Skyscraper',
    width: 160,
    height: 600,
    description: 'Tall sticky or stacked vertical sidebar unit for long-form reading depth',
    adsterraType: 'Banner 160x600',
  },
  '320x50': {
    format: '320x50',
    label: 'Mobile Leaderboard',
    width: 320,
    height: 50,
    description: 'Compact mobile-optimized horizontal banner strip',
    adsterraType: 'Banner 320x50',
  },
  native: {
    format: 'native',
    label: 'Native Banner Grid',
    width: 728,
    height: 220,
    description: 'Multi-card editorial native widget matching page typography',
    adsterraType: 'Native Banner',
  },
  smartlink: {
    format: 'smartlink',
    label: 'Smartlink CTA / Text Unit',
    width: 728,
    height: 76,
    description: 'Direct conversion URL integrated into editorial callouts and resource links',
    adsterraType: 'Direct Smartlink',
  },
  popunder: {
    format: 'popunder',
    label: 'Global Popunder Trigger',
    width: 0,
    height: 0,
    description: 'Page-wide <head> trigger script executed on initial user interaction',
    adsterraType: 'Popunder',
  },
  'social-bar': {
    format: 'social-bar',
    label: 'Floating Social Bar',
    width: 300,
    height: 56,
    description: 'Global floating notification bar injected before closing </body>',
    adsterraType: 'Social Bar',
  },
};

export interface AdsterraConfig {
  popunderScriptUrl: string;
  socialBarScriptUrl: string;
  smartlinkUrl: string;
  nativeBannerScriptUrl: string;
  nativeContainerId: string;
  zoneKeys: Record<'728x90' | '468x60' | '300x250' | '160x300' | '160x600' | '320x50', string>;
  invokeHost: string;
  showDevInspector: boolean;
  customSlotSnippets: Record<string, string>;
}

export const DEFAULT_ADSTERRA_CONFIG: AdsterraConfig = {
  // Replace these empty/placeholder values with your live Adsterra publisher tags
  popunderScriptUrl: '',
  socialBarScriptUrl: '',
  smartlinkUrl: '#adsterra-smartlink-configured-in-panel',
  nativeBannerScriptUrl: '',
  nativeContainerId: 'container-adsterra-native-placeholder',
  invokeHost: 'www.highperformanceformat.com',
  zoneKeys: {
    '728x90': '',
    '468x60': '',
    '300x250': '',
    '160x300': '',
    '160x600': '',
    '320x50': '',
  },
  showDevInspector: true,
  customSlotSnippets: {},
};

/**
 * Generates an Adsterra iframe srcDoc payload for standard display banner keys.
 * When a publisher enters a valid Adsterra key for a zone size, this builds the
 * standard atOptions + invoke.js snippet inside an isolated iframe.
 */
export function buildAdsterraBannerSrcDoc(
  key: string,
  width: number,
  height: number,
  invokeHost: string
): string {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
  const safeHost = invokeHost.replace(/[^a-zA-Z0-9.-]/g, '');
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; display: flex; align-items: center; justify-content: center; background: transparent; }
    </style>
  </head>
  <body>
    <script type="text/javascript">
      atOptions = {
        'key' : '${safeKey}',
        'format' : 'iframe',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    </script>
    <script type="text/javascript" src="https://${safeHost}/${safeKey}/invoke.js"></script>
  </body>
</html>`;
}
