import Card from '../../components/ui/Card.jsx';
import StateMessage from '../../components/ui/StateMessage.jsx';
import Screen from '../../components/screen/Screen.jsx';
import { site } from '../../config/site.js';

export default function HomeScreen() {
  return (
    <Screen title="Home">
      <Card>
        <StateMessage icon="home-2" title={`Welcome to ${site.name}`} body={site.tagline} />
      </Card>
    </Screen>
  );
}
