import logo from './logo.svg';
import './App.css';
import Axios from 'axios';
import { useState } from 'react';

function App() {

  // const [excuser , setExcuser] = useState("")

  // const fetchparty=()=>{
  //   Axios.get("https://excuser-three.vercel.app/v1/excuse/party").then((res)=>{
  //     console.log(res.data);
  //     setExcuser(res.data[0].excuse);
  //   })
  // }

  // const fetchfamily=()=>{
  //   Axios.get("https://excuser-three.vercel.app/v1/excuse/family").then((res)=>{
  //     console.log(res.data);
  //     setExcuser(res.data[0].excuse);
  //   })
  // }

  // const fetchoffice=()=>{
  //   Axios.get("https://excuser-three.vercel.app/v1/excuse/office").then((res)=>{
  //     console.log(res.data);
  //     setExcuser(res.data[0].excuse);
  //   })
  // }
  // return (
  //   <div className="App">
  //     <h1>Generate an excuse</h1>
  //     <button onClick={fetchparty}>party</button>
  //     <button onClick={fetchfamily}>family</button>
  //     <button onClick={fetchoffice}>office</button>
  //     <h1>excuse:{excuser}</h1>
  //   </div>
  // );


  const [generateExcuse  , setGenerateExcuse]=useState("")

  const fetchExcuse= (excuse)=>{
    Axios.get(`https://excuser-three.vercel.app/v1/excuse/${excuse}/`).then((res)=>{
      setGenerateExcuse(res.data[0].excuse)
    })
  }

  return(
    <div className='App'>
      <h1>Generate an excuse</h1>
      <button onClick={()=>fetchExcuse("party")}>party</button>
      <button onClick={()=>fetchExcuse("family")}>family</button>
      <button onClick={()=>fetchExcuse("office")}>office</button>
      <p>{generateExcuse}</p>

    </div>
  );
}



export default App;
