import Parent from "./Parent";

export default function ColocationPage() {
  return (
    <main style={{ padding: 24 }}>
      <h1>Colocation Demo</h1>
      <p>親 → 子 → 末端(Leaf) の3階層。フェッチは末端にコロケーション。</p>
      <Parent />
    </main>
  );
}
