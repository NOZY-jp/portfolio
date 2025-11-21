import Image from "next/image";

interface Affiliation {
  name: string;
  url?: string;
}

interface ProfileCardProps {
  name: string;
  nameEn: string;
  university: string;
  affiliations: Affiliation[];
  imageUrl?: string;
}

export default function ProfileCard({
  name,
  nameEn,
  university,
  affiliations,
  imageUrl = "/profile.jpg",
}: ProfileCardProps) {
  return (
    <div className="relative w-full max-w-2xl mx-auto bg-card-bg border-2 border-card-border rounded-3xl p-8 md:p-12 shadow-2xl backdrop-blur-sm">
      <div className="flex flex-col md:flex-row items-center gap-8">
        {/* Profile Image with Fancy Border */}
        <div className="relative">
          <div className="absolute inset-0 bg-gradient-to-br from-purple-accent to-purple-light rounded-full blur-md opacity-70"></div>
          <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full border-4 border-purple-accent overflow-hidden shadow-lg">
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="object-cover"
              priority
              unoptimized
            />
          </div>
        </div>

        {/* Profile Info */}
        <div className="flex-1 text-center md:text-left space-y-3">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground">
            {name}
          </h1>
          <p className="text-xl md:text-2xl text-purple-accent font-medium">
            {nameEn}
          </p>
          <p className="text-lg text-foreground/80">{university}</p>

          {/* Affiliations */}
          <div className="flex flex-wrap gap-2 justify-center md:justify-start pt-2">
            {affiliations.map((affiliation, index) =>
              affiliation.url ? (
                <a
                  key={index}
                  href={affiliation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-1.5 bg-purple-medium/50 border border-purple-accent/30 rounded-full text-sm font-medium text-foreground hover:bg-purple-accent/30 hover:border-purple-accent hover:scale-105 transition-all active:scale-95"
                >
                  {affiliation.name}
                </a>
              ) : (
                <span
                  key={index}
                  className="px-4 py-1.5 bg-purple-dark/50 border border-purple-medium/30 rounded-full text-sm font-medium text-foreground/70 cursor-default"
                >
                  {affiliation.name}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
