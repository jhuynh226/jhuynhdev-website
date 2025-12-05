import * as aimData from "../../config/aim"
import { useEffect } from "react";
import { HomeIcon } from "../../components/HomeIcon/HomeIcon";
import { AimHeader } from "./components/AimHeader.tsx";
import { Scores } from "./components/Scores.tsx";
import { Specs } from "./components/Specs.tsx";
import "./AimPage.css"
import { Peripherals } from "./components/Peripherals.tsx";

export function AimPage() {
  useEffect(() => {
    document.body.classList.add('aim-page');
    document.documentElement.classList.add('aim-page');
    return () => {
      document.body.classList.remove('aim-page');
    };
  }, []);

  return (
    <div className="aim-page-container">
      <title>Aiming Related</title>
      <HomeIcon />

      <AimHeader />

      <a
        className="aim-content-container high-scores-container"
        target="_blank"
        href="https://app.voltaic.gg/shweggy"
      >
        <div className="label-container">
          <div className="label">{aimData.rank}</div>
          <img className="gm-icon" src="/voltaic-gm.svg" />
        </div>

        <div className="scores-container">
          <div className="notable-scores">some high scores :)</div>
          {aimData.scores.map((score) => {
            return (
              <Scores
                key={score.id}
                scenario={score.scenario}
                rank={score.rank}
              />
            )
          })}
        </div>
      </a>


      <div className="aim-content-container peripherals-container">
        <div className="label-container">
          <div className="label">SPECS</div>
        </div>

        <div className="list-container">
          {aimData.pcSpecs.map((spec) => {
            return (
              <Specs
                key={spec.id}
                spec={spec.spec}
                value={spec.value}
              />
            )
          })}
        </div>
      </div>

      <div className="aim-content-container peripherals-container">
        <div className="label-container">
          <div className="label">PERIPHERALS</div>
        </div>

        <div className="list-container">
          {aimData.peripherals.map((peripheral) => {
            return (
              <Peripherals
                key={peripheral.id}
                label={peripheral.label}
                name={peripheral.name}
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}