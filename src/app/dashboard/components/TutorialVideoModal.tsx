"use client";

import React, { useEffect } from "react";
import { X, ExternalLink } from "lucide-react";

export interface ITutorial {
  id: string;
  title: string;
  description: string;
}

interface TutorialVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  tutorial: ITutorial | null;
}

const TutorialVideoModal = ({
  isOpen,
  onClose,
  tutorial,
}: TutorialVideoModalProps) => {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !tutorial) return null;

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) onClose();
  };

  return (
    <div
      className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-[#00284F]/40 backdrop-blur-sm transition-all duration-300"
      onClick={handleOverlayClick}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={tutorial.title}
        className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl relative overflow-hidden animate-in fade-in zoom-in duration-300 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-8 pb-4 flex justify-between items-start gap-4 shrink-0">
          <div className="space-y-1">
            <h3 className="text-2xl font-bold font-manrope text-[#00284F]">
              {tutorial.title}
            </h3>
            <p className="text-[#424750] text-sm font-medium">
              {tutorial.description}
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close tutorial"
            className="p-2 hover:bg-gray-100 rounded-full transition-colors shrink-0"
          >
            <X className="w-5 h-5 text-gray-400" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-8 pt-0 space-y-4">
          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black">
            <iframe
              src={`https://www.loom.com/embed/${tutorial.id}`}
              title={tutorial.title}
              allowFullScreen
              allow="fullscreen; picture-in-picture"
              className="w-full h-full border-0"
            />
          </div>

          <a
            href={`https://www.loom.com/share/${tutorial.id}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-bold text-teal hover:underline flex items-center gap-1.5 w-fit"
          >
            Watch on Loom <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </div>
  );
};

export default TutorialVideoModal;
