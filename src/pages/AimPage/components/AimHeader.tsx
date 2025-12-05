import shweggy from '../../../assets/shweggy.txt?raw'
import "./AimHeader.css"

export function AimHeader() {
  return (
    <div className="header-container">
      <img
        src="/mob-psycho-jojo-face.webp"
        className="profile-picture"
      />

      <div className="header-right-container">
        <pre className="shweggy-container">
          {shweggy}
        </pre>

        <div className="flags-container">
          <img
            src="/american-flag.png"
            className="flag"
          />

          <img
            src="/vietnam-flag.png"
            className="flag"
          />
        </div>

        <div className="cm-container">
          cm/360: 35-75
        </div>
      </div>
    </div>
  )
}