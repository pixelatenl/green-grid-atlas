import { FamilyHero } from "@/components/family-hero";
import { GreenWindowCard } from "@/components/green-window-card";
import { RedHoursCard } from "@/components/red-hours-card";
import { AtlasRhythm, rhythmDerived } from "@/components/atlas-rhythm";
import { Chapters } from "@/components/chapters";
import { Flows } from "@/components/flows";
import { RiskIndicators } from "@/components/risk-indicators";
import { EuropeScore } from "@/components/europe-score";
import { Coda } from "@/components/coda";
import { EmbedWidget } from "@/components/embed-widget";
import { FamilySection } from "@/components/family-section";
import { snapshot, formatNumber } from "@/data/snapshot";
import { formatDate } from "@/format-date";
import { formatBand } from "@/grid/green-window";

/*
  The single page: story leads, atlas inside. Section order groups the
  trailing-30-day sections first (the window cards, then the day
  chapters), then the two trailing-year sections adjacent (the year
  grid, then the cross-border flows), widening the story from home to
  the borders. Every figure is computed from the snapshot at render
  time; the only literals here are copy. Anti-dashboard rule: no
  section is titled after its chart type; every visual is introduced
  by what it means.
*/
export default function Home() {
  const gw = snapshot.greenWindow;
  const band = gw.green.modalBand;
  const days = snapshot.trailing.days.length;

  return (
    <div className="mx-auto max-w-[1536px] px-4 py-10 sm:px-6 sm:py-16">
      <section className="mb-12">
        <FamilyHero
          kicker="Dutch open data"
          title={
            <>
              When is the <span className="text-brand-accent">greenest hour</span> on the Dutch grid?
            </>
          }
          deck={
            <>
              {days} days of hourly grid data, from day-ahead prices to per-neighbor power flows.{" "}
              {band ? (
                <>
                  Right now the answer is usually <strong>{formatBand(band)}</strong>, on{" "}
                  {formatNumber(gw.green.frequencyShare * 100, 0)}% of the trailing {gw.green.days} days.
                </>
              ) : (
                <>The atlas below has the full pattern since {snapshot.composites.years[0]?.year}.</>
              )}{" "}
              Every figure is open data, embedded in this page at build time.
            </>
          }
          retrievedAt={snapshot.retrievedAt}
        />
      </section>

      <GreenWindowCard />
      <RedHoursCard />

      <Chapters />

      <FamilySection
        title="The year has a shape"
        description={
          <>
            Every hour of the trailing window, {snapshot.trailing.from ? formatDate(snapshot.trailing.from) : "n/a"}{" "}
            to {snapshot.trailing.to ? formatDate(snapshot.trailing.to) : "n/a"}, averaged per calendar month and
            local hour (Europe/Amsterdam). {snapshot.trailing.days.length} days. In {rhythmDerived.eveningPeakMonths}{" "}
            of {rhythmDerived.totalMonths} months, the most expensive mean hour falls between 17:00 and 20:00. In{" "}
            {rhythmDerived.nightCleanMonths} of {rhythmDerived.totalMonths} months, the cleanest mean hour falls
            between 00:00 and 05:00.
          </>
        }
      >
        <AtlasRhythm />
      </FamilySection>

      <Flows />
      <RiskIndicators />
      <EuropeScore />
      <Coda />

      <FamilySection
        title="Embed the green window"
        description="A minimal widget page renders the NL green window and tomorrow's price shape from the same snapshot JSON."
      >
        <p className="mb-6 max-w-[62ch] text-sm text-muted-foreground">
          The widget lives at <code className="rounded bg-muted px-1">/widget</code> (noindex; its canonical URL is
          this page) and reads the same-origin snapshot at{" "}
          <code className="rounded bg-muted px-1">/data/snapshot.json</code>. Copy on the widget says
          snapshot-fresh daily; it is never live.
        </p>
        <EmbedWidget />
      </FamilySection>
    </div>
  );
}
