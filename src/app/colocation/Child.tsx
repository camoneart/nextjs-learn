import Leaf from "../colocation/Leaf";

export default function Child() {
  return (
    <section
      style={{ border: "1px dashed #aaa", padding: 16, borderRadius: 8 }}
    >
      <h3>Child</h3>
      <Leaf />
    </section>
  );
}
