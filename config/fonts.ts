import { Bricolage_Grotesque as BricolageGrotesque } from "next/font/google";
import { Lato } from "next/font/google";
import { Syne } from "next/font/google";

export const fontDisplay = BricolageGrotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["500", "600", "700"],
});

export const fontBody = Lato({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "700"],
  style: ["normal", "italic"],
});

export const fontFunky = Syne({
  subsets: ["latin"],
  variable: "--font-funky",
  display: "swap",
  weight: ["700", "800"],
});

export const fontSans = fontBody;
export const fontMono = fontBody;
