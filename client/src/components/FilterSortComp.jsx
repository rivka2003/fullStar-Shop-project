export const FilterSortComp = (props) => {
  const { listOfOptions, label, onSelect } = props;

  return (
    <div className="collection-sort">
      <label className="box-label">{label}</label>
      <div className="select-box">
        <select onChange={(event) => onSelect(event.target.value)}>
          {listOfOptions.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
};
