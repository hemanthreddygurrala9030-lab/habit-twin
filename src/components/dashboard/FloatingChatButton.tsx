import { Bot } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

export function FloatingChatButton() {
  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            asChild
            size="icon"
            className="fixed bottom-8 right-8 h-14 w-14 rounded-full shadow-lg"
          >
            <Link href="/chatbot">
              <Bot className="h-7 w-7" />
              <span className="sr-only">Open Chatbot</span>
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Chat with your AI assistant</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
