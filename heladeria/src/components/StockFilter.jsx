const StockFilter = ({ checked, onChange }) => {
  return (
    <label>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      Ver los sabores disponibles
    </label>
  );
};

export default StockFilter;