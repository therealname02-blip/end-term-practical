import React, { createContext, useContext, useState } from 'react';

// Create a Context
const MyContext = createContext();

// Provider Component
function MyProvider({ children }) {
  const [value, setValue] = useState('Hello from Context!');

  return (
    <MyContext.Provider value={{ value, setValue }}>
      {children}
    </MyContext.Provider>
  );
}

// Child Component that consumes the context
function Child() {
  const { value, setValue } = useContext(MyContext);

  return (
    <div>
      <p>{value}</p>
      <button onClick={() => setValue('Updated Value!')}>Update Value</button>
    </div>
  );
}

// Parent Component
function Parent() {
  return (
    <MyProvider>
      <Child />
    </MyProvider>
  );
}

export default Parent;