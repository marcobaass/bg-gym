import { useEffect, useState } from "react";
import Button from "./ui/Button";

export default function FullscreenButton() {
  const [isFullscreen, setIsFullscreen] = useState(
    document.fullscreenElement === null ? false : true,
  );

  useEffect(() => {
    function handleFullscreenChange() {
      if (document.fullscreenElement === null) {
        setIsFullscreen(false);
      } else {
        setIsFullscreen(true);
      }
    }
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () =>
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  function handleClick() {
    if (document.fullscreenElement === null) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  }

  if (!document.fullscreenEnabled) return null;

  return (
    <Button
      variant="ghost"
      className="-mr-4 lg:hidden"
      onClick={handleClick}
      aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
        className="w-6 h-6"
      >
        <path
          d={
            isFullscreen
              ? "M9 4v5H4M9 9L3 3M20 9h-5V4M15 9l6-6M15 20v-5h5M15 15l6 6M4 15h5v5M9 15l-6 6"
              : "M9 4H4v5M4 4l6 6M15 4h5v5M20 4l-6 6M20 15v5h-5M20 20l-6-6M9 20H4v-5M4 20l6-6"
          }
        />
      </svg>
    </Button>
  );
}
