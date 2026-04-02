import { categoryColors } from '../utils/constants';

function CategoryBadge({ category }) {
  const color = categoryColors[category] || '#52525b';

  return (
    <span
      className="inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold"
      style={{
        color,
        backgroundColor: `${color}18`,
      }}
    >
      {category}
    </span>
  );
}

export default CategoryBadge;
