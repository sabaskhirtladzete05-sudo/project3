import { useState } from 'react';

export default function AuthForm({ mode, error, onSubmit, onToggleMode }) {
    const [form, setForm] = useState({ name: '', email: '', password: '' });

    const handleSubmit = (e) => {
        e.preventDefault();
        const payload =
            mode === 'login'
                ? { email: form.email, password: form.password }
                : form;

        onSubmit(payload, () => setForm({ name: '', email: '', password: '' }));
    };

    return (
        <div className="auth-wrap">
            <div className="card auth-card">
                <h1>Game Library</h1>
                <p className="muted">
                    {mode === 'login' ? 'შესვლა ანგარიშში' : 'ახალი ანგარიშის შექმნა'}
                </p>

                <form onSubmit={handleSubmit} className="stack">
                    {mode === 'register' && (
                        <input
                            type="text"
                            placeholder="სახელი"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            required
                        />
                    )}

                    <input
                        type="email"
                        placeholder="ელ. ფოსტა"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        required
                    />

                    <input
                        type="password"
                        placeholder="პაროლი (მინ. 6 სიმბოლო)"
                        value={form.password}
                        onChange={(e) => setForm({ ...form, password: e.target.value })}
                        required
                    />

                    {error && <div className="error">{error}</div>}

                    <button type="submit" className="btn primary">
                        {mode === 'login' ? 'შესვლა' : 'რეგისტრაცია'}
                    </button>
                </form>

                <button type="button" className="link-btn" onClick={onToggleMode}>
                    {mode === 'login'
                        ? 'არ გაქვს ანგარიში? დარეგისტრირდი'
                        : 'უკვე გაქვს ანგარიში? შედი'}
                </button>
            </div>
        </div>
    );
}