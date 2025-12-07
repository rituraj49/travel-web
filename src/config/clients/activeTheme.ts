import { skyhubTheme } from "../../themes/skyhub-theme";
import { zenathTheme } from "../../themes/zenath-theme";

const themes = {
    "skyhub": skyhubTheme,
    "zenath": zenathTheme
}

const activeThemeName = import.meta.env.VITE_ACTIVE_CLIENT_ID;

export const activeTheme = themes[activeThemeName] || skyhubTheme;