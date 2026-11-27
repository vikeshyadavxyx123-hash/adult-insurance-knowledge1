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
    height: 280,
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
  smartlinkSecondaryUrl: string;
  nativeBannerScriptUrl: string;
  nativeContainerId: string;
  zoneKeys: Record<'728x90' | '468x60' | '300x250' | '160x300' | '160x600' | '320x50', string>;
  invokeHost: string;
  showDevInspector: boolean;
  customSlotSnippets: Record<string, string>;
}

export const DEFAULT_ADSTERRA_CONFIG: AdsterraConfig = {
  popunderScriptUrl: 'https://ahuramazda.org/1/37fdaf5ed4d7c5cba2a9aa530eeaf9b2',
  socialBarScriptUrl: 'https://brijmohan.org/14/c28683a4f3b3abbcf7a41636cfad0c0f',
  smartlinkUrl: 'https://asiaso.org/4/7ce71d793c66c78f1eabbcd73b6be986',
  smartlinkSecondaryUrl: 'https://asiaso.org/4/336a02732f107b52ac59167f6ab3ac47',
  nativeBannerScriptUrl: 'https://brijmohan.org/21/b2efca27fa3881b1d3a450d090959984',
  nativeContainerId: 'container-b2efca27fa3881b1d3a450d090959984',
  invokeHost: 'brijmohan.org/22',
  zoneKeys: {
    '728x90': '9051b8153b47d9f27dde7b2d598b657e',
    '468x60': 'cc84533fa32368d77c9d6b3d5922df58',
    '300x250': 'bda1c0cdf0c347ce340f8b481f1fa4fd',
    '160x300': '565d67d5615373eae68657a287270bb3',
    '160x600': 'f11fd4d9122cbe29aac0d9ba99fca492',
    '320x50': '7fd8ef1d39edb54d87ada0bb7a59f126',
  },
  showDevInspector: true,
  customSlotSnippets: {},
};

/**
 * Generates an isolated Adsterra iframe srcDoc payload for standard display banner keys.
 */
export function buildAdsterraBannerSrcDoc(
  key: string,
  width: number,
  height: number,
  invokeHost: string
): string {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
  const cleanHost = invokeHost
    .replace(/^https?:\/\//i, '')
    .replace(/\/+$/, '')
    .replace(/[^a-zA-Z0-9./_-]/g, '');
  const scriptSrc = cleanHost.includes('/')
    ? `https://${cleanHost}/${safeKey}`
    : `https://${cleanHost}/${safeKey}/invoke.js`;

  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <base target="_blank" />
    <style>
      html, body { margin: 0; padding: 0; overflow: hidden; width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; background: transparent; }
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
    <script data-cfasync="false" type="text/javascript" src="${scriptSrc}"></script>
  </body>
</html>`;
}

/**
 * Generates an isolated Adsterra iframe document payload for Native Banner units
 * so multiple Native Banner slots on the same page can safely use the same container ID.
 */
export function buildAdsterraNativeSrcDoc(
  scriptUrl: string,
  containerId: string
): string {
  const safeContainerId = containerId.replace(/[^a-zA-Z0-9_-]/g, '');
  const safeScriptUrl = scriptUrl.trim();
  return `<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <base target="_blank" />
    <style>
      html, body { margin: 0; padding: 0; background: transparent; font-family: system-ui, -apple-system, sans-serif; }
    </style>
  </head>
  <body>
    <script async fetchpriority="high" data-cfasync="false" src="${safeScriptUrl}"></script>
    <div id="${safeContainerId}"></div>
  </body>
</html>`;
}
