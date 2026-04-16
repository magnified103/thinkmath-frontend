import type { ToastContent, ToastOptions } from 'react-toastify';
import { toast } from 'react-toastify';

/**
 * Displays a success message using react-toastify.
 * This function wraps around the toast.success method to handle success notifications.
 *
 * @param {ToastContent<unknown>} msgError The content to be displayed as a success message.
 * @param {ToastOptions} [options] Optional settings for the toast notification.
 *
 * @returns {void}
 */
export function showMessageSuccess(msgError: ToastContent<unknown>, options?: ToastOptions) {
  toast.success(msgError, options);
}
