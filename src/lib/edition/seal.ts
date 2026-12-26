const seals: Record<string, string> = {
  bordeaux: "abf6971fbae8a7da460fe73e55bbfe24973f1dff2f6fac44a6c1d23d7eda8e92",
  paris: "881a7819ac52545d7037f01a50cd8445701d6918fd1ce26576ce4f5689d2fa1e",
  lyon: "b9a8e0978ff48eb59423afe510e88d5db633d5c364ddeabd3bef8d20e6f14f45",
  marseille: "0224a506c7cfbb7f5bdbd53f109b528b27766dcd52cc731646b4f926b00b91cc",
  strasbourg: "6db62e6c61fb9a0b98d5ee861369b055193ca2852f629beac29531b323bd36a2",
  "miroir-deau": "1ff6321ac2726e091da76613e0c4e9c0786c136fc844b8be81e914bab6232d6c",
  "porte-cailhau": "2ffceac8b04baf2ba9aaedb7b5cdf9f32e369f46dac5abe3821bab6f23f030fa",
  "grosse-cloche": "f20d97692f80362f9cd917c199b04a6aec598498a7b1dec53cf41971417f2aeb",
  "notre-dame": "2f9ed7b37b0ab431496bba337edfae31698469781ee42be830bc994eefb9a0e7",
  "pont-neuf": "1c546e3dda90d376bd550716bd3e834921076383d8c0e7003c601d3f392162b6",
  "place-vendome": "82a5baeb5d3bc6dd678e816d2535717cd67931c350a5593bdedee47e29158bb6",
  fourviere: "3479097b1d5888b6caf255b44bdf9c1ddf4be0732f32e767bf6c25c65532e37f",
  bellecour: "2f4fa53091880ccaf08d063eba6a17435f4fbc00adeac4bb279297c590a5c626",
  "vieux-port": "95839ef6c9d216e886e5ef4c60083b4cea07b13361013fa44ac9ab4f3c6b2b54",
  "le-panier": "dc07571db8b311715d5f74eeac8b2c4ca1f0febf0de1ee2e5958c6afafb45334",
  cathedrale: "f92c787ac4b93cd74c0b91543954d91444a6ff1039fd7c49a63620fc60fa2ad0",
  kammerzell: "05de895a178b5e4c3893b61781f99da0f0c3838cf7fc9dbf137818c23e63280a",
};

export async function choiceMatches(id: string, choice: number) {
  const seal = seals[id];
  if (!seal || !globalThis.crypto?.subtle) return false;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`${id}:${choice}`));
  const hex = [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
  return hex === seal;
}
