import type { ToastContent, ToastOptions } from 'react-toastify';
import { toast } from 'react-toastify';

/**
 * Shows an error toast notification.
 *
 * @param msgError The message to display in the toast.
 * @param options Optional toast options.
 */
export function showError(msgError: ToastContent<unknown>, options?: ToastOptions) {
  toast.error(msgError, options);
}
