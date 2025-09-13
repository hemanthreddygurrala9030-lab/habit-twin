'use client';

import { useState, useRef, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { getChatbotResponse } from '@/app/actions';
import { ChatMessage } from '@/components/chatbot/ChatMessage';
import { Loader2, Send } from 'lucide-react';

const formSchema = z.object({
  message: z.string().min(1, { message: 'Message cannot be empty.' }),
});

export interface Message {
  id: string;
  text: string;
  isUser: boolean;
}

export default function ChatbotClient() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      message: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    const userMessage: Message = { id: crypto.randomUUID(), text: values.message, isUser: true };
    setMessages(prev => [...prev, userMessage]);
    form.reset();

    try {
      const response = await getChatbotResponse(values.message);
      const botMessage: Message = { id: crypto.randomUUID(), text: response, isUser: false };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: crypto.randomUUID(),
        text: 'Sorry, I encountered an error. Please try again.',
        isUser: false,
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsSubmitting(false);
    }
  }

  useEffect(() => {
    if (scrollAreaRef.current) {
      scrollAreaRef.current.scrollTo({
        top: scrollAreaRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [messages]);

  return (
    <div className="flex flex-1 flex-col p-4 md:p-6">
      <div className="flex-1 overflow-y-auto pr-4" ref={scrollAreaRef}>
        <ScrollArea className="h-full">
            <div className="space-y-4">
            {messages.length === 0 && (
              <ChatMessage
                message={{
                  id: 'initial',
                  text: 'Hello! How can I help you improve your digital balance today?',
                  isUser: false,
                }}
              />
            )}
            {messages.map(message => (
                <ChatMessage key={message.id} message={message} />
            ))}
            {isSubmitting && (
                <ChatMessage
                message={{ id: 'loading', text: '', isUser: false }}
                isLoading
                />
            )}
            </div>
        </ScrollArea>
      </div>

      <div className="mt-4 border-t pt-4">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="flex items-start space-x-2">
            <FormField
              control={form.control}
              name="message"
              render={({ field }) => (
                <FormItem className="flex-1">
                  <FormControl>
                    <Input
                      placeholder="Type your message..."
                      autoComplete="off"
                      {...field}
                      disabled={isSubmitting}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" size="icon" disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </Form>
      </div>
    </div>
  );
}
