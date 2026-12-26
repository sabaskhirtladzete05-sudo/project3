import GameCard from './GameCard';
import { PLATFORM_ORDER, PLATFORM_PRESETS } from '../data/presets';

const isOnlineGame = (game) =>
    game.status === 'ონლაინ' ||
    /\b(online|mp|multiplayer|co-op|pv[pe]|ონლაინ)\b/i.test(game.notes || '');

export default function GameList({
    games,
    totalGamesCount,
    selectedPlatform,
    selectedStatus = 'ყველა',
    loading,
    onStatusChange,
    onRatingChange,
    onDelete,
    onQuickAdd,
    onResetFilters,
}) {
    if (loading) {
        return (
            <div className="games-grid">
                {[1, 2, 3].map((n) => (
                    <div key={n} className="card skeleton-card" />
                ))}
            </div>
        );
    }

    const visiblePresets = selectedPlatform
        ? PLATFORM_PRESETS.filter((p) => p.platform === selectedPlatform)
        : PLATFORM_PRESETS;

    const presetsSection = (
        <section className="card presets-section">
            <h2>
                სწრაფი დამატება{' '}
                {selectedPlatform ? `— ${selectedPlatform}` : 'პლატფორმების მიხედვით'}
            </h2>
            <p className="muted">
                დააჭირე „ბაზაში დამატება“-ს — ჩაიწერება MongoDB-ში და ზემოთ სიაშიც გამოჩნდება.
            </p>

            <div className="preset-grid">
                {visiblePresets.map((preset) => (
                    <div key={`${preset.platform}-${preset.title}`} className="preset-item">
                        {preset.coverUrl && (
                            <div className="game-cover">
                                <img src={preset.coverUrl} alt={preset.title} loading="lazy" />
                            </div>
                        )}
                        <span className="platform-tag">{preset.platform}</span>
                        <strong>{preset.title}</strong>
                        <span className="muted">{preset.notes}</span>
                        <button
                            type="button"
                            className="btn primary preset-btn"
                            onClick={() => onQuickAdd(preset)}
                        >
                            + ბაზაში დამატება
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );

    const activeHeading = (
        <div className="platform-heading">
            <h2>{selectedStatus === 'ყველა' ? 'ყველა თამაში' : selectedStatus}</h2>
            <span className="badge">{games.length}</span>
        </div>
    );

    if (!games.length && totalGamesCount > 0) {
        return (
            <div className="platform-groups">
                <section className="card empty">
                    {activeHeading}
                    <p>ამ სექციაში თამაშები ჯერ არ არის.</p>
                    <button type="button" className="btn primary" onClick={onResetFilters}>
                        ფილტრების გასუფთავება
                    </button>
                </section>
                {presetsSection}
            </div>
        );
    }

    if (!games.length) {
        return (
            <div className="platform-groups">
                {selectedStatus !== 'ყველა' && (
                    <section className="card empty">
                        {activeHeading}
                        <p>ამ სექციაში თამაშები ჯერ არ არის.</p>
                    </section>
                )}
                {presetsSection}
            </div>
        );
    }

    // "ვთამაშობ" არჩევისას ვაჩვენებთ ორ სექციას: "ვთამაშობ" და "ონლაინ"
    if (selectedStatus === 'ვთამაშობ') {
        const playingGames = games.filter(
            (g) => g.status === 'ვთამაშობ' && !isOnlineGame(g)
        );
        const onlineGames = games.filter((g) => isOnlineGame(g));

        return (
            <div className="platform-groups">
                <section className="platform-section">
                    <div className="platform-heading">
                        <h2>ვთამაშობ</h2>
                        <span className="badge">{playingGames.length}</span>
                    </div>
                    {playingGames.length ? (
                        <div className="games-grid">
                            {playingGames.map((game) => (
                                <GameCard
                                    key={game._id}
                                    game={game}
                                    onStatusChange={onStatusChange}
                                    onRatingChange={onRatingChange}
                                    onDelete={onDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="muted">ამ სექციაში თამაშები არ არის.</p>
                    )}
                </section>

                <section className="platform-section">
                    <div className="platform-heading">
                        <h2>ონლაინ</h2>
                        <span className="badge">{onlineGames.length}</span>
                    </div>
                    {onlineGames.length ? (
                        <div className="games-grid">
                            {onlineGames.map((game) => (
                                <GameCard
                                    key={game._id}
                                    game={game}
                                    onStatusChange={onStatusChange}
                                    onRatingChange={onRatingChange}
                                    onDelete={onDelete}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="muted">ონლაინ თამაშები ჯერ არ გაქვს.</p>
                    )}
                </section>

                {presetsSection}
            </div>
        );
    }

    // კონკრეტული სტატუსის (მაგ. "ონლაინ", "დახურული", "დასახური") არჩევისას
    if (selectedStatus !== 'ყველა') {
        return (
            <div className="platform-groups">
                <section className="platform-section">
                    {activeHeading}
                    <div className="games-grid">
                        {games.map((game) => (
                            <GameCard
                                key={game._id}
                                game={game}
                                onStatusChange={onStatusChange}
                                onRatingChange={onRatingChange}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </section>

                {presetsSection}
            </div>
        );
    }

    // "ყველა" რეჟიმში ვყოფთ პლატფორმების მიხედვით
    const byPlatform = games.reduce((acc, game) => {
        const key = game.platform || 'PC';
        acc[key] = acc[key] || [];
        acc[key].push(game);
        return acc;
    }, {});

    const platforms = [
        ...PLATFORM_ORDER.filter((p) => byPlatform[p]?.length),
        ...Object.keys(byPlatform).filter((p) => !PLATFORM_ORDER.includes(p)),
    ];

    return (
        <div className="platform-groups">
            {platforms.map((platform) => (
                <section key={platform} className="platform-section">
                    <div className="platform-heading">
                        <h2>{platform}</h2>
                        <span className="badge">{byPlatform[platform].length}</span>
                    </div>
                    <div className="games-grid">
                        {byPlatform[platform].map((game) => (
                            <GameCard
                                key={game._id}
                                game={game}
                                onStatusChange={onStatusChange}
                                onRatingChange={onRatingChange}
                                onDelete={onDelete}
                            />
                        ))}
                    </div>
                </section>
            ))}

            {presetsSection}
        </div>
    );
}