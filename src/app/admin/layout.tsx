import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin | Cape Wonderland Tours",
  robots: { index: false, follow: false },
};

export default function AdminRoot({ children }: LayoutProps<"/admin">) {
  return <>{children}</>;
}
