import { images } from "../../assets/images";
import {
  MapPin,
  Navigation,
  ExternalLink,
} from "lucide-react";
import Button from "../common/Button";
import { FacebookIcon, InstagramIcon } from "../common/SocialIcons";
import { schoolInfo } from "../../data/schoolInfo";

export default function LocationMap() {
  return (
    <div className="space-y-6">
      {/* Google Maps Location Showcase Card */}
      <div className="overflow-hidden rounded-2xl bg-white border border-[#E0E2F0] shadow-sm">
        <div className="relative aspect-[16/10] overflow-hidden bg-[#E9EAF6]">
          <img
            src={images.schoolBuilding}
            alt="Gurukul Children Public School campus location in Laheriasarai, Darbhanga"
            loading="lazy"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#252B59]/85 via-[#252B59]/20 to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D6AD60] px-3 py-1 text-xs font-bold font-heading text-[#252B59]">
              <MapPin className="h-3.5 w-3.5" />
              <span>Laheriasarai, Darbhanga</span>
            </span>
            <h3 className="mt-2 text-lg sm:text-xl font-bold text-white">
              {schoolInfo.name}
            </h3>
          </div>
        </div>

        <div className="p-6 space-y-4">
          <div className="space-y-2 text-sm text-[#25283D]">
            <p className="font-semibold text-[#252B59]">Official Campus Address:</p>
            <p className="leading-relaxed">{schoolInfo.location.officialAddress}</p>
            <p className="text-xs sm:text-sm text-[#25283D]/80 rounded-xl bg-[#F5F5FA] border border-[#E0E2F0] p-3.5">
              <strong className="text-[#252B59]">Nearby Landmark Reference:</strong>{" "}
              {schoolInfo.location.landmarkReference}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button
              href={schoolInfo.location.googleMapsUrl}
              target="_blank"
              variant="primary"
              className="flex-1"
            >
              <MapPin className="h-4 w-4" />
              <span>View on Google Maps</span>
            </Button>
            <Button
              href={schoolInfo.location.googleMapsUrl}
              target="_blank"
              variant="secondary"
              className="flex-1"
            >
              <Navigation className="h-4 w-4" />
              <span>Get Directions</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Official Social Media Card */}
      <div className="rounded-2xl bg-white border border-[#E0E2F0] p-6 shadow-sm">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#394477]">
          Social Media
        </span>
        <h3 className="mt-1 text-xl font-bold text-[#252B59]">
          Follow Gurukul Online
        </h3>
        <p className="mt-1.5 text-sm text-[#25283D]/80">
          Stay updated with school events, classroom moments, and admission notices on
          our official pages.
        </p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <a
            href={schoolInfo.social.facebook}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl bg-[#F5F5FA] border border-[#E0E2F0] p-4 transition-all hover:bg-[#252B59] hover:text-white hover:border-[#252B59]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#252B59] text-[#D6AD60] group-hover:bg-[#D6AD60] group-hover:text-[#252B59] transition-colors">
                <FacebookIcon className="h-5 w-5" />
              </span>
              <div>
                <span className="block font-heading text-sm font-bold text-[#252B59] group-hover:text-white">
                  Facebook
                </span>
                <span className="block text-xs text-[#25283D]/75 group-hover:text-[#E9EAF6]">
                  Official School Page
                </span>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-[#394477] group-hover:text-[#D6AD60]" />
          </a>

          <a
            href={schoolInfo.social.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between rounded-xl bg-[#F5F5FA] border border-[#E0E2F0] p-4 transition-all hover:bg-[#252B59] hover:text-white hover:border-[#252B59]"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#252B59] text-[#D6AD60] group-hover:bg-[#D6AD60] group-hover:text-[#252B59] transition-colors">
                <InstagramIcon className="h-5 w-5" />
              </span>
              <div>
                <span className="block font-heading text-sm font-bold text-[#252B59] group-hover:text-white">
                  Instagram
                </span>
                <span className="block text-xs text-[#25283D]/75 group-hover:text-[#E9EAF6]">
                  @gurukulchildrenpublicschool
                </span>
              </div>
            </div>
            <ExternalLink className="h-4 w-4 text-[#394477] group-hover:text-[#D6AD60]" />
          </a>
        </div>
      </div>
    </div>
  );
}
