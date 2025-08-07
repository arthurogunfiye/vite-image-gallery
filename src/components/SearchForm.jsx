import { useGlobalContext } from '../context';

const SearchForm = () => {
  const { setSearchTerm } = useGlobalContext();
  const handleSubmit = event => {
    event.preventDefault();
    const searchTerm = event.target.search.value;
    if (!searchTerm) return;
    setSearchTerm(searchTerm);
    event.target.search.value = '';
  };

  return (
    <section>
      <h1 className='title'>unsplash images</h1>
      <form onSubmit={handleSubmit} className='search-form'>
        <input
          type='text'
          placeholder='dog'
          name='search'
          className='form-input search-input'
        />
        <button type='submit' className='btn'>
          search
        </button>
      </form>
    </section>
  );
};

export default SearchForm;
