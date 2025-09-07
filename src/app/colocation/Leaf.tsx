async function mockFetch(): Promise<{ id: number; title: string }[]> {
  // 擬似的にサーバーでデータを取得（Server Component 内）
  await new Promise((r) => setTimeout(r, 600));
  return [
    { id: 1, title: "Learn Next.js" },
    { id: 2, title: "Co-locate fetching in leaf" },
    { id: 3, title: "Stream with loading.tsx" },
  ];
}

export default async function Leaf() {
  const items = await mockFetch();
  return (
    <section style={{ background: "#fafafa", padding: 16, borderRadius: 8 }}>
      <h4>Leaf (末端・データフェッチ担当)</h4>
      <ul>
        {items.map((it) => (
          <li key={it.id}>{it.title}</li>
        ))}
      </ul>
    </section>
  );
}
