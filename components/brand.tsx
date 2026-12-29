import Link from "next/link";
export function Mark() {
  return (
    <svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true" fill="currentColor">
      <path d="M1 7 14 1l8 4-13 6v13l-8-4zM11 12 25 5l6 3-14 7v15l-6-3Z" />
      <path d="M19 16 31 10v13l-12 6zm3 2v2l6-3v-2z" fillRule="evenodd" />
    </svg>
  );
}
export function Brand({ name }: { name: string }) {
  return (
    <Link href="/" className="brand">
      <Mark />
      {name}
    </Link>
  );
}
