import Card from '../components/Card';

// Guest link: /?to=Siti%20Aminah
export default async function Page({ searchParams }) {
  const { to } = await searchParams;
  const raw = Array.isArray(to) ? to[0] : to;
  const guest = raw ? raw.trim().slice(0, 40) : 'Tetamu Jemputan';
  return <Card guest={guest} />;
}
