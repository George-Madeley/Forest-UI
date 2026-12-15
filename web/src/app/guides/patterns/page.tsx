import GuideTrackOverview, {
  guideTrackMetadata,
} from "~/components/guides/GuideTrackOverview";

export const metadata = guideTrackMetadata("patterns");

export default function Page() {
  return <GuideTrackOverview track="patterns" />;
}
