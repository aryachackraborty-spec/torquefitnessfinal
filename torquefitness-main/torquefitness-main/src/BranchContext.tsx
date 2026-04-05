import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Branch } from './types';

interface BranchContextType {
  activeBranch: Branch;
  setActiveBranch: (branch: Branch) => void;
}

const BranchContext = createContext<BranchContextType | undefined>(undefined);

export const BranchProvider = ({ children }: { children: ReactNode }) => {
  const [activeBranch, setActiveBranch] = useState<Branch>('Baghajatin');

  return (
    <BranchContext.Provider value={{ activeBranch, setActiveBranch }}>
      {children}
    </BranchContext.Provider>
  );
};

export const useBranch = () => {
  const context = useContext(BranchContext);
  if (!context) {
    throw new Error('useBranch must be used within a BranchProvider');
  }
  return context;
};
