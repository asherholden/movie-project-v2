const CardSkeleton = () => {
  return (
    <div className="movie-card movie-card--skeleton">
      <div className="movie-card__img--skeleton"></div>
      <div className="movie-card__title--skeleton"></div>
      <div className="movie-card__year--skeleton"></div>
    </div>
  );
};

export default CardSkeleton;
