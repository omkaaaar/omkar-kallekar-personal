import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Project Card Interaction Playground",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PlaygroundLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

