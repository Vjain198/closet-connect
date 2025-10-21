import { useEffect } from "react";

export const useInfiniteScroll = (callback: () => void, canLoad: boolean) => {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && canLoad) callback();
    });
    const sentinel = document.querySelector("#scroll-sentinel");
    if (sentinel) observer.observe(sentinel);
    return () => observer.disconnect();
  }, [callback, canLoad]);
};
