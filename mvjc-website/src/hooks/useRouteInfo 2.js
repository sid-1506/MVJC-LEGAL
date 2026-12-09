import { useLocation } from "react-router-dom";
import { routeForPath } from "@shared/routes.js";

// The current page's entry from shared/routes.js: name, title, breadcrumb trail and kind.
export default function useRouteInfo() {
  const { pathname } = useLocation();
  return routeForPath(pathname);
}
