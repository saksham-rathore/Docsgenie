export const plans = [
  { name: "Free", price: 0, credits: 50, agents: 1, mb: 1 },
  { name: "Starter", price: 29, credits: 1000, agents: 1, mb: 10 },
  { name: "Growth", price: 99, credits: 5000, agents: 3, mb: 40 },
  { name: "Scale", price: 299, credits: 20000, agents: 10, mb: 100 },
] as const;
