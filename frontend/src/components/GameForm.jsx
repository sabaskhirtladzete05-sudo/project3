import { useState } from 'react';
import { PLATFORM_ORDER, STATUSES } from '../data/presets';

const INITIAL_FORM = {
    title: '',
    platform: 'PC',
    status: 'დასახური',
    coverUrl: '',
    notes: '',
};

export default function GameForm({ onAddGame, onPlatformChange }) {
    const [form, setForm] = useState(INITIAL_FORM);
    const [submitting, setSubmitting] = useState(false);

    const handlePlatformSelect = (e) => {
        const nextPlatform = e.target.value;
        setForm((prev) => ({ ...prev, platform: nextPlatform }));
        onPlatformChange?.(nextPlatform);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const title = form.title.trim();
        if (!title || submitting) return;

        setSubmitting(true);
        try {
            const ok = await onAddGame({
                title,
                platform: form.platform,
                status: form.status,
                rating: 0,
                coverUrl: form.coverUrl.trim(),
                notes: form.notes.trim(),
            });

            if (ok) {
                setForm((prev) => ({
                    ...INITIAL_FORM,
                    platform: prev.platform,
                }));
            }
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="card">
            <h2>ახალი თამაშის დამატება</h2>
            <form onSubmit={handleSubmit} className="grid-form form-no-rating">
                <input
                    type="text"
                    placeholder="თამაშის სახელი"
                    value={form.title}
                    onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                    required
                />

                <select value={form.platform} onChange={handlePlatformSelect}>
                    {PLATFORM_ORDER.map((platform) => (
                        <option key={platform} value={platform}>
                            {platform}
                        </option>
                    ))}
                </select>

                <select
                    value={form.status}
                    onChange={(e) => setForm((prev) => ({ ...prev, status: e.target.value }))}
                >
                    {STATUSES.map((status) => (
                        <option key={status} value={status}>
                            {status}
                        </option>
                    ))}
                </select>

                <input
                    type="text"
                    placeholder="სურათის ბმული ან /covers/..."
                    value={form.coverUrl}
                    onChange={(e) => setForm((prev) => ({ ...prev, coverUrl: e.target.value }))}
                />

                <input
                    type="text"
                    placeholder="შენიშვნა (არასავალდებულო)"
                    value={form.notes}
                    onChange={(e) => setForm((prev) => ({ ...prev, notes: e.target.value }))}
                />

                <button type="submit" className="btn primary" disabled={submitting}>
                    {submitting ? 'ემატება...' : 'დამატება'}
                </button>
            </form>
        </section>
    );
}