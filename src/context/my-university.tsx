"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { UNIVERSITIES, type University } from "@/data/universities";

interface MyUniversityContextType {
  myUniv: University | null;
  setMyUnivByName: (name: string) => void;
  clearMyUniv: () => void;
  isHydrated: boolean;
}

const Ctx = createContext<MyUniversityContextType>({
  myUniv: null,
  setMyUnivByName: () => {},
  clearMyUniv: () => {},
  isHydrated: false,
});

interface State {
  myUniv: University | null;
  isHydrated: boolean;
}

function initializeState(): State {
  // 初期化時に localStorage から復元
  const saved = typeof window !== "undefined" ? localStorage.getItem("myUnivName") : null;
  const u = saved ? (UNIVERSITIES.find((u) => u.name === saved) ?? null) : null;
  return { myUniv: u, isHydrated: true };
}

export function MyUniversityProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initializeState);

  const setMyUnivByName = useCallback((name: string) => {
    const u = UNIVERSITIES.find((u) => u.name === name) ?? null;
    setState((prev) => ({ ...prev, myUniv: u }));
    // localStorage にも保存
    if (u) {
      localStorage.setItem("myUnivName", u.name);
    } else {
      localStorage.removeItem("myUnivName");
    }
  }, []);

  const clearMyUniv = useCallback(() => {
    setState((prev) => ({ ...prev, myUniv: null }));
    // localStorage からも削除
    localStorage.removeItem("myUnivName");
  }, []);

  return (
    <Ctx.Provider value={{ myUniv: state.myUniv, setMyUnivByName, clearMyUniv, isHydrated: state.isHydrated }}>
      {children}
    </Ctx.Provider>
  );
}

export function useMyUniversity() {
  return useContext(Ctx);
}
