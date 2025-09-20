import { useEffect, useRef } from "react";
import Button from "./Button";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: Props) {
  const modalRef = useRef<HTMLDivElement>(null);
  const prevActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    prevActiveElement.current = document.activeElement as HTMLElement;

    return () => {
      if (prevActiveElement.current) {
        prevActiveElement.current.focus();
      }
    };
  }, []);

  useEffect(() => {
    // ESC 키 이벤트 리스너 추가
    const handleEscapeKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEscapeKey);

    return () => {
      document.removeEventListener("keydown", handleEscapeKey);
    };
  }, [onClose]);

  useEffect(() => {
    // 모달이 열릴 때 배경 스크롤 방지
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  useEffect(() => {
    const focusableElements = modalRef.current?.querySelectorAll(
      "input, select, textarea, [tabindex]:not([tabindex='-1'])"
    );
    if (focusableElements && focusableElements.length > 0) {
      const firstElement = focusableElements[0];
      if (firstElement instanceof HTMLElement) {
        firstElement.focus();
      }
    }
  }, [onClose]);

  const handleOverlayClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      onClick={handleOverlayClick}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        ref={modalRef}
        className="modal-content"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        style={{
          backgroundColor: "white",
          borderRadius: "8px",
          padding: "24px",
          maxWidth: "500px",
          width: "90%",
          overflow: "auto",
          boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
          maxHeight: "80vh",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h2
            id="modal-title"
            style={{ margin: 0, fontSize: "1.5rem", fontWeight: "bold" }}
          >
            {title}
          </h2>
          <Button
            onClick={onClose}
            aria-label="모달 닫기"
            style={{
              background: "none",
              border: "none",
              fontSize: "1.5rem",
              cursor: "pointer",
              padding: "4px",
              borderRadius: "4px",
            }}
          >
            X
          </Button>
        </div>
        {children}
      </div>
    </div>
  );
}
