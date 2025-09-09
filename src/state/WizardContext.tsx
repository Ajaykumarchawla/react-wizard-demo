import React, { createContext, useContext, useEffect, useMemo, useReducer, useRef, useState } from "react";

export type UserData = { firstName: string; lastName: string; age: number | "" };
export type UserAddress = { city: string; zip: string; country: string };

type WizardState = {
  user?: UserData;
  address?: UserAddress;
};

type Action =
  | { type: "SAVE_USER"; payload: UserData }
  | { type: "SAVE_ADDRESS"; payload: UserAddress }
  | { type: "RESET" };

const LS_KEY = "wizard-state-v1";

function loadInitial(): WizardState {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function reducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case "SAVE_USER":
      return { ...state, user: action.payload };
    case "SAVE_ADDRESS":
      return { ...state, address: action.payload };
    case "RESET":
      return {};
    default:
      return state;
  }
}

type WizardCtx = {
  state: WizardState;
  dispatch: React.Dispatch<Action>;
  // For Next button control
  nextEnabled: boolean;
  setNextEnabled: (v: boolean) => void;
  registerNext: (fn: (() => void) | null) => void;
};

const Ctx = createContext<WizardCtx | null>(null);

export function WizardProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitial);
  const [nextEnabled, setNextEnabled] = useState(false);
  const nextHandlerRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  }, [state]);

  const value = useMemo<WizardCtx>(() => ({
    state,
    dispatch,
    nextEnabled,
    setNextEnabled,
    registerNext: (fn) => { nextHandlerRef.current = fn; },
  }), [state, nextEnabled]);

  // expose handler via context object property (hidden)
  (value as any)._nextHandlerRef = nextHandlerRef;

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useWizard() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useWizard must be used within WizardProvider");
  return ctx;
}

// Helper only for Nav to call
export function useNextInvoker() {
  const ctx = useWizard() as any;
  return () => {
    const ref: React.MutableRefObject<(() => void) | null> = ctx._nextHandlerRef;
    ref?.current?.();
  };
}
