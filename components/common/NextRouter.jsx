"use client";

import NextLink from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback } from "react";

export function Link({ to, href, ...props }) {
  const destination = href ?? to;
  return <NextLink href={destination} {...props} />;
}

export function useLocation() {
  return {
    pathname: usePathname() || "/",
    search: "",
    hash: "",
  };
}

export function useNavigate() {
  const router = useRouter();

  return useCallback(
    (href, options = {}) => {
      if (options.replace) {
        router.replace(href);
        return;
      }
      router.push(href);
    },
    [router],
  );
}
