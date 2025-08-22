interface ModelSelectorProps {
  model: string;
  setModel: (value: string) => void;
  models: string[];
}

export default function ModelSelector({ model, setModel, models }: ModelSelectorProps) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-medium mb-1">Model</label>
      <select
        className="w-full bg-transparent border rounded px-2 py-1"
        value={model}
        onChange={(e) => setModel(e.target.value)}
      >
        {models.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>
    </div>
  );
}