import { useEffect } from "react";
import "./Toast.css";

type ToastProps = {
  message: string;
  onClose: () => void;
};

export function Toast({ message, onClose }: ToastProps) {
  useEffect(() => {
    const t = setTimeout(onClose, 2500);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="toast" role="alert" onClick={onClose}>
      {message}
    </div>
  );
}
