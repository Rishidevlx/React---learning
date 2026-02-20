import './App.css'
import Content from './components/content';
import Content_two from './components/Content 2';
import Footer from './components/Footer';
import Header from './components/Header'


function App() {

  let user = "Rishi"; 
  return(
    
    <>
    {/* uname nu oru attribute ah react la property nu soluvom , adhula namma variable ah send panuvom  */}

    <Header Uname = {user} /> 

    <Content />
    <Content_two />
    <Footer Uname = "Poos" />
    
    </>
  )
}

export default App
