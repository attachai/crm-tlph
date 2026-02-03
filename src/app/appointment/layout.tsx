import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ทำนัดหมาย",
};

export default function AppointmentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
