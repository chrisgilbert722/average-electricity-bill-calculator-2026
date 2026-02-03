export default function Header() {
    return (
        <header style={{ marginBottom: 'var(--space-6)', textAlign: 'center' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
                Average Electricity Bill Calculator 2026
            </h1>
            <p style={{ color: 'var(--color-text-muted)' }}>
                Estimate your monthly electricity costs based on home size, usage, and location
            </p>
        </header>
    );
}
