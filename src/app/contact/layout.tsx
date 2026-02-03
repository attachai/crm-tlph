import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ติดต่อเรา",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
