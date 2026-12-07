import { reels } from "@/lib/data";
import { Rail } from "./Rail";
import { ReelCard } from "./ReelCard";

export function Reels() {
  return (
    <section className="wrap block" id="memories">
      <Rail
        head={
          <div>
            <p className="label">Memories</p>
            <h2 className="h2">From the plane door</h2>
          </div>
        }
        headClassName="block-head"
        rowClassName="reels"
        label="Reels from jumpers"
      >
        {reels.map((reel) => (
          <ReelCard key={reel.poster} reel={reel} />
        ))}
      </Rail>
    </section>
  );
}
