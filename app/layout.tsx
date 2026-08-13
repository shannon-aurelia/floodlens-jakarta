import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"FloodLens Jakarta",description:"Explainable flood-risk intelligence for Jakarta communities.",icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
