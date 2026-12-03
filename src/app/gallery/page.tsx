import type { Metadata } from "next";
import { SectionHeading } from "@/components/SectionHeading";
import { GalleryClient } from "@/components/GalleryClient";
import { galleryPhotos } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Himalayan Photo Gallery",
  description:
    "Browse editorial Himalayan photography from Everest Base Camp, Annapurna Sanctuary, Mardi Himal, Ghandruk villages, Lo Manthang, and Pokhara.",
};

export default function GalleryPage() {
  return (
    <div className="bg-ivory pt-32 pb-24">
      <div className="editorial-container">
        <SectionHeading
          eyebrow="Visual Journal"
          title="Himalayan Photo Gallery"
          subtitle="Explore mountain sunrises, high ridge trails, quiet Nepalese stone villages, and alpine lakes. Click any photograph to open the full-screen lightbox."
        />

        <div className="mt-12">
          <GalleryClient photos={galleryPhotos} />
        </div>
      </div>
    </div>
  );
}
