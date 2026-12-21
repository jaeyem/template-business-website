import { Slider } from "@/lib/kit/Slider";
import { reviews } from "../content";
import { Icon } from "./Icon";

export function Reviews() {
  return (
    <Slider
      ariaLabel="Customer reviews"
      prevLabel={<Chevron d="l" />}
      nextLabel={<Chevron d="r" />}
      classNames={{ root: "revs", track: "revs__track", slide: "revs__slide", controls: "revs__controls", button: "sq-btn", dots: "revs__dots", dot: "revs__dot" }}
    >
      {reviews.map((r) => (
        <figure key={r.name} className="rev">
          <div className="rev__stars" role="img" aria-label="5 out of 5 stars">
            {Array.from({ length: 5 }, (_, i) => (
              <Icon key={i} name="star" size={18} />
            ))}
          </div>
          <blockquote>{r.text}</blockquote>
          <figcaption>
            <strong>{r.name}</strong>
            <span>
              {r.town}, {r.service}
            </span>
          </figcaption>
        </figure>
      ))}
    </Slider>
  );
}

function Chevron({ d }: { d: "l" | "r" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d={d === "l" ? "M12.5 4 6.5 10l6 6" : "M7.5 4l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}
