import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { NavMenu } from "@/components/web/navigation";

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if ((await auth()).sessionClaims?.metadata.onboardingComplete === true) {
    redirect("/");
  }

  return (
    <section className="min-w-4xl mx-auto p-4">
      {children}
    </section>
  );
}
