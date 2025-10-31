// index.js
export function infinityDetectBrowser(uaString) {
  const ua = uaString || (typeof navigator !== "undefined" ? navigator.userAgent : "");
  const data = {
    browser: "Unknown",
    version: "Unknown",
    os: "Unknown",
    engine: "Unknown",
    device: "Desktop",
    isMobile: false,
    isBot: false,
    isHeadless: false,
  };

  // --- BOT & HEADLESS DETECTION ---
  const botPatterns = [
    /bot/i,
    /crawler/i,
    /spider/i,
    /crawling/i,
    /slurp/i,
    /bingpreview/i,
    /duckduckbot/i,
    /baiduspider/i,
    /yandexbot/i,
    /sogou/i,
    /exabot/i,
    /facebot/i,
    /ia_archiver/i,
    /mj12bot/i,
    /semrushbot/i,
    /ahrefsbot/i,
    /petalbot/i,
    /twitterbot/i,
    /linkedinbot/i,
    /embedly/i,
    /quora link preview/i,
    /discordbot/i,
    /whatsapp/i,
    /telegrambot/i,
    /slackbot/i,
    /meta-externalagent/i,
    /pinterestbot/i,
  ];

  const headlessPatterns = [
    /headlesschrome/i,
    /puppeteer/i,
    /playwright/i,
    /cypress/i,
    /phantomjs/i,
    /ghostdriver/i,
    /selenium/i,
    /wdio/i,
    /nightwatch/i,
  ];

  if (botPatterns.some((pattern) => pattern.test(ua))) {
    data.isBot = true;
    data.device = "Bot";
  }

  if (headlessPatterns.some((pattern) => pattern.test(ua))) {
    data.isHeadless = true;
    data.device = "Headless";
  }

  if (data.isBot || data.isHeadless) {
    return data;
  }

  // --- BROWSER DETECTION ---
  if (/chrome|crios|crmo/i.test(ua)) data.browser = "Chrome";
  else if (/firefox|fxios/i.test(ua)) data.browser = "Firefox";
  else if (/safari/i.test(ua)) data.browser = "Safari";
  else if (/edg/i.test(ua)) data.browser = "Edge";
  else if (/opr|opera/i.test(ua)) data.browser = "Opera";
  else if (/msie|trident/i.test(ua)) data.browser = "Internet Explorer";

  // --- VERSION DETECTION ---
  const versionMatch = ua.match(/(chrome|crios|firefox|safari|edg|opr|version)\/([\d.]+)/i);
  if (versionMatch) data.version = versionMatch[2];

  // --- OS DETECTION ---
  if (/windows nt 10/i.test(ua)) data.os = "Windows 10";
  else if (/windows nt 6.3/i.test(ua)) data.os = "Windows 8.1";
  else if (/windows nt 6.2/i.test(ua)) data.os = "Windows 8";
  else if (/windows nt 6.1/i.test(ua)) data.os = "Windows 7";
  else if (/macintosh|mac os x/i.test(ua)) data.os = "macOS";
  else if (/android/i.test(ua)) data.os = "Android";
  else if (/iphone|ipad|ipod/i.test(ua)) data.os = "iOS";
  else if (/linux/i.test(ua)) data.os = "Linux";

  // --- ENGINE DETECTION ---
  if (/applewebkit/i.test(ua)) data.engine = "WebKit";
  if (/gecko/i.test(ua) && !/like gecko/i.test(ua)) data.engine = "Gecko";
  if (/blink/i.test(ua)) data.engine = "Blink";

  // --- DEVICE TYPE ---
  if (/mobile/i.test(ua)) {
    data.device = "Mobile";
    data.isMobile = true;
  } else if (/tablet/i.test(ua)) {
    data.device = "Tablet";
    data.isMobile = true;
  }

  return data;
}