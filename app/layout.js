import './globals.css';

export const metadata = {
  title: "Hayden's Weiner",
  description: 'The Legendary Good Boy Gallery',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}