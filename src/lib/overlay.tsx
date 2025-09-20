import { createRoot, type Root } from "react-dom/client";
import { type ReactElement } from "react";

interface OverlayOptions {
  isOpen: boolean;
  close: () => void;
}

type OverlayRenderer = (options: OverlayOptions) => ReactElement;

let container: HTMLElement | null = null;
let root: Root | null = null;
let currentOverlay: ReactElement | null = null;

const createContainer = () => {
  if (!container) {
    container = document.createElement("div");
    container.id = "overlay-container";
    document.body.appendChild(container);
  }
  return container;
};

const getRoot = () => {
  if (!root) {
    const containerElement = createContainer();
    root = createRoot(containerElement);
  }
  return root;
};

const open = (renderer: OverlayRenderer) => {
  const close = () => {
    closeOverlay();
  };

  const overlayElement = renderer({ isOpen: true, close });
  currentOverlay = overlayElement;

  const rootElement = getRoot();
  rootElement.render(overlayElement);
};

const closeOverlay = () => {
  if (!currentOverlay || !root) return;
  root?.unmount();
  root = null;
  currentOverlay = null;

  if (container && container.parentNode) {
    container.parentNode.removeChild(container);
    container = null;
  }
};

const overlay = {
  open,
  close: closeOverlay,
};

export { overlay };
export type { OverlayOptions, OverlayRenderer };
