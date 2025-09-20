import { createRoot, type Root } from "react-dom/client";
import { type ReactElement } from "react";

interface OverlayOptions<T = unknown> {
  isOpen: boolean;
  close: (result?: T | null) => void;
}

type OverlayRenderer<T = unknown> = (
  options: OverlayOptions<T>
) => ReactElement;

let container: HTMLElement | null = null;
let root: Root | null = null;
let currentOverlay: ReactElement | null = null;

const createContainer = () => {
  if (!container) {
    const el = document.createElement("div");
    el.id = "overlay-container";
    document.body.appendChild(el);
    container = el;
  }
  return container!;
};

const getRoot = () => {
  if (!root) {
    const containerElement = createContainer();
    root = createRoot(containerElement);
  }
  return root;
};

const open = <T = unknown,>(
  renderer: OverlayRenderer<T>
): Promise<T | null> => {
  return new Promise<T | null>((resolve) => {
    const close = (result?: T | null) => {
      closeOverlay();
      resolve(result ?? null);
    };

    const overlayElement = renderer({ isOpen: true, close });
    currentOverlay = overlayElement;

    const rootElement = getRoot();
    rootElement.render(overlayElement);
  });
};

const closeOverlay = () => {
  if (currentOverlay && root) {
    root.unmount();
    root = null;
    currentOverlay = null;

    if (container && container.parentNode) {
      container.parentNode.removeChild(container);
      container = null;
    }
  }
};

const overlay = {
  open,
  close: closeOverlay,
};

export { overlay };
export type { OverlayOptions, OverlayRenderer };
