export type ChatRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: ChatRole;
  content: string;
  createdAt: string;
  /** True while this assistant message is still streaming in. */
  streaming?: boolean;
}
