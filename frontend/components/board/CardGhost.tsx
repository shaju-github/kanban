interface Props {
  title: string;
}

export default function CardGhost({ title }: Props) {
  return (
    <div className="bg-white rounded-lg p-3 shadow-xl border-l-4 border-accent opacity-95 w-72 cursor-grabbing">
      <p className="text-sm font-medium text-gray-800 pr-6 leading-snug">{title}</p>
    </div>
  );
}
