import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

/** Links people may have saved from earlier versions of the site. */
const moved: Record<string, string> = {
  "#story": "/story",
  "#work": "/work",
  "#experience": "/work",
  "#projects": "/projects",
  "#contact": "/contact",
};

/** Jump to #sections, and start other pages at the top. */
export const ScrollManager = () => {
  const { pathname, hash, key } = useLocation();
  const navigate = useNavigate();
  useEffect(() => {
    if (pathname === "/" && moved[hash]) {
      navigate(moved[hash], { replace: true });
      return;
    }
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash, key, navigate]);
  return null;
};
