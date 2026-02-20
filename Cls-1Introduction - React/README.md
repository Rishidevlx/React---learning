### Introduction Of React & Files 

## How its works 

1. index.html dhan base , idhula ulla <div id="root"></div> tag kulla dhan all the components & files and all pages vum load agum 

2. module use pani main.jsx ah use panirupom 

3. main.jsx la dhan all components ah vum import  panirupom !! using CreateRoot() 

# For Eg : createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

4. StrictMode na vera onum ila error detect pannum , strictMode kula dhan all module ah vum call panirupom 