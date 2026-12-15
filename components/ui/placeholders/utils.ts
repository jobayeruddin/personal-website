import captionsData from "@/content/placeholder-captions.json";

const FALLBACK_CAPTIONS = [
  "Pixels arriving soon",
  "Still being polished",
  "Screenshot shy",
  "Warming up the shutter",
  "Almost camera-ready",
];

const FUNKY_WORDS = [
  "SOON",
  "COOKING",
  "WIP",
  "STAY TUNED",
  "LOADING",
  "BREWING",
  "MARINATING",
  "IN PROGRESS",
];

const PICSUM_RE = /picsum\.photos/;

export function hashString(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = ((h << 5) - h + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function getSeedFromLabel(label: string, index?: number): number {
  if (index !== undefined) {
    // Combine label hash with index for deterministic but varied results
    return hashString(label) + index * 1234577;
  }
  return hashString(label);
}

export function pickHue(seed: number): number {
  return seed % 360;
}

export function pickNumber(seed: number, max: number = 99): number {
  return (seed % max) + 1;
}

export function pickFunkyWord(seed: number): string {
  return FUNKY_WORDS[seed % FUNKY_WORDS.length];
}

const captions: string[] = Array.isArray(captionsData.captions) && captionsData.captions.length > 0
  ? captionsData.captions
  : FALLBACK_CAPTIONS;

export function pickCaption(seed: number): string {
  return captions[seed % captions.length];
}

export function isPicsum(src?: string): boolean {
  return src ? PICSUM_RE.test(src) : false;
}

export function shouldUsePlaceholder(src?: string): boolean {
  return !src || isPicsum(src);
}