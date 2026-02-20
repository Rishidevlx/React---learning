## ContextAPI : idhu edhuku use agudhu na props ah vachu deep mine pana mudiyathu rombha complex , adha simplify pana dhan ContextAPI use pandranga 

# Steps in COntextAPI : 

1. Create Context 

2. Provider 

3. Consumer 

# Idhu oru global scope state 

# syntax : 

1. create context : let UserContext = createContext(); 

namma create pana variable name ah vachu dhan tag use pananum , also export vum pananum 

2. provider : <UserContext.Provider value ={{user}}>  ... Components  </UserContext> 

value la useState oda value ah kudukanum 

3. Consumer : let userdetail = useContext(usercontext)  // without destructure
              let {user} = useContext(usercontext) // with destrcture 

Consume panum bothu react la irundhu useContext nu oru value ah import pananum , provider kulla irukura ella component kulaium useContext ah import pani andha data va use panika mudium.

    Class ah irundha , adhuku neenga consumer use pani adhukula oru functions la return pananum user value ah 


# Class ku consumer Syntax : 

<Contextname.Consumer> 
{
    (state data name (user))=>{
        return(
            ... Written a tag with object values 
        )
    }
}
</Contextname.consumer> 

# Class use panum bothu entire Object ah vum display panadhu only single object value ah dhan display panum !! 

### Main use of Context API 

1. Parent la ulla oru data va...Child ku send panalam...also direct ah grand child components kum send panalam !! idhu dhan main usage of Context API 
