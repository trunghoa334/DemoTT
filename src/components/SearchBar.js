export default function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Tìm sản phẩm..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: 8,
        width: "100%",
        maxWidth: 300,
        borderRadius: 6,
        border: "1px solid #ccc",
        marginTop: 10,
      }}
    />
  );
}
