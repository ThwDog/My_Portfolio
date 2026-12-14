import './StackTree.css';

// Skill groups feed into client and server, which join into one role.
const serverGroups = ['Server language', 'Server tools', 'Game server'];

export default function StackTree({ title, sections }) {
  const branches = [
    ['Client side', sections.filter(([heading]) => !serverGroups.includes(heading))],
    ['Server side', sections.filter(([heading]) => serverGroups.includes(heading))],
  ];

  return (
    <div className="panel band-dark stack reveal">
      <h3>{title}</h3>
      <p className="stack-legend"><span className="star">★</span> Skills I am confident in</p>
      <div className="stack-tree">
        <ul className="branches">
          {branches.map(([side, groups]) => (
            <li className="branch" key={side}>
              <ul className="leaves">
                {groups.map(([heading, items, note]) => (
                  <li className="leaf" key={heading}>
                    <div className="node">
                      <h4>{heading}</h4>
                      <ul className="chips">
                        {items.map(([name, confident]) => (
                          <li key={name} className={confident ? 'confident' : undefined}>
                            {name}
                            {confident && <span className="star" role="img" aria-label="confident">★</span>}
                          </li>
                        ))}
                      </ul>
                      {note && <p className="stack-note">{note}</p>}
                    </div>
                  </li>
                ))}
              </ul>
              <p className="node hub">{side}</p>
            </li>
          ))}
        </ul>
        <p className="node root">Game <span>developer</span></p>
      </div>
    </div>
  );
}
