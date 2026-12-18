"use client";

import { createContext, useContext, type ReactNode } from "react";

export interface CodeBlockInfo {
  language?: string;
  code: string;
}

/** Renders extra controls (icons/buttons) into a CodeBlock's header bar. */
export type CodeBlockActionsRenderer = (block: CodeBlockInfo) => ReactNode;

const CodeBlockActionsContext = createContext<CodeBlockActionsRenderer | null>(
  null,
);

/**
 * Every CodeBlock inside this provider shows `render(block)` at the right of
 * its header. Pass `render={null}` to switch actions off for a subtree.
 */
export function CodeBlockActionsProvider({
  render,
  children,
}: {
  render: CodeBlockActionsRenderer | null;
  children: ReactNode;
}) {
  return (
    <CodeBlockActionsContext.Provider value={render}>
      {children}
    </CodeBlockActionsContext.Provider>
  );
}

export function useCodeBlockActions(): CodeBlockActionsRenderer | null {
  return useContext(CodeBlockActionsContext);
}
