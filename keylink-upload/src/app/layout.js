import Layout from "@/components/Layout";
import "./globals.css";

export const metadata = {
  title: "KeyLink | Nonprofit Hub",
  description: "The modern hub for nonprofits and skilled volunteers. Find causes, donate, and join the community.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Layout>
          {children}
        </Layout>
      </body>
    </html>
  );
}
