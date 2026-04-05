import React, { useState } from 'react';
import { LeadForm } from './LeadForm';

interface CTAButtonProps {
  className?: string;
  text?: string;
  source?: string;
}

export const CTAButton = ({ 
  className = "", 
  text = "CLAIM 1-DAY FREE PASS",
  source = "Scroll CTA"
}: CTAButtonProps) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className={`btn-primary ${className}`}
      >
        {text}
      </button>
      <LeadForm 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={text}
        source={source}
      />
    </>
  );
};
