"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { useSendContactMessage } from "@/query/training/contact-us";
import { getApiErrorMessage, notify } from "@/utils/notify";

interface AdvisorContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  trackId: number;
  trackTitle: string;
  defaultEmail?: string;
}

const AdvisorContactModal = ({
  isOpen,
  onClose,
  trackId,
  trackTitle,
  defaultEmail = "",
}: AdvisorContactModalProps) => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const sendContactMessage = useSendContactMessage();

  const handleClose = () => {
    setFullName("");
    setEmail(defaultEmail);
    setPhone("");
    setMessage("");
    setIsSuccess(false);
    sendContactMessage.reset();
    onClose();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !message.trim()) return;

    sendContactMessage.mutate(
      {
        name: fullName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        subject: `Speak to an advisor about ${trackTitle} (Track #${trackId})`,
        message: message.trim(),
      },
      {
        onSuccess: () => setIsSuccess(true),
        onError: (error) => {
          notify.error(
            getApiErrorMessage(
              error,
              "Failed to send your message. Please try again.",
            ),
          );
        },
      },
    );
  };

  if (!isOpen) return null;

  const inputStyle: React.CSSProperties = {
    width: "100%",
    font: "400 14.5px 'IBM Plex Sans',sans-serif",
    padding: "10px 12px",
    borderRadius: "9px",
    border: "1px solid #D3D1C7",
    background: "#fff",
    color: "#2C2C2A",
  };

  const labelStyle: React.CSSProperties = {
    font: "600 13.5px 'IBM Plex Sans',sans-serif",
    color: "#5F5E5A",
    marginBottom: "6px",
    display: "block",
  };

  return (
    <div
      onClick={handleClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 60,
        background: "rgba(2, 16, 33, 0.72)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        animation: "overlayIn 0.2s ease both",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "#fff",
          borderRadius: "16px",
          width: "100%",
          maxWidth: "440px",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 40px 90px rgba(0,0,0,0.4)",
          animation:
            "scaleIn 0.38s cubic-bezier(0.34, 1.56, 0.64, 1) both 0.06s",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: "1px solid #EDEBE3",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "sticky",
            top: 0,
            background: "#fff",
            borderRadius: "16px 16px 0 0",
            zIndex: 10,
          }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk',sans-serif",
              fontWeight: 600,
              fontSize: "17px",
              color: "#2C2C2A",
            }}
          >
            {isSuccess ? "Enquiry sent" : "Speak to an Advisor"}
          </div>
          <button
            onClick={handleClose}
            aria-label="Close"
            style={{
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              background: "#F1EFE8",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              color: "#8A8981",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            ×
          </button>
        </div>

        {isSuccess ? (
          <div
            style={{
              padding: "24px 20px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
              gap: "14px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                background: "#E1F5EE",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <CheckCircle2
                style={{ width: "28px", height: "28px", color: "#0F6E56" }}
              />
            </div>
            <div style={{ fontSize: "14.5px", color: "#5F5E5A", lineHeight: 1.55 }}>
              Thanks — an advisor will get back to you at{" "}
              <span style={{ fontWeight: 600, color: "#2C2C2A" }}>{email}</span>{" "}
              about {trackTitle}.
            </div>
            <button
              onClick={handleClose}
              style={{
                width: "100%",
                font: "600 14.5px 'IBM Plex Sans',sans-serif",
                background: "#185FA5",
                color: "#fff",
                padding: "11px 14px",
                borderRadius: "9px",
                border: "none",
                cursor: "pointer",
                marginTop: "4px",
              }}
            >
              Done
            </button>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "14px",
            }}
          >
            <div
              style={{
                background: "#F4F9FE",
                border: "1px solid #DCE9F6",
                borderRadius: "9px",
                padding: "11px 14px",
              }}
            >
              <div
                style={{
                  font: "600 15px 'IBM Plex Sans',sans-serif",
                  color: "#0C447C",
                }}
              >
                {trackTitle}
              </div>
              <div
                style={{
                  font: "500 12.5px 'IBM Plex Mono',monospace",
                  color: "#5F7C99",
                  marginTop: "3px",
                }}
              >
                We usually reply within 24 hours
              </div>
            </div>

            <div>
              <label style={labelStyle}>Full Name</label>
              <input
                type="text"
                required
                placeholder="John Doe"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Email Address</label>
              <input
                type="email"
                required
                placeholder="john@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Phone Number</label>
              <input
                type="tel"
                placeholder="(+44) 750 321 1801"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                style={inputStyle}
              />
            </div>

            <div>
              <label style={labelStyle}>Your question</label>
              <textarea
                required
                rows={4}
                placeholder="What would you like to know about this track?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>

            <button
              type="submit"
              disabled={sendContactMessage.isPending}
              style={{
                font: "600 14.5px 'IBM Plex Sans',sans-serif",
                background: sendContactMessage.isPending ? "#A1A09A" : "#185FA5",
                color: "#fff",
                padding: "11px 14px",
                borderRadius: "9px",
                border: "none",
                cursor: sendContactMessage.isPending ? "not-allowed" : "pointer",
              }}
            >
              {sendContactMessage.isPending ? "Sending..." : "Send enquiry →"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default AdvisorContactModal;
