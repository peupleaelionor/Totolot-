const seals: Record<string, string> = {
  bordeaux: "abf6971fbae8a7da460fe73e55bbfe24973f1dff2f6fac44a6c1d23d7eda8e92",
  paris: "881a7819ac52545d7037f01a50cd8445701d6918fd1ce26576ce4f5689d2fa1e",
  lyon: "b9a8e0978ff48eb59423afe510e88d5db633d5c364ddeabd3bef8d20e6f14f45",
  marseille: "0224a506c7cfbb7f5bdbd53f109b528b27766dcd52cc731646b4f926b00b91cc",
  strasbourg: "6db62e6c61fb9a0b98d5ee861369b055193ca2852f629beac29531b323bd36a2",
};

export async function choiceMatches(id: string, choice: number) {
  const seal = seals[id];
  if (!seal || !globalThis.crypto?.subtle) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${id}:${choice}`));
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return hex === seal;
}
