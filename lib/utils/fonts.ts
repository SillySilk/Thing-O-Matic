import { FontFamily, FontWeight, FONT_WEIGHTS } from "../types/video-config";

// Import font loaders from @remotion/google-fonts
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadRoboto } from "@remotion/google-fonts/Roboto";
import { loadFont as loadPoppins } from "@remotion/google-fonts/Poppins";
import { loadFont as loadMontserrat } from "@remotion/google-fonts/Montserrat";
import { loadFont as loadPlayfairDisplay } from "@remotion/google-fonts/PlayfairDisplay";
import { loadFont as loadBebasNeue } from "@remotion/google-fonts/BebasNeue";
import { loadFont as loadOswald } from "@remotion/google-fonts/Oswald";
import { loadFont as loadRaleway } from "@remotion/google-fonts/Raleway";
import { loadFont as loadLato } from "@remotion/google-fonts/Lato";
import { loadFont as loadOpenSans } from "@remotion/google-fonts/OpenSans";

// Type for font loader function return
type FontLoaderResult = { fontFamily: string };

// Type for a generic font loader function
type FontLoaderFn = () => FontLoaderResult;

// Font loader map with explicit typing
const fontLoaders: Record<FontFamily, FontLoaderFn> = {
  "Inter": loadInter as FontLoaderFn,
  "Roboto": loadRoboto as FontLoaderFn,
  "Poppins": loadPoppins as FontLoaderFn,
  "Montserrat": loadMontserrat as FontLoaderFn,
  "Playfair Display": loadPlayfairDisplay as FontLoaderFn,
  "Bebas Neue": loadBebasNeue as FontLoaderFn,
  "Oswald": loadOswald as FontLoaderFn,
  "Raleway": loadRaleway as FontLoaderFn,
  "Lato": loadLato as FontLoaderFn,
  "Open Sans": loadOpenSans as FontLoaderFn,
};

/**
 * Get font info for a given font family and weight
 */
export function getFontInfo(fontFamily: FontFamily, fontWeight: FontWeight) {
  const loader = fontLoaders[fontFamily];
  const weightValue = FONT_WEIGHTS[fontWeight];

  // Load font with appropriate weights
  const fontInfo = loader();

  return {
    fontFamily: fontInfo.fontFamily,
    fontWeight: weightValue,
  };
}

/**
 * Get font family string for use in CSS
 */
export function getFontFamily(fontFamily: FontFamily): string {
  const loader = fontLoaders[fontFamily];
  const fontInfo = loader();
  return fontInfo.fontFamily;
}
