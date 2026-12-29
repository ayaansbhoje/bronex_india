export default function CompanyVideo() {
  return (
    <div className="
      company-player relative self-center overflow-hidden isolate w-full aspect-video
      [border:1px_solid_#ffffffc9] rounded-[clamp(10px,1.2cqw,17px)] bg-[#101d31] shadow-[0_15px_36px_#172e5733]
      [&_video]:absolute [&_video]:inset-0 [&_video]:w-full [&_video]:h-full
    ">
      <video data-background-video="" aria-label="Bronex company video" muted loop playsInline
        preload="none" poster="/assets/company-poster.webp">
        <source src="/assets/company-video.mp4" type="video/mp4" />
      </video>
    </div>
  );
}
