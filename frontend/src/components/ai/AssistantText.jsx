/* Renderiza el texto del asistente con formato básico:
   **negrita**, listas con - o •, y saltos de línea */
export default function AssistantText({ text }) {
    const lines = text.split('\n');

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            {lines.map((line, i) => {
                if (!line.trim()) return <div key={i} style={{ height: '0.35rem' }} />;

                const isList = /^[-•]\s/.test(line.trim());
                const content = line.replace(/^[-•]\s/, '');

                const parts = content.split(/\*\*(.*?)\*\*/g);
                const formatted = parts.map((p, j) =>
                    j % 2 === 1
                        ? <strong key={j} style={{ color: '#dbe2fd', fontWeight: 700 }}>{p}</strong>
                        : p
                );

                return isList ? (
                    <div key={i} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                        <span style={{ color: '#adc6ff', flexShrink: 0, marginTop: '1px', fontSize: '0.75rem' }}>▸</span>
                        <span>{formatted}</span>
                    </div>
                ) : (
                    <p key={i} style={{ margin: 0 }}>{formatted}</p>
                );
            })}
        </div>
    );
}