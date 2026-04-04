import type { ReactNode } from "react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role?: string;
  company?: string;
  avatar?: string | ReactNode;
}

const TestimonialCard = ({
  quote,
  name,
  role,
  company,
  avatar,
}: TestimonialCardProps) => {
  return (
    <div className="bg-darkSecondary rounded-2xl p-8 max-w-md mx-auto flex flex-col items-center text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
      {avatar && (
        <div className="w-16 h-16 rounded-full overflow-hidden mb-4">
          {typeof avatar === "string" ? (
            <img
              src={avatar}
              alt={name}
              className="w-full h-full object-cover"
            />
          ) : (
            avatar
          )}
        </div>
      )}

      <p className="text-gray-200 italic mb-6">&ldquo;{quote}&rdquo;</p>

      <h4 className="text-xl font-semibold">{name}</h4>
      {role && (
        <p className="text-gray-400">
          {role}
          {company && ` @ ${company}`}
        </p>
      )}
    </div>
  );
};

export default TestimonialCard;
