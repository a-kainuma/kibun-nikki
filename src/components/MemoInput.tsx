interface Props {
  value: string
  onChange: (value: string) => void
}

export function MemoInput({ value, onChange }: Props) {
  return (
    <div style={{ marginTop: '24px' }}>
      <label
        htmlFor="memo"
        style={{ fontSize: '20px', fontWeight: 'bold', color: '#333', display: 'block', marginBottom: '8px' }}
      >
        ひとことメモ
      </label>
      <textarea
        id="memo"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="今日のできごとを書いてみましょう"
        maxLength={200}
        style={{
          width: '100%',
          minHeight: '100px',
          fontSize: '18px',
          padding: '12px',
          border: '2px solid #CCC',
          borderRadius: '12px',
          resize: 'vertical',
          fontFamily: 'inherit',
          boxSizing: 'border-box',
        }}
      />
      <div style={{ textAlign: 'right', fontSize: '14px', color: '#888', marginTop: '4px' }}>
        {value.length}/200
      </div>
    </div>
  )
}
