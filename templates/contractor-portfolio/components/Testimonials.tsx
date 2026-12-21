import { Slider } from "@/lib/kit/Slider";
import { testimonials } from "../content";

export function Testimonials() {
  return (
    <Slider
      ariaLabel="Client testimonials"
      showCount
      prevLabel="Previous"
      nextLabel="Next"
      classNames={{ root: "tst", track: "tst__track", slide: "tst__slide", controls: "tst__controls", button: "btn btn--ghost", count: "tst__count" }}
    >
      {testimonials.map((t) => (
        <figure key={t.name}>
          <blockquote>{t.text}</blockquote>
          <figcaption>
            <strong>{t.name}</strong> <span>{t.project}</span>
          </figcaption>
        </figure>
      ))}
    </Slider>
  );
}
