import { Phone, ArrowLeft } from 'lucide-react';
import { Button } from '../components/Button';
import { PHONE, PHONE_HREF } from '../data/constants';

export const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-brand-blue-light via-white to-white px-4">
    <div className="text-center max-w-md">
      <p className="text-8xl font-display font-black bg-gradient-to-r from-brand-red to-brand-blue bg-clip-text text-transparent mb-4">
        404
      </p>
      <h1 className="text-2xl md:text-3xl font-display font-bold mb-3">
        Page Not Found
      </h1>
      <p className="text-ink/50 mb-8">
        Sorry, the page you're looking for doesn't exist. Head back home or give
        us a call — we're happy to help.
      </p>
      <div className="flex flex-wrap justify-center gap-3">
        <a href="/">
          <Button variant="secondary">
            <ArrowLeft className="w-5 h-5" />
            Back to Home
          </Button>
        </a>
        <a href={PHONE_HREF}>
          <Button variant="primary">
            <Phone className="w-5 h-5" />
            {PHONE}
          </Button>
        </a>
      </div>
    </div>
  </div>
);
