### Use State : Hooks 

##  Syntax :

Const[State, setState] = useState(initial Value);

## For Example

 let [count,setCount] = useState(0);

 1. count = variable
 2. setCount = function 
 3. count variable oda value ah dhan useState(0) kulla kudukom , adhavudhu , count ku 0 value ah useState hook kula kudukanum
 
 4. initial value la namma oru functions ah vum pass panika mudium 

## Use of state : 

1. Oru func la ula data la edhachum changes irundha adha ui la show pandrathuku dhan State use agudhu.

## two types oda state iruku 

1. Local State 

2. Global State 


# how to use  : 

1. Epom ae useState oda variable ah direct ah change pana koodathu !! 

2. change pandrapa adha oru argument la pass pani dhan change pananum 

# main use of State 

1. Virtual DOM entire web ah vum render panama , andha data va matum render pani kamikum !! 

2. State content ah change pandrapa namma last state vandhu previous state ah depend pani irkurah nama arguments ah pass panikalam 

# For example : 

    setCount((precount) => (precount += 1));
    setCount((precount) => (precount += 1));
    setCount((precount) => (precount += 1));