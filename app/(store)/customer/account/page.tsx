import Link from "next/link";

export default function AccountPage() {
  return (
    <div>
      <Link className="md:hidden" href="/customer">
        Back
      </Link>
      <div>Account</div>
    </div>
  );
}
