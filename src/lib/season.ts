// Seasonal theming, decided in the player's browser so no backend or redeploy
// is needed to switch it on or off. The layout inlines this function into a
// pre-paint <script> via toString(), so it must stay self-contained.

export type SeasonalTheme = "christmas" | "halloween" | "leprechaun";

/** The seasonal look for this moment in the player's local time, every year. */
export function seasonalTheme(now: Date): SeasonalTheme | null {
  const month = now.getMonth();
  if (month === 2) return "leprechaun"; // all of March
  if (month === 9) return "halloween"; // all of October
  if (month === 11) return "christmas"; // all of December
  return null;
}
