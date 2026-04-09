import { getInitials } from "@/lib/utils";

interface AvatarProps {
  name: string;
  image?: string | null;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "w-6 h-6 text-[10px]",
  md: "w-8 h-8 text-xs",
  lg: "w-10 h-10 text-sm",
};

export default function Avatar({ name, image, size = "md" }: AvatarProps) {
  if (image) {
    return (
      <img
        src={image}
        alt={name}
        className={`rounded-full object-cover ${sizeClasses[size]}`}
      />
    );
  }

  return (
    <div
      className={`rounded-full bg-primary/15 text-primary font-medium flex items-center justify-center ${sizeClasses[size]}`}
      title={name}
    >
      {getInitials(name)}
    </div>
  );
}
