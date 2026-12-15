import "@styles/globals.css";
import "@fontsource/lora";
import "@fontsource/poppins";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/700.css";
import "@fontsource/poppins/900.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Router from "next/router";

import { Toaster } from "react-hot-toast";
import NProgress from "nprogress";
import { useEffect, useState } from "react";
import Head from "next/head";

Router.events.on("routeChangeStart", () => NProgress.start());
Router.events.on("routeChangeComplete", () => NProgress.done());
Router.events.on("routeChangeError", () => NProgress.done());

function MyApp({ Component, pageProps }) {
  const [isDarkTheme, setDarkTheme] = useState(false);

  useEffect(() => {
    if (isDarkTheme) {
      document?.querySelector("body").classList.add("dark");
    }
    if (!isDarkTheme) {
      document?.querySelector("body").classList.remove("dark");
    }
  }, [isDarkTheme]);
  return (
    <>
      <Head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6116904596263046"
          crossOrigin="anonymous"
        />
      </Head>
      <Navbar setDarkTheme={setDarkTheme} isDarkTheme={isDarkTheme} />
      <Component {...pageProps} />
      <Footer isDarkTheme={isDarkTheme} />
      <Toaster />
    </>
  );
}

export default MyApp;
