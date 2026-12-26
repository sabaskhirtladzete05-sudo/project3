import { STATUSES } from '../data/presets';

export default function StatusFilter({ statusFilter, totalCount, onChange }) {
    return (
        <section className="toolbar">
            <div className="filters">
                <button
                    type="button"
                    className={`chip ${statusFilter === 'ALL' ? 'active' : ''}`}
                    onClick={() => onChange('ALL')}
                >
                    ყველა ({totalCount})
                </button>

                {STATUSES.map((status) => (
                    <button
                        key={status}
                        type="button"
                        className={`chip ${statusFilter === status ? 'active' : ''}`}
                        onClick={() => onChange(status)}
                    >
                        {status}
                    </button>
                ))}
            </div>
        </section>
    );
}