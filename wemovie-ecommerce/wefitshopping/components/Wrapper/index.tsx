export function Wrapper({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="w-full max-w-[1080] bg-white rounded-sm">{children}</div>
  );
}
