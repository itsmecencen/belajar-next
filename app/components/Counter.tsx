"use client";

type CounterProps = {
  count: number;
  onIncrement: () => void;
  onReset: () => void;
};

export default function Counter({
  count,
  onIncrement,
  onReset,
}: CounterProps) {
  return (
    <div>
      <button onClick={onIncrement}>
        Klik disini: {count}
      </button>

      <button onClick={onReset}>
        Reset
      </button>

      {count >= 10 && <p>Sudah di klik 10x</p>}
    </div>
  );
}