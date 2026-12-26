import type { ReactNode } from 'react';
import { createContext, useContext, useState } from 'react';

const LetsTalkContext = createContext({
  isOpen: false,
  openModal: () => {},
  closeModal: () => {},
});

export const LetsTalkProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const openModal = () => setIsOpen(true);
  const closeModal = () => setIsOpen(false);

  return (
    <LetsTalkContext.Provider value={{ isOpen, openModal, closeModal }}>
      {children}
    </LetsTalkContext.Provider>
  );
};

export const useLetsTalk = () => useContext(LetsTalkContext);
