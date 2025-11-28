interface EditorProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
}

export default function Editor({ label, value, onChange }: EditorProps) {
    return (
        <div className="form-group">
            <label className="form-label">{label}</label>
            <textarea
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="form-input"
                rows={15}
                style={{ fontFamily: 'monospace' }}
            />
        </div>
    );
}
