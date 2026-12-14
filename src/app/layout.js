import "./globals.css";

export const metadata = {
  title: "मेरे बिल्लू के लिए 💌",
  description: "हमारी कहानी, रिया के लिए. Open it with a smile ❤️",
};

export default function RootLayout({ children }) {
  return (
    <html lang="hi" suppressHydrationWarning>
      <body
        className={`antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
