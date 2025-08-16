import React, { useState, useEffect } from 'react';
import { Amplify } from 'aws-amplify';
import { Authenticator, Button, Heading, View, WithAuthenticatorProps } from '@aws-amplify/ui-react';
import { fetchUserAttributes } from 'aws-amplify/auth';
import '@aws-amplify/ui-react/styles.css';
import awsExports from './aws-exports';

Amplify.configure(awsExports);

const Dashboard = ({ signOut, user }: WithAuthenticatorProps) => {
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (user) {
      const getUserAttributes = async () => {
        try {
          const attributes = await fetchUserAttributes();
          setEmail(attributes.email || '');
        } catch (error) {
          console.error("Error al obtener los atributos del usuario:", error);
        }
      };
      getUserAttributes();
    }
  }, [user]);

  return (
    <div>
      <View padding="2rem">
        <Heading level={1}>Bienvenido a OptiCollect</Heading>
        <h3>Hola, {email}</h3>
        <p>Este es el esqueleto de la aplicación. ¡El dashboard irá aquí!</p>
        <Button onClick={signOut} marginTop="1rem">Cerrar Sesión</Button>
      </View>
    </div>
  );
};

function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <Dashboard signOut={signOut} user={user} />
      )}
    </Authenticator>
  );
}

export default App;