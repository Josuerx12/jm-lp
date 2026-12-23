import { Bai_Jamjuree, Bakbak_One } from "next/font/google";

const bakbakOne = Bakbak_One({
  variable: "--title-font",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const baiJamjuree = Bai_Jamjuree({
  variable: "--general-font",
  weight: ["700", "600", "500", "400"],
  subsets: ["latin"],
  display: "swap",
});

export const fontVariables = `${bakbakOne.variable} ${baiJamjuree.variable}`;
