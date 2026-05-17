import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../features/filters/filtersSlice';

function FilterBar() {
  const dispatch = useDispatch();
  const current = useSelector((state) => state.filters.status);

  return (
    <div className="filter-bar">
      {['all', 'active', 'completed'].map((f) => (
        <button
          key={f}
          onClick={() => dispatch(setFilter(f))}
          className={current === f ? 'active' : ''}
        >
          {f.charAt(0).toUpperCase() + f.slice(1)}
        </button>
      ))}
    </div>
  );
}
export default FilterBar;