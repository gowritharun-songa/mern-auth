import { Roboto, Poppins } from "next/font/google";
import "./globals.css";
import { AppContextProvider } from "@/context/AppContext";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Auth App",
  description: "Secure Authentication System",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className={`${roboto.variable} ${poppins.variable} antialiased`}>
        <AppContextProvider>
          <ToastContainer theme="dark" position="bottom-right" />
          {children}
        </AppContextProvider>
      </body>
    </html>
  );
}