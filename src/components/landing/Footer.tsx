import { BarChart3, Github, Linkedin, Twitter } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container mx-auto grid grid-cols-2 gap-8 px-4 py-12 md:grid-cols-4 md:px-6">
        <div className="flex flex-col gap-2">
           <Link href="/" className="mb-2 flex items-center space-x-2">
            <BarChart3 className="h-6 w-6 text-primary" />
            <span className="font-bold sm:inline-block font-headline">Digital Balance</span>
          </Link>
          <p className='text-sm text-muted-foreground'>Master Your Digital World.</p>
        </div>
        <div className="grid gap-2">
          <h3 className="font-semibold">Product</h3>
          <Link href="/#solution" className="text-sm text-muted-foreground hover:text-foreground">Features</Link>
          <Link href="/dashboard" className="text-sm text-muted-foreground hover:text-foreground">Dashboard</Link>
        </div>
        <div className="grid gap-2">
          <h3 className="font-semibold">Company</h3>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">About Us</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Contact</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
        </div>
        <div className="grid gap-2">
          <h3 className="font-semibold">Connect</h3>
          <div className="flex space-x-4">
            <Link href="#" aria-label="Twitter"><Twitter className="h-5 w-5 text-muted-foreground hover:text-foreground" /></Link>
            <Link href="#" aria-label="LinkedIn"><Linkedin className="h-5 w-5 text-muted-foreground hover:text-foreground" /></Link>
            <Link href="#" aria-label="GitHub"><Github className="h-5 w-5 text-muted-foreground hover:text-foreground" /></Link>
          </div>
        </div>
      </div>
      <div className="border-t py-6">
        <p className="text-center text-sm text-muted-foreground">© {new Date().getFullYear()} Digital Balance. All rights reserved.</p>
      </div>
    </footer>
  );
}
