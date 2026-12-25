import { site } from '@/lib/site';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-3xl flex-col justify-center gap-6 px-6">
      <h1 className="text-5xl font-bold tracking-tight text-balance">{site.name}</h1>
      <p className="max-w-xl text-xl text-muted">{site.description}</p>
__IF_CLIENT__
      {site.appLive ? (
        <a
          href={site.appUrl}
          className="self-start rounded-full bg-accent px-6 py-3 font-semibold text-on-accent"
        >
          Open {site.name}
        </a>
      ) : (
        <p className="self-start rounded-full bg-field px-6 py-3 font-semibold">Launching soon</p>
      )}
__END__
    </main>
  );
}
