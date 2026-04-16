import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { logSwitchTab } from "@/actions/server/attempt-problem-set-submit";

type Props = {
  submissionId: string;
};

const TabFocusAlert = ({ submissionId }: Props) => {
  const [isToastReady, setIsToastReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsToastReady(true);
    }, 200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isToastReady) {
      return;
    }

    const handleFocusChange = async () => {
      // Additional check for window focus/blur events
      try {
        toast.info(
          "You have switched tabs. This is a violation of the test rules. Continued violations will lead to disqualification.",
          {
            autoClose: 3000,
            position: "top-right",
            hideProgressBar: false,
            closeOnClick: true,
          }
        );
      } catch (error) {
        console.warn("Toast not ready yet:", error);
        const retryTimeout = setTimeout(() => {
          try {
            toast.info(
              "You have switched tabs. This is a violation of the test rules. Continued violations will lead to disqualification.",
              {
                autoClose: false,
                hideProgressBar: false,
                closeOnClick: true,
              }
            );
          } catch (retryError) {
            console.error("Toast failed again:", retryError);
          }
        }, 500);
      }

      await logSwitchTab(submissionId);
    }; // Add event listeners for when user returns to the tab
    window.addEventListener("blur", handleFocusChange);

    // Cleanup function
    let retryTimeout: ReturnType<typeof setTimeout> | undefined;
    return () => {
      window.removeEventListener("blur", handleFocusChange);
      if (retryTimeout) {
        clearTimeout(retryTimeout);
      }
    };
  }, [submissionId, isToastReady]);

  return null; // This component doesn't render anything visually
};

export { TabFocusAlert };
