import type { FC } from 'react';

const Footer: FC = () => {
  return (
    <footer className="bg-card text-card-foreground py-6 px-4 md:px-6 border-t">
      <div className="container mx-auto text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} OrangeX Universe. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
