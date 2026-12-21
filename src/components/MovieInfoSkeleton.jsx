const MovieInfoSkeleton = () => {
  return (
    <div className="movie-details__content">
      <div className="movie-details__poster--wrapper">
        <div className="movie-details__poster--skeleton"></div>
      </div>

      <div className="movie-details__info">
        <div className="movie-details__title--skeleton"></div>

        <div className="movie-details__info--skeleton">
          <div className="movie-details__info-line--skeleton"></div>
          <div className="movie-details__info-line--skeleton"></div>
          <div className="movie-details__info-line--skeleton"></div>
          <div className="movie-details__info-line--skeleton"></div>
        </div>

        <div className="movie-details__text--wrapper">
          <div className="movie-details__detail--skeleton">
            <div className="movie-details__detail-title--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
            <div className="movie-details__detail-text--skeleton"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieInfoSkeleton;
