import { createContext, useState, useContext, type ReactNode } from "react";
import { Overlay } from "../components/Overlay";

type OverlayContent = ReactNode | null;

interface OverlayContextType {
  openOverlay: (content: OverlayContent) => void;
  closeOverlay: () => void;
  isOpen: boolean;
  content: OverlayContent;
}

const OverlayContext = createContext<OverlayContextType | undefined>(undefined);

export const OverlayProvider = ({ children }: { children: ReactNode }) => {
  const [content, setContent] = useState<OverlayContent>(null);
  const [isOpen, setIsOpen] = useState(false);

  const openOverlay = (newContent: OverlayContent) => {
    setContent(newContent);
    setIsOpen(true);
  };

  const closeOverlay = () => {
    setIsOpen(false);
    setTimeout(() => setContent(null), 300);
  };

  return (
    <OverlayContext.Provider value={{ openOverlay, closeOverlay, isOpen, content }}>
      {children}
      {content && <Overlay />}
    </OverlayContext.Provider>
  );
};

export const useOverlay = () => {
  const ctx = useContext(OverlayContext);
  if (!ctx) throw new Error("useOverlay must be used inside OverlayProvider");
  return ctx;
};
