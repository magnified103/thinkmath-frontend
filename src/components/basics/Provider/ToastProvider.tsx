import { Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export function ToastProvider() {
  return (
    <ToastContainer
      pauseOnFocusLoss={false}
      newestOnTop
      hideProgressBar
      theme="light"
      transition={Slide}
      autoClose={3 * 1000} // 3s
      position="top-right"
      closeOnClick
      draggable
      className="z-[1100]"
    />
  );
}
