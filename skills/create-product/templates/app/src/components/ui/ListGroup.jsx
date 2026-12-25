import { Children, Fragment } from 'react';
import { View } from 'react-native';
import Card from './Card.jsx';

export default function ListGroup({ children }) {
  return (
    <Card>
      {Children.toArray(children).map((child, index) => (
        <Fragment key={child.key}>
          {index > 0 && <View className="mx-4 h-px bg-line" />}
          {child}
        </Fragment>
      ))}
    </Card>
  );
}
