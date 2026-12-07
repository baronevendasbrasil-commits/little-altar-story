import { canTrack } from "./consent";

const pixelId = "935283552460260";
let installation: Promise<void> | undefined;

type MetaPixel = {
  (...args: [string, ...unknown[]]): void;
  callMethod?: (...args: [string, ...unknown[]]) => void;
  queue?: Array<[string, ...unknown[]]>;
  push?: MetaPixel;
  loaded?: boolean;
  version?: string;
};

declare global {
  interface Window {
    fbq?: MetaPixel;
    _fbq?: MetaPixel;
  }
}

async function install(): Promise<void> {
  if (!(await canTrack()) || window.fbq !== undefined) {
    return;
  }

  const fbq: MetaPixel = function (...args) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      (fbq.queue ??= []).push(args);
    }
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  window.fbq = fbq;
  window._fbq = fbq;
  fbq("init", pixelId);
  fbq("track", "PageView");

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(script);
}

export function installMetaPixel(): Promise<void> {
  installation ??= install();
  return installation;
}

export function trackMetaPageView(): void {
  window.fbq?.("track", "PageView");
}
