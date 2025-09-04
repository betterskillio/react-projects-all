// useEffect() = React Hook that tells React to 'Do Some Code When:
//               This component re-renders
//               This component mounts
//               The state of a value ..

//        useEffect(function, [dependencies])  

// 1. useEffect(() => {})  -  do this every time re-render
// 2. useEffect(() => {}, [])  -  do this only when mount (mount = a component render
//                                                          for the first time on DOM)
// 3. useEffect(() => {}, [value])  -  runs after every re-render


import MyComponent from "./MyComponent.jsx";


function App() {

  return(
   <MyComponent/>
  );
}

export default App


