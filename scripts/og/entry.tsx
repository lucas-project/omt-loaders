import { createRoot } from "react-dom/client";
import { PREVIEWS } from "../../components/previews.generated";

const q = new URLSearchParams(location.search);
const slugs = (q.get("slugs") || "").split(",").filter(Boolean);
const size = Number(q.get("size") || 320);
createRoot(document.getElementById("stage")!).render(
  <>
    {slugs.map((s) => {
      const C = PREVIEWS[s];
      return C ? (
        <div key={s} className="cell">
          <C size={size} />
        </div>
      ) : null;
    })}
  </>,
);
