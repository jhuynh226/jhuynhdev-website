import { useHotkeyHome } from "../../hooks/useHotkeyHome.ts";
import { useBlock } from "../../hooks/useBlock.ts";
import { usePreloadImages } from "../../hooks/usePreloadImages.ts";
import { AimHeader } from "./components/AimHeader.tsx";
import { ScoresContainer } from "./components/ScoresContainer.tsx";
import { SpecsContainer } from "./components/SpecsContainer.tsx";
import { PeripheralsContainer } from "./components/PeripheralsContainer.tsx";
import { GridFabMenu } from "../../components/GridFabMenu.tsx";
import "./AimPage.css"

export function AimPage() {
  useBlock();
  useHotkeyHome();

  const loaded = usePreloadImages([
    "/voltaic-gm.svg",
    "/american-flag.png",
    "/vietnam-flag.png",
  ]);

  if (!loaded) {
    return (
      <div className="aim-loading-screen">
        <div className="aim-spinner"></div>
      </div>
    )
  }

  return (
    <div className="aim-page-container">
      <title>Aiming Related</title>

      <GridFabMenu />

      <AimHeader />

      <ScoresContainer />

      <SpecsContainer />

      <PeripheralsContainer />
    </div>
  )
}