import { BookOpen, Headset, MessagesSquare } from "lucide-react";
import { Block } from "./block";
export function Sky() {
  return (
    <aside className="sky" aria-hidden="true">
      <div>
        <p>AI support agents</p>
        <h2>
          Your docs.
          <br />
          <em>Real answers.</em>
        </h2>
      </div>
      <Block tone="coral" icon={Headset} />
      <Block tone="blue" icon={BookOpen} />
      <Block tone="sun" icon={MessagesSquare} />
    </aside>
  );
}
