import { useEffect, useState } from 'react';
import { STATUSES } from '../data/presets';
import StarRating from './StarRating';

const KNOWN_COVERS = {
    'metroid dread':
        'https://upload.wikimedia.org/wikipedia/en/5/59/Metroid_Dread_box_art.jpg',
};

const fallbackCover = (title = 'Game') =>
    `data:image/svg+xml;utf8,${encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="340" viewBox="0 0 600 340">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#1e293b"/><stop offset="100%" stop-color="#070a12"/></linearGradient></defs>
      <rect width="600" height="340" fill="url(#g)"/>
      <text x="34" y="180" fill="#f8fafc" font-family="system-ui,sans-serif" font-size="38" font-weight="800">${title.slice(0, 22)}</text>
    </svg>`
    )}`;

export default function GameCard({
    game,
    onStatusChange,
    onRatingChange,
    onCoverChange,
    onDelete,
}) {
    const [imgError, setImgError] = useState(false);
    const [editingCover, setEditingCover] = useState(false);
    const [coverInput, setCoverInput] = useState(game.coverUrl || '');

    const rawCover = (game.coverUrl || game.cover || '').trim();
    const mappedCover = KNOWN_COVERS[(game.title || '').trim().toLowerCase()];

    useEffect(() => {
        setImgError(false);
        setCoverInput(game.coverUrl || '');
    }, [rawCover, game._id, game.coverUrl]);

    const src =
        !imgError && rawCover
            ? rawCover
            : !imgError && mappedCover
                ? mappedCover
                : fallbackCover(game.title);

    const handleSaveCover = async (e) => {
        e.preventDefault();
        const nextUrl = coverInput.trim();
        const ok = await onCoverChange?.(game._id, nextUrl);
        if (ok !== false) {
            setImgError(false);
            setEditingCover(false);
        }
    };

    return (
        <article className="card game-card">
            <div className="game-cover">
                <img
                    src={src}
                    alt={game.title}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                />
            </div>

            <div className="game-card-body">
                <div className="game-card-top">
                    <span className="platform-tag">{game.platform || 'PC'}</span>
                    <StarRating
                        value={game.rating ?? 0}
                        emptyLabel="შეაფასე"
                        onChange={(rating) => onRatingChange?.(game._id, rating)}
                    />
                </div>

                <h3>{game.title}</h3>
                {game.notes && <p className="muted">{game.notes}</p>}

                {editingCover && (
                    <form onSubmit={handleSaveCover} className="cover-edit-row">
                        <input
                            type="text"
                            placeholder="https://... ან /covers/game.jpg"
                            value={coverInput}
                            onChange={(e) => setCoverInput(e.target.value)}
                        />
                        <button type="submit" className="btn primary">
                            შენახვა
                        </button>
                    </form>
                )}

                <div className="game-card-actions">
                    <select
                        value={game.status || 'დასახური'}
                        onChange={(e) => onStatusChange?.(game._id, e.target.value)}
                    >
                        {STATUSES.map((status) => (
                            <option key={status} value={status}>
                                {status}
                            </option>
                        ))}
                    </select>

                    <button
                        type="button"
                        className="btn ghost"
                        onClick={() => setEditingCover((prev) => !prev)}
                    >
                        ფოტო
                    </button>

                    <button
                        type="button"
                        className="btn danger"
                        onClick={() => onDelete?.(game._id)}
                    >
                        წაშლა
                    </button>
                </div>
            </div>
        </article>
    );
}