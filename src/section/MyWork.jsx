import './MyWork.css';
import { useSearchParams } from 'react-router-dom';
import { data } from '../Data.jsx';
import Grid from '../Function/Grid.jsx';
import FilterMenu from '../Function/FilterMenu.jsx';

const filters = [
  { id: 'all', label: 'All projects', icon: '▦\uFE0E', match: () => true },
  { id: 'recommended', label: 'Recommended', icon: '★\uFE0E', match: (work) => work.recommended },
  { id: 'university', label: 'University', icon: '◆\uFE0E', match: (work) => work.status === 'University Project' },
  { id: 'jam', label: 'Game jams', icon: '⚑\uFE0E', match: (work) => work.status.startsWith('Global Game Jam') },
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
            <FilterMenu
              label="Filter projects"
              options={filters.map((filter) => ({ ...filter, count: found.filter(filter.match).length }))}
              value={active.id}
              onChange={(id) => update('type', id === 'all' ? '' : id)}
            />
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
