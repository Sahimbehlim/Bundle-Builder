import { BuilderSteps } from "./components/BuilderSteps";
import { ReviewPanel } from "./components/ReviewPanel";
import { bundleData } from "./data";
import { useBundle } from "./hooks/useBundle";

export default function App() {
  const bundle = useBundle(bundleData);

  return (
    <main className="mx-auto w-full max-w-[1240px] pb-10 md:px-8 md:py-10 xl:h-dvh xl:overflow-hidden xl:py-6">
      {/* Visible on phones only (Figma mobile frame); kept for screen readers elsewhere. */}
      <h1 className="py-6 text-center text-[30px] leading-tight font-bold text-ink md:sr-only">
        Let’s get started!
      </h1>

      <div className="flex flex-col md:gap-6 xl:grid xl:h-full xl:grid-cols-[minmax(0,1fr)_400px] xl:grid-rows-[minmax(0,1fr)]">
        <BuilderSteps
          data={bundleData}
          state={bundle.state}
          selectedCount={bundle.selectedCount}
          onToggleStep={bundle.toggleStep}
          onOpenStep={bundle.openStep}
          onChangeQuantity={bundle.changeQuantity}
          onSelectVariant={bundle.selectVariant}
        />
        <ReviewPanel
          data={bundleData}
          lines={bundle.lines}
          totals={bundle.totals}
          saveStatus={bundle.saveStatus}
          onChangeQuantity={bundle.changeQuantity}
          onSave={bundle.save}
        />
      </div>
    </main>
  );
}
