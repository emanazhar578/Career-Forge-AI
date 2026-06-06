
import "./globals.css";

export const metadata = {
  title: "CareerForge AI",
  description: "AI-powered Career Development Platform",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        {/* Safe meta tags */}
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      
      <body
        style={{
          margin: 0,
          padding: 0,
          background: "#0B0F17",
          color: "#ffffff",
          fontFamily: "system-ui, -apple-system, Segoe UI, Roboto, Arial",
          minHeight: "100vh",
          overflowX: "hidden",
        }}
      >
        {children}
      </body>
    </html>
  );
}