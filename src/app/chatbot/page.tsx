import ChatbotClient from './client';
import { DashboardHeader } from '@/components/dashboard/DashboardHeader';
import { FloatingChatButton } from '@/components/dashboard/FloatingChatButton';

export default function ChatbotPage() {
  return (
    <div className="flex h-screen w-full flex-col bg-gradient-to-br from-primary/30 via-accent/30 to-secondary">
      <DashboardHeader />
      <main className="flex flex-1 flex-col overflow-hidden">
        <ChatbotClient />
      </main>
      <FloatingChatButton />
    </div>
  );
}
