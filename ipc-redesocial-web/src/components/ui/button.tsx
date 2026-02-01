type Props = {
  label: String;
  onClick?: () => void;
  size: 1 | 2 | 3;
  disabled?: boolean;
  color?: string;
};

export const Button = ({ label, size, disabled, onClick, color }: Props) => {
  return (
    <div
      onClick={onClick}
      className={`flex justify-center items-center  ${color ? color : ""}
        ${!color && "bgbtn"} cursor-pointer font-bold dark:text-white rounded-3xl 
        ${size === 1 && "h-14 text-lg"}
        ${size === 2 && "h-10 w-32 text-md"}
        ${size === 3 && "h-7 text-xs"}
        
        ${disabled && "pointer-envents-none opacity-50"}`}
    >
      {label}
    </div>
  );
};
