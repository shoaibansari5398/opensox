import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";

export const ErrMsg = ({ text }: { text: string }) => {
  return (
    <div className="flex flex-col items-center justify-center text-center text-text-muted space-y-4 p-8">
      <MagnifyingGlassIcon className="size-12 text-brand-purple/50" />
      <p className="text-base md:text-lg font-medium max-w-md">{text}</p>
    </div>
  );
};
