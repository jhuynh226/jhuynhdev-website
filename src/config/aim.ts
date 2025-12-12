type Score = {
  id: string;
  scenario: string;
  rank: string;
}

type Peripheral = {
  id: string;
  label: string;
  name: string;
}

type PcSpec = {
  id: string;
  spec: string;
  value: string;
}

export const rank: string = "Voltaic S5 GrandMaster"

export const scores: Score[] = [
  {
    id: "vt-dotts-novice-s5",
    scenario: "VT DotTS Novice S5",
    rank: "163/47788"
  },
  {
    id: "vt-flyts-novice-s5",
    scenario: "VT FLyTS Novice S5",
    rank: "166/39403"
  },
  {
    id: "vt-dotts-int-s5",
    scenario: "VT DotTS Intermediate S5",
    rank: "323/32794"
  },
  {
    id: "vt-controlts-int-s5",
    scenario: "VT ControlTS Intermediate S5",
    rank: "236/27943"
  },
  {
    id: "smoothbot-invincible-goated",
    scenario: "SmoothBot Invincible Goated 75%",
    rank: "123/24110"
  },
  {
    id: "kovaaks-sandbox-intro-scenario",
    scenario: "Kovaak's Sandbox Intro Scenario",
    rank: "733/781822"
  },
  {
    id: "vt-popcorn-advanced-s5",
    scenario: "VT Popcorn Advanced S5",
    rank: "328/7536",
  },
  {
    id: "vt-floating-heads-advanced-s5",
    scenario: "VT Floating Heads Advanced S5",
    rank: "317/8022"
  },
  {
    id: "vt-1w4ts",
    scenario: "VT 1w4ts Novice S5",
    rank: "262/56896"
  },
  {
    id: "vt-penta-bounce",
    scenario: "VT Penta Bounce Novice S5",
    rank: "189/43969"
  }
]

export const peripherals: Peripheral[] = [
  {
    id: "mouse",
    label: "Mouse",
    name: "Pulsar X2 CrazyLight"
  },
  {
    id: "mousepad",
    label: "Mousepad",
    name: "Artisan FX Raiden Mid (Daidai Orange)"
  },
  {
    id: "keyboard",
    label: "Keyboard",
    name: "Mode Tempo"
  },
  {
    id: "monitor",
    label: "Monitor",
    name: "Dell S3422DWG 34-inch Curved"
  }
]

export const pcSpecs: PcSpec[] = [
  {
    id: "mobo",
    spec: "Motherboard",
    value: "Gigabyte B650i Aorus Ultra"
  },
  {
    id: "cpu",
    spec: "CPU",
    value: "AMD Ryzen 7 7800X3D"
  },
  {
    id: "gpu",
    spec: "GPU",
    value: "NVIDIA GeForce RTX 5070 Ti"
  },
  {
    id: "ram",
    spec: "RAM",
    value: "G.Skill Flare X5 Series 32GB"
  },
  {
    id: "psu",
    spec: "PSU",
    value: "Corsair SF750"
  },
  {
    id: "storage",
    spec: "Storage",
    value: "WD Black SN850x 4TB"
  },
  {
    id: "case",
    spec: "Case",
    value: "SSUPD Meshroom D"
  }
]