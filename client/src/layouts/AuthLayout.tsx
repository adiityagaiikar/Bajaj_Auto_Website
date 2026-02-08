import { ReactNode } from 'react';
import { Link } from 'react-router-dom';

interface AuthLayoutProps {
  children: ReactNode;
  title: string;
  subtitle?: string;
}

export default function AuthLayout({ children, title, subtitle }: AuthLayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-muted/30">
      <header className="py-6 px-4 border-b bg-background">
        <div className="container flex items-center justify-between">
          <Link
            to="/"
            className="text-xl font-bold text-primary hover:text-primary/90 transition-colors"
            aria-label="Ramani Bajaj - Home"
          >
            Ramani Bajaj
          </Link>
          <nav aria-label="Auth navigation">
            <Link
              to="/login"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Sign in
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-grow flex items-center justify-center p-4 py-12">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h1 className="text-2xl font-semibold text-foreground">{title}</h1>
            {subtitle && (
              <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
            )}
          </div>
          <div className="bg-background rounded-lg border shadow-card p-6">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
