import { Send } from "lucide-react";
export function Brand({ name }: { name: string }) {
  return (
    <div className="brand">
      <span>
        <Send size={21} strokeWidth={2.5} />
      </span>
      {name}
    </div>
  );
}
