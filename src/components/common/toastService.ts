type ToastSeverity = "success" | "error" | "warning" | "info";

let showToastFn: ((message: string, severity?: ToastSeverity) => void) | null =
  null;

export const registerToast = (
  fn: (message: string, severity?: ToastSeverity) => void
) => {
  showToastFn = fn;
};

export const showToast = (
  message: string,
  severity: ToastSeverity = "info"
) => {
  if (showToastFn) {
    showToastFn(message, severity);
  } else {
    console.warn("Toast not registered yet");
  }
};
