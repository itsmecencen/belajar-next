"use client";

type NameInputProps = {
  name: string;
  onChange: (value: string) => void;
};

export default function NameInput({
  name,
  onChange,
}: NameInputProps) {
  return (
    <div>
      <input
        type="text"
        placeholder="Ketik namamu"
        value={name}
        onChange={(e) => onChange(e.target.value)}
      />

      <p>
        {name === ""
          ? "Silakan masukkan nama"
          : `Halo, ${name}`}
      </p>
    </div>
  );
}