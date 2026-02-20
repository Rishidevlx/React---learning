### Fragment & JSX Structure

## Fragment 

1. Fragment na enana - Oru JS functions la return la namma kudukurah value ah la only one value dhan return pannum adhvum last value dhana return pannum , same adhey mathiri dhan react vum !! But namma UI ah Root ku oru APP() function vachu return pana porom so , Adhula oru div dhan namala la set pana mudium !! so adhukaga dhan vandhadhu Fragment 

# Fragment Structure : <> Code </>  , <React.Fragment><React.Fragement> 
 
2. Indha fragement kula namma multiple div cls use panikalam !! and also Idhuvum single Value(Fragment) dhan return pannum

3. div kula inoru div potu use panlaam but namma div use pana DOM oru Element create pannum !! adhu namma webapp ah slow akum but fragment use pandra nala andha <> element create agathu namma webapp vum fast ah irukanum 

--------------------------------------------------------------------------------------------------------------------------------


## JSX Structure 

1. React la Hifen(-) use pana matom only Camel Case dhan use panuvom 

# For Eg : Hifen : background-color , Camel Case : backgroundColour (second word oda first letter capital)

2. React la single tag ah irundhalum close pananum 

# For Eg : <input /> indha mathiri close pananum 

3. inline style use pana....style kula oru curly braces potu dhan access pananum use pananum 

# For Eg : style{{color: 'White' }}

4. Also varible oda value ah direct ah call panikalam using {} with html tag 