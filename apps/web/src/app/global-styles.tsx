import { createGlobalStyle } from "styled-components";

const GlobalStyles = createGlobalStyle`
    :root {
        --text-display: 28px;
        --text-h1: 24px;
        --text-h2: 20px;
        --text-h3: 16px;
        --text-body: 14px;
        --text-caption: 12px;
        --space-xs: 4px;
        --space-sm: 8px;
        --space-md: 12px;
        --space-lg: 16px;
        --space-xl: 24px;
        --space-2xl: 32px;
    }

    body {
        font-family: var(--font-inter), sans-serif;
        background-color: #FAF8FF;
        font-size: var(--text-body);
    }

    h1, h2, h3, h4, h5, h6, p {
        margin: 0;
        padding: 0;
    }

    h1 {
        font-size: var(--text-h1);
        line-height: 1.2;
    }

    h2 {
        font-size: var(--text-h2);
        line-height: 1.25;
    }

    h3 {
        font-size: var(--text-h3);
        line-height: 1.35;
    }

    a {

        color: black;
        text-decoration: none;
    }
    main {

        padding-bottom: 100px;
    }
`;

export default GlobalStyles;
