"use client";

import { createContext, useContext, useEffect, useState } from "react";

type PersonalizeModule = typeof import("@contentstack/personalize-edge-sdk");
type PersonalizeSdk = Awaited<ReturnType<PersonalizeModule["init"]>>;

const PersonalizeContext = createContext<PersonalizeSdk | null>(null);

export function PersonalizeProvider({ children }: { children: React.ReactNode }) {
  const [sdk, setSdk] = useState<PersonalizeSdk | null>(null);

  useEffect(() => {
    const projectUid = process.env.NEXT_PUBLIC_CONTENTSTACK_PERSONALIZE_PROJECT_UID;
    if (!projectUid) {
      setSdk(null);
      return;
    }
    import("@contentstack/personalize-edge-sdk")
      .then((mod) => ((mod as { default?: PersonalizeModule }).default ?? mod).init(projectUid))
      .then(setSdk)
      .catch(() => setSdk(null));
  }, []);

  return (
    <PersonalizeContext.Provider value={sdk}>
      {children}
    </PersonalizeContext.Provider>
  );
}

export function usePersonalize(): PersonalizeSdk | null {
  return useContext(PersonalizeContext);
}
