// import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import Form1 from './Components/Form1';
import Form2 from './Components/Form2';
import Form3 from './Components/Form3';
import NavigationBar from './Components/NavigationBar';

function App() {
  return (
    <div basename="/Forms" className="App">
      <NavigationBar />

      <Routes>

       <Route path="/" element={<Form1/>}/>
       <Route path="/Form1" element={<Form1/>}/> 
       <Route path='/Form2' element={<Form2/>}/>
       <Route path='/Form3' element={<Form3/>}/>

      </Routes>
    </div>
  );
}

export default App;

// First Form1 after the path property is the function name while the second one after the element property is the file name.