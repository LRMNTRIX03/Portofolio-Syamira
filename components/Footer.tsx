import { Profile } from "@/types/portfolio";

export function Footer({ profile }: { profile: Profile }) {
  return (
    <footer className="border-t border-hairline px-6 py-12 sm:px-12 lg:px-16">
      <div className="flex flex-col gap-4 text-xs tracking-[0.15em] text-stone sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} {profile.name}. Seluruh hak cipta dilindungi.</p>
        <p>{profile.instagram}</p>
      </div>
    </footer>
  );
}
