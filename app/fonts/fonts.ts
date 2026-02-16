import localFont from "next/font/local"

export const cabinetFont = localFont({
  src: [
    {
      path: "../fonts/cabinet-grotesk/CabinetGrotesk-Regular.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../fonts/cabinet-grotesk/CabinetGrotesk-Medium.woff2",
      weight: "500",
      style: "normal"
    },
    {
      path: "../fonts/cabinet-grotesk/CabinetGrotesk-Bold.woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-cabinet",
  display: "swap"
})

export const satoshiFont = localFont({
  src: [
    {
      path: "../fonts/satoshi/Satoshi-Light.woff2",
      weight: "300",
      style: "normal"
    },
    {
      path: "../fonts/satoshi/Satoshi-Regular.woff2",
      weight: "400",
      style: "normal"
    },
    {
      path: "../fonts/satoshi/Satoshi-Medium.woff2",
      weight: "500",
      style: "normal"
    },
    {
      path: "../fonts/satoshi/Satoshi-Bold.woff2",
      weight: "700",
      style: "normal"
    }
  ],
  variable: "--font-satoshi",
  display: "swap"
})
