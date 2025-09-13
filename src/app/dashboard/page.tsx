import DashboardClient from "./client";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { FloatingChatButton } from "@/components/dashboard/FloatingChatButton";

export default function DashboardPage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-gradient-to-br from-primary/30 via-accent/30 to-secondary">
      <DashboardHeader />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <DashboardClient />
      </main>
      <FloatingChatButton />
    </div>
  );
}
