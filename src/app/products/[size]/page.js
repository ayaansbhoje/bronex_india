import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import PageContent from "@/components/shared/PageContent";
import MotorGallery from "@/components/products/MotorGallery";
import MotorDetails from "@/components/products/MotorDetails";
import { motors, motorName } from "@/components/products/motors";

export function generateStaticParams() {
  return motors.map(motor => ({ size: `${motor.size}-inch` }));
}

async function getMotor(params) {
  const { size } = await params;
  const motor = motors.find(item => `${item.size}-inch` === size);
  if (!motor) notFound();
  return motor;
}

export async function generateMetadata({ params }) {
  const motor = await getMotor(params);
  return { title: `${motorName(motor.size)} | Bronex`, description: motor.description };
}

export default async function MotorPage({ params }) {
  const motor = await getMotor(params);
  return (
    <PageContent className="bg-white">
      <section aria-labelledby="motor-title" className="mx-auto max-w-[1650px] px-[clamp(18px,5vw,80px)] pt-[clamp(106px,10.6vw,178px)] pb-[clamp(60px,7vw,120px)]">
        <Link href="/products" className="mb-6 inline-flex items-center gap-3 text-[15px] font-semibold text-bronex-blue no-underline hover:underline"><span aria-hidden="true">←</span> All motors</Link>
        <div data-reveal="hero" className="grid items-start gap-8 lg:grid-cols-[1.05fr_1fr] lg:gap-[5vw]">
          <MotorGallery key={motor.size} size={motor.size} />
          <div>
            <h1 id="motor-title" className="text-[clamp(32px,3vw,56px)] leading-[1.13] font-semibold tracking-[-.045em] text-bronex-blue">{motorName(motor.size)}</h1>
            <p className="mt-4 max-w-[58ch] text-[clamp(15px,1.13vw,18px)] leading-[1.65] text-body-blue">{motor.description}</p>
            <Suspense fallback={<div className="min-h-80" role="status" aria-label="Loading motor specifications" />}>
              <MotorDetails key={motor.size} motor={motor} />
            </Suspense>
          </div>
        </div>
      </section>
    </PageContent>
  );
}
