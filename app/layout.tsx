import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-plus-jakarta-sans",
});

const inter = Inter({
    subsets: ["latin"],
    weight: ["300", "400", "500", "600", "700"],
    variable: "--font-inter",
});

const siteUrl = "https://www.selectorial.com.au";
const siteTitle = "Selectorial | NSW Selective Test Practice";
const siteDescription =
    "Most trusted Selective Test prep platform. Unlimited full-length timed mock exams with detailed explanations, tracking your child’s strengths, weaknesses, and progress for measurable results.";

export const metadata: Metadata = {
    metadataBase: new URL(siteUrl),
    title: siteTitle,
    description: siteDescription,
    openGraph: {
        title: siteTitle,
        description: siteDescription,
        url: siteUrl,
        siteName: "Selectorial",
        type: "website",
        images: [
            {
                url: "/og-image.jpg",
                width: 500,
                height: 500,
                alt: "Selectorial",
            },
        ],
    },
    twitter: {
        card: "summary",
        title: siteTitle,
        description: siteDescription,
        images: ["/og-image.jpg"],
    },
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${inter.variable} ${plusJakarta.variable} font-jakarta antialiased`}
            >
                {children}
            </body>
        </html>
    );
}
