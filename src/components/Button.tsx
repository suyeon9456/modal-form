import { type ReactNode } from "react";

interface Props extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  onClick?: () => void;
}

export default function Button({ onClick, style, children, ...props }: Props) {
  return (
    <button
      onClick={onClick}
      style={{
        backgroundColor: "#007bff",
        color: "white",
        border: "none",
        padding: "12px 24px",
        borderRadius: "6px",
        cursor: "pointer",
        fontSize: "16px",
        ...style,
      }}
      onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0056b3")}
      onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#007bff")}
      {...props}
    >
      {children}
    </button>
  );
}
