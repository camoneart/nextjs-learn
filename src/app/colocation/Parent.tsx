import Child from "../colocation/Child";

export default function Parent() {
  return (
    <section style={{ border: "1px solid #ddd", padding: 16, borderRadius: 8 }}>
      <h2>Parent</h2>
      <Child />
    </section>
  );
}
