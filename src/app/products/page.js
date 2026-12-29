import PageContent from "@/components/shared/PageContent";
import MotorCollection from "@/components/products/MotorCollection";

export const metadata = {
  title: "BSP Submersible Motors | Bronex",
  description: "Browse 4″, 6″, 8″ and 10″ water-filled AC motors for borewell pumps. Compare power ranges and find 50 Hz and 60 Hz technical sheets.",
};

export default function ProductsPage() {
  return (
    <PageContent className="bg-white">
      <section className="mx-auto max-w-[1800px] px-[clamp(18px,4vw,76px)] pt-[clamp(120px,11.2vw,200px)] pb-[clamp(64px,7vw,120px)]" aria-labelledby="motors-title">
        <div data-reveal="hero" className="grid items-end gap-5 pb-[clamp(28px,2.9vw,60px)] lg:grid-cols-[1.3fr_1fr]">
          <div>
            <p className="mb-3 flex items-center gap-3 text-[12px] font-bold uppercase tracking-[.17em] text-bronex-blue">
              <span aria-hidden="true" className="h-px w-9 bg-current" />BSP Series
            </p>
            <h1 id="motors-title" className="text-[clamp(2.35rem,4.5vw,5.2rem)] leading-[1.09] font-medium tracking-[-.057em] text-bronex-blue">Submersible Motors</h1>
          </div>
          <p className="max-w-[48ch] text-[clamp(15px,1.23vw,21px)] leading-[1.65] text-body-blue lg:justify-self-end">
            Explore water-filled AC motors for borewell pumps, from the 4″ rewindable motor to the 10″ high-temperature model.
          </p>
        </div>
        <MotorCollection />
      </section>
    </PageContent>
  );
}
