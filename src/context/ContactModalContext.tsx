import { createContext, useContext } from 'react';

interface ContactModalContextValue {
  openContactModal: () => void;
}

export const ContactModalContext = createContext<ContactModalContextValue>({
  openContactModal: () => {},
});

export function useContactModal() {
  return useContext(ContactModalContext);
}
