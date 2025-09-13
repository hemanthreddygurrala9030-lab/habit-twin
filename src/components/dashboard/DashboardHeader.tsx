import Link from 'next/link';
import { BarChart3, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      <Link href="/" className="flex items-center gap-2 font-semibold">
        <BarChart3 className="h-6 w-6 text-primary" />
        <span className="font-headline">Digital Balance</span>
      </Link>
      <nav className="ml-auto flex items-center gap-4">
        <Button asChild variant="ghost" size="sm">
          <Link href="/dashboard">Dashboard</Link>
        </Button>
        <Button asChild variant="ghost" size="sm">
          <Link href="/chatbot">
            <Bot className="mr-2 h-4 w-4" />
            Chatbot
          </Link>
        </Button>
      </nav>
    </header>
  );
}
