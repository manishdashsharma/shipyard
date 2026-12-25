import ButtonLink from '../components/ui/ButtonLink.jsx';
import StateMessage from '../components/ui/StateMessage.jsx';

export default function NotFoundRoute() {
  return (
    <main className="grid min-h-dvh place-items-center">
      <StateMessage
        icon="map-point"
        title="Page not found"
        body="This address does not lead anywhere."
        action={<ButtonLink to="/">Go home</ButtonLink>}
      />
    </main>
  );
}
