export function OgCard({ title }: { title: string }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#1c4a38", color: "#f6f2eb", padding: "64px" }}>
      <div style={{ display: "flex", fontSize: 28, color: "#b08d57" }}>Ozarks Handyman</div>
      <div style={{ display: "flex", fontSize: 64, lineHeight: 1.1, marginTop: 28, maxWidth: 1000 }}>{title}</div>
      <div style={{ display: "flex", fontSize: 28, marginTop: "auto" }}>Springfield, Missouri</div>
    </div>
  );
}
