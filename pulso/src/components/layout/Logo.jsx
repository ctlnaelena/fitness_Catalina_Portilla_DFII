export default function Logo() {
  return (
    <span className="inline-flex items-center gap-2">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-lima">
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="#18181b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 13h4l2-5 3 9 2-6 2 2h7" />
        </svg>
      </span>
      <span className="text-xl font-extrabold tracking-tight">Pulso</span>
    </span>
  )
}
