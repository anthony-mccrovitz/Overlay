export function SubscribeButton({ children = "Subscribe — $19/mo", paused = false }: { children?: React.ReactNode; paused?: boolean }) {
  if (paused) {
    return <span style={{ fontSize: 13, color: "var(--text-muted)" }}>New subscriptions are closed while picks are paused.</span>;
  }
  const href = process.env.NEXT_PUBLIC_STRIPE_PAYMENT_LINK || "#";
  return (
    <a href={href} className="btn-primary" target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
