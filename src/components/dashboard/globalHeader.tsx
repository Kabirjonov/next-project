export default function GlobalHeader({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-background/20 mb-2 border-b border-border w-full ">
      <div className=" max-w-5xl py-4 mx-auto ">{children}</div>
    </div>
  )
}
