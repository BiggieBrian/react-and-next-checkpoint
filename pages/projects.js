import Navbar from '../components/Navbar';

export async function getServerSideProps() {
  const projects = [
    { id: 1, title: 'Restaurant QR App' },
    { id: 2, title: 'Budgeting Wallet App' },
  ];
  return { props: { projects } };
}

export default function Projects({ projects }) {
  return (
    <>
      <Navbar />
      <div style={{ padding: '2rem' }}>
        <h1>My Projects</h1>
        {projects.map((p) => (
          <div key={p.id}>{p.title}</div>
        ))}
      </div>
    </>
  );
}
