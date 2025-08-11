import Link from "next/link";
import "@/styles/globals.css";
import { store } from "@/store/store";
import { Provider } from "react-redux";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <Provider store={store}>
      <div style={{ margin: "0 16px" }}>
        <nav
          style={{
            padding: "16px",
            color: "#fdfafaff",
            background: "#302e2eff",
          }}
        >
          <Link href="/" style={{ marginRight: 20 }}>
            Home
          </Link>
          <Link href="/products" style={{ marginRight: 20 }}>
            Products
          </Link>
          <Link href="/todos">Todos</Link>
        </nav>
        <Component {...pageProps} />
      </div>
    </Provider>
  );
}
