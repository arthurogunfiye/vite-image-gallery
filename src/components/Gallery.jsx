import { useFetchImages } from '../reactQueryCustomHooks';

const Gallery = () => {
  const { isLoading, isError, data } = useFetchImages();

  if (isLoading) {
    return (
      <section className='image-container'>
        <h4>Loading...</h4>
      </section>
    );
  }

  if (isError) {
    return (
      <section className='image-container'>
        <h4>There was an error!</h4>
      </section>
    );
  }

  const results = data.results;

  if (results.length < 1) {
    return (
      <section className='image-container'>
        <h4>No images to display</h4>
      </section>
    );
  }

  return (
    <section className='image-container'>
      {results.map(image => {
        const url = image?.urls?.regular;
        return (
          <img
            src={url}
            key={image.id}
            alt={image.alt_description}
            className='img'
          ></img>
        );
      })}
    </section>
  );
};

export default Gallery;
