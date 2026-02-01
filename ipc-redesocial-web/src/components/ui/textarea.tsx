type Props = {
  placholder: string;
  rows: number;
  value?: string;
  filled?: boolean;
  onChange?: (newValue: string) => void;
};

export const TextArea = ({
  placholder,
  rows,
  value,
  onChange,
  filled,
}: Props) => {
  return (
    <div
      className={`has-[:focus]:borda flex items-center  rounded-2xl border-2   ${
        filled && "bg-gray-400/20"
      }`}
    >
      <textarea
        className="flex-1 outline-none bg-transparent h-full  p-2 resize-none"
        placeholder={placholder}
        value={value ?? ""}
        rows={rows}
        onChange={(e) => onChange && onChange(e.target.value)}
      ></textarea>
    </div>
  );
};
