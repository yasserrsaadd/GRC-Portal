"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const Page = () => {
  const router = useRouter();

  useEffect(() => {
    // Redirect to the first tab (taxonomy) by default
    router.replace('/grc/integrated-risk/universe-and-governance/taxonomy');
  }, [router]);

  return null;
};

export default Page;
