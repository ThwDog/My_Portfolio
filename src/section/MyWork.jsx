import './MyWork.css';
import { useSearchParams } from 'react-router-dom';
import { data } from '../Data.jsx';
import Grid from '../Function/Grid.jsx';

const filters = [
  { id: 'all', label: 'All', match: () => true },
  { id: 'recommended', label: '★ Recommended', match: (work) => work.recommended },
  { id: 'university', label: 'University', match: (work) => work.status === 'University Project' },
  { id: 'jam', label: 'Game jams', match: (work) => work.status.startsWith('Global Game Jam') },
];

const searchText = (work) =>
  [work.name, work.status, work.dis, work.role, ...work.tags].join(' ').toLowerCase();

function MyWork() {
  const [params, setParams] = useSearchParams();
  const active = filters.find((filter) => filter.id === params.get('type')) ?? filters[0];
  const query = params.get('q') ?? '';

  // Every word has to match, so "2d shooter" finds 2D shooting games.
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const found = data.filter((work) => words.every((word) => searchText(work).includes(word)));
  const shown = found.filter(active.match);

  const update = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="eyebrow">Portfolio</p>
          <h1>Projects</h1>
          <p>Games and programming studies from university coursework and game jams.</p>
        </div>
      </div>

      <section className="section">
        <div className="wrap">
          <div className="toolbar">
            <input
              type="search"
              className="search"
              value={query}
              onChange={(event) => update('q', event.target.value)}
              placeholder="Search name, genre or skill"
              aria-label="Search projects"
            />
            <div className="filters" role="group" aria-label="Filter projects">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={filter === active}
                  onClick={() => update('type', filter.id === 'all' ? '' : filter.id)}
                >
                  {filter.label} <span>{found.filter(filter.match).length}</span>
                </button>
              ))}
            </div>
          </div>

          <p className="result-count" role="status">
            Showing {shown.length} of {data.length} projects
          </p>

          {shown.length > 0 ? (
            <Grid data={shown} />
          ) : (
            <div className="panel empty">
              <p>No projects match your search.</p>
              <button type="button" className="btn" onClick={() => setParams({}, { replace: true })}>
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

export default MyWork;
