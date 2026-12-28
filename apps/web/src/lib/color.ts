const Palette = {
    black: "#131B2E",
    red: "#B70011",
    brown: "#5C403C",
    green: "#006A61",
    pink: "#FFDAD6",
    roseBrown: "#E6BDB8",
    mint: "#86F2E4",
    grey: "#DAE2FD",
    greyBlue: "#EAEDFF",
    greyDisabled: "#F2F3FF",
    white: "#FFFFFF",
    offWhite: "#FAF8FF",
} as const;

const Colors = {
    palette: Palette,
    neutral: {
        white: Palette.white,
        offWhite: Palette.offWhite,
    },
    text: {
        black: Palette.black,
        red: Palette.red,
        brown: Palette.brown,
        green: Palette.green,
    },
    border: {
        main: {
            primary: Palette.pink,
            secondary: Palette.mint,
        },
        other: {
            brown: `${Palette.roseBrown}33`,
            grey: Palette.grey,
        },
    },
    surface: {
        accent: {
            primary: Palette.red,
            secondary: Palette.mint,
        },
        light: {
            primary: Palette.pink,
            secondary: `${Palette.mint}80`,
        },
        grey: Palette.grey,
        greyBlue: Palette.greyBlue,
        greyDisabled: Palette.greyDisabled,
    },
} as const;

export default Colors;
