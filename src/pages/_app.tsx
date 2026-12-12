import { NavigationBar } from "@/components/NavigationBar";
import { LocaleProvider } from "@/contexts/LocaleContext";
import "@/styles/index.scss";
import { createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { AppProps } from "next/app";
import { Poppins } from "next/font/google";
import Head from "next/head";

const poppins = Poppins({
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
    subsets: ["latin"]
});

const theme = createTheme();

export default function MyApp({ Component, pageProps }: AppProps) {
    return (
        <>
            <style jsx global>
                {`
                    :root {
                        --font-poppins: ${poppins.style.fontFamily};
                    }
                `}
            </style>
            <Head>
                <meta charSet="utf-8" />
                <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
                <meta
                    name="viewport"
                    content="width=device-width,initial-scale=1,minimum-scale=1,maximum-scale=1,user-scalable=no"
                />
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
                <link rel="manifest" href="/manifest.webmanifest" />
            </Head>
            <ThemeProvider theme={theme}>
                <CssBaseline />
                <LocaleProvider>
                    <NavigationBar />
                    <Component {...pageProps} />
                </LocaleProvider>
            </ThemeProvider>
        </>
    );
}
