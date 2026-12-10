export type TestId = "drop" | "stack" | "vibration" | "humidity";

/** Practical durability checks customers can run on their own cartons. */
export const durabilityTests: { id: TestId; name: string; checks: string; trial: string }[] = [
  {
    id: "drop",
    name: "Drop test",
    checks: "Sudden impact when a sealed carton is dropped during handling or unloading.",
    trial: "Seal a filled carton, drop it from your usual handling height and check that the seam stays closed.",
  },
  {
    id: "stack",
    name: "Stack load",
    checks: "Sustained pressure on the seal when cartons are stacked in storage or on pallets.",
    trial: "Stack sealed cartons as you would in your warehouse and inspect the tape edges after a few days.",
  },
  {
    id: "vibration",
    name: "Transit vibration",
    checks: "Continuous movement and vibration on road transport and in courier networks.",
    trial: "Send sealed sample cartons through your normal shipping route and inspect them on arrival.",
  },
  {
    id: "humidity",
    name: "Humidity",
    checks: "Moisture and temperature changes during storage and monsoon conditions.",
    trial: "Store sealed cartons in your actual storage conditions and check adhesion over time.",
  },
];
