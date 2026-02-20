### Routing 

# Routing na ena ?? idhu oda main goal ena ?

1. Routing na page aah route pananum , 

2. Route oda main goal ae single page application 

3. Oru page la irundhhu inoru page porathuku ... load aga kodathu 

## Adha possible aaka dhan namma oru library use pandrom 

=> react-router-dom 

# idhula 4 visiyam import pananum 

1. Browser Router (Router) 

1.1 Link (Act as a <a> Tag ) <Link to="/">

2. Routes (Manage the Route , If same path it display first one )

3. Route => two props (path="" , element={})

# Structure : 

<Router>
    <Routes>
        <Route path= "" element={}>
    <Routes/>
<Router/>

# Route Parameter 

idhuku vandhu Namma link la oru value ah pass panuvom adhu route la pogum , andha route la pora value ah andha component la use panalam 

1. Adhuku Oru hook use panuvom react-router la 

# UseParams() 

idhula route pandra value receive agum namma destructure pani use panikalam 


Eg : 

let {Route la kudutha :name} = Useparams

## Nested Route 

1. Nested Route pandra Route ah <Route> inside dhan nested Route kudukanum </Route>

2. Nested Route self close tag 

3. Parent kooda child sendhu render aga , index element use panuvom 

Eg : <Route index element={<list />} /> 

Self closed tag ellamey Child la 

Index pana component ah run pandrathu Andha main component la <Outlet /> use panuvom ! 

# Event Navigate

useNavigate()

indha hook ah use pani dhan namma navigate kudukanum 

idha function kula kuduka kodathu !! 

Eg 

navigate = useNavigate()

navigate("/")