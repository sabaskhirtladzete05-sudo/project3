import { useState } from 'react';

export default function StarRating({
  value = 0,
  onChange,
  maxStars = 5,
  scaleMax = 10,
  readOnly = false,
  emptyLabel = 'შეაფასე',
}) {
  const [hoverValue, setHoverValue] = useState(null);
  const step = scaleMax / maxStars;

  const currentValue = Number(value ?? 0);
  const activeRating = hoverValue ?? currentValue;
  const filledStars = activeRating > 0 ? Math.round(activeRating / step) : 0;

  return (
    <div
      className={`star-rating ${readOnly ? 'readonly' : ''} ${currentValue === 0 && hoverValue === null ? 'unrated' : ''}`}
      role={readOnly ? undefined : 'group'}
      aria-label={currentValue > 0 ? `რეიტინგი: ${activeRating} / ${scaleMax}` : emptyLabel}
      onMouseLeave={() => !readOnly && setHoverValue(null)}
    >
      <div className="stars-row">
        {Array.from({ length: maxStars }, (_, idx) => {
          const starIndex = idx + 1;
          const starValue = Math.round(starIndex * step);
          const isFilled = starIndex <= filledStars;

          return (
            <button
              key={starIndex}
              type="button"
              className={`star-btn ${isFilled ? 'filled' : ''}`}
              disabled={readOnly}
              title={`${starValue}/${scaleMax}`}
              aria-label={`${starValue} / ${scaleMax}`}
              onMouseEnter={() => !readOnly && setHoverValue(starValue)}
              onClick={() => !readOnly && onChange?.(starValue)}
            >
              ★
            </button>
          );
        })}
      </div>
      <span className="rating-text">
        {hoverValue !== null
          ? `${hoverValue}/${scaleMax}`
          : currentValue > 0
            ? `${currentValue}/${scaleMax}`
            : emptyLabel}
      </span>
    </div>
  );
}