import { type ReactNode } from "react";
import { createPortal } from "react-dom";

const Modal = ({ children }: { children: ReactNode }) => {
  const modal_root = document.getElementById("modal-root") as Element;

  return createPortal(
    <div className="modal-overlay h-full w-[100%] flex justify-end">
      {children}
    </div>,
    modal_root
  );
};

export default Modal;
