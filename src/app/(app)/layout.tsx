import { Geist, Geist_Mono } from "next/font/google";
import { cookies } from "next/headers"; 
import { redirect } from "next/navigation";
import {jwtDecode} from 'jwt-decode'
// import UserProvider from "../components/UserProvider";
import Providers from "../store/Providers";
import TokenIntialization from "../components/TokenInitialization";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default async function RootLayout({children}: Readonly<{children: React.ReactNode}>){
  const cookieStore = await cookies();
  const token = cookieStore.get("token");

  console.log("User token:", token?.value);

  if (!token) {
    redirect("/auth/login");
  }

  const DecodedToken=jwtDecode(token?.value);
  console.log("DecodedToken", DecodedToken);

  
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Providers>
        <TokenIntialization token={DecodedToken}>{children}</TokenIntialization>
        </Providers>
      </body>
    </html>
  );
}
