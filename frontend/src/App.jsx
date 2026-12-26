import { useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import {
  authenticateUser,
  createGame,
  deleteGameById,
  getGames,
  updateGameStatus,
} from './services/api';
import { PLATFORM_ORDER } from './data/presets';
import AuthForm from './components/AuthForm';
import GameForm from './components/GameForm';
import StatusFilter from './components/StatusFilter';
import GameList from './components/GameList';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('game_lib_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [authMode, setAuthMode] = useState('login');
  const [authError, setAuthError] = useState('');

  const [games, setGames] = useState([]);
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [platformFilter, setPlatformFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [loadingGames, setLoadingGames] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const notify = (message) => {
    setToast(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2500);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (!user?.id) return;
    let active = true;

    (async () => {
      setLoadingGames(true);
      try {
        const data = await getGames(user.id);
        if (active) setGames(data);
      } catch (err) {
        if (active) notify(err.message);
      } finally {
        if (active) setLoadingGames(false);
      }
    })();

    return () => {
      active = false;
    };
  }, [user]);

  const handleAuth = async (payload, resetForm) => {
    setAuthError('');
    try {
      const data = await authenticateUser(authMode, payload);
      localStorage.setItem('game_lib_user', JSON.stringify(data.user));
      setUser(data.user);
      resetForm();
      notify(data.message);
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('game_lib_user');
    setUser(null);
    setGames([]);
    setSearchQuery('');
    setStatusFilter('ALL');
    setPlatformFilter('ALL');
  };

  const handleAddGame = async (gamePayload) => {
    try {
      const created = await createGame({ ...gamePayload, userId: user.id });
      setGames((prev) => [created, ...prev]);
      notify('თამაში დაემატა');
      return true;
    } catch (err) {
      notify(err.message);
      return false;
    }
  };

  const handleStatusChange = async (gameId, status) => {
    try {
      const updated = await updateGameStatus(gameId, status);
      setGames((prev) => prev.map((g) => (g._id === gameId ? updated : g)));
      notify('სტატუსი განახლდა');
    } catch (err) {
      notify(err.message);
    }
  };

  const handleDelete = async (gameId) => {
    try {
      await deleteGameById(gameId);
      setGames((prev) => prev.filter((g) => g._id !== gameId));
      notify('თამაში წაიშალა');
    } catch (err) {
      notify(err.message);
    }
  };

  const stats = useMemo(() => {
    const playing = games.filter((g) => g.status === 'ვთამაშობ').length;
    const avg =
      games.length > 0
        ? (games.reduce((sum, g) => sum + Number(g.rating || 0), 0) / games.length).toFixed(1)
        : '—';
    return { playing, avg };
  }, [games]);

  if (!user) {
    return (
      <AuthForm
        mode={authMode}
        error={authError}
        onSubmit={handleAuth}
        onToggleMode={() => {
          setAuthMode((prev) => (prev === 'login' ? 'register' : 'login'));
          setAuthError('');
        }}
      />
    );
  }

  const q = searchQuery.trim().toLowerCase();
  const visibleGames = games.filter((g) => {
    const statusOk = statusFilter === 'ALL' || g.status === statusFilter;
    const platformOk = platformFilter === 'ALL' || g.platform === platformFilter;
    const searchOk =
      !q ||
      g.title.toLowerCase().includes(q) ||
      String(g.platform || '').toLowerCase().includes(q);
    return statusOk && platformOk && searchOk;
  });

  return (
    <div className="page">
      {toast && <div className="toast">{toast}</div>}

      <header className="topbar">
        <div>
          <h1>Game Library</h1>
          <span className="muted">გამარჯობა, {user.name}</span>
        </div>

        <div className="stats-row">
          <div className="stat-pill">
            <strong>{games.length}</strong>
            <span>სულ</span>
          </div>
          <div className="stat-pill">
            <strong>{stats.playing}</strong>
            <span>ვთამაშობ</span>
          </div>
          <div className="stat-pill">
            <strong>{stats.avg}</strong>
            <span>საშ. რეიტინგი</span>
          </div>
          <button type="button" className="btn ghost" onClick={handleLogout}>
            გასვლა
          </button>
        </div>
      </header>

      <GameForm
        onAddGame={handleAddGame}
        onPlatformChange={(platform) => setPlatformFilter(platform)}
      />

      <div className="filter-bar">
        <StatusFilter
          statusFilter={statusFilter}
          totalCount={games.length}
          onChange={setStatusFilter}
        />

        <div className="filters">
          <button
            type="button"
            className={`chip ${platformFilter === 'ALL' ? 'active' : ''}`}
            onClick={() => setPlatformFilter('ALL')}
          >
            ყველა პლატფორმა
          </button>
          {PLATFORM_ORDER.map((platform) => (
            <button
              key={platform}
              type="button"
              className={`chip ${platformFilter === platform ? 'active' : ''}`}
              onClick={() => setPlatformFilter(platform)}
            >
              {platform}
            </button>
          ))}
        </div>

        <input
          type="search"
          className="search-input"
          placeholder="ძებნა სახელით ან პლატფორმით..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>

      <GameList
        games={visibleGames}
        totalGamesCount={games.length}
        selectedPlatform={platformFilter === 'ALL' ? '' : platformFilter}
        loading={loadingGames}
        onStatusChange={handleStatusChange}
        onDelete={handleDelete}
        onQuickAdd={handleAddGame}
        onResetFilters={() => {
          setStatusFilter('ALL');
          setPlatformFilter('ALL');
          setSearchQuery('');
        }}
      />
    </div>
  );
}