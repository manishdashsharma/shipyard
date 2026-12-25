import Card from '../components/ui/Card.jsx';
import StateMessage from '../components/ui/StateMessage.jsx';
import { site } from '../config/site.js';

export default function HomeRoute() {
  return (
    <>
      <h1 className="mb-4 text-3xl font-bold tracking-tight">Home</h1>
      <Card>
        <StateMessage icon="home-2" title={`Welcome to ${site.name}`} body={site.tagline} />
      </Card>
    </>
  );
}
