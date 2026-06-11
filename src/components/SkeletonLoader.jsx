import './SkeletonLoader.css';

const SkeletonLoader = () => {
  const skeletons = Array.from({ length: 8 });

  return (
    <div className="skeleton-grid">
      {skeletons.map((_, index) => (
        <div key={index} className="skeleton-card">
          <div className="skeleton-image"></div>
          <div className="skeleton-info">
            <div className="skeleton-line category"></div>
            <div className="skeleton-line title"></div>
            <div className="skeleton-line title-short"></div>
            <div className="skeleton-footer">
              <div className="skeleton-line price"></div>
              <div className="skeleton-line rating"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SkeletonLoader;
