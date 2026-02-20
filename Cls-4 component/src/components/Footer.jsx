import React from "react";

class Footer extends React.Component{
    render(){ // idhuvum same as function mathiri dhan but class kulla irukurah nala idhu render() method class oda property

        console.log(this.props); // Inga this pointer use pani variable ah vangurom 
        return(
            <>
            <footer>
                FOOTER - LICSENCE @ 2025
            </footer>
            </>
        )

    }
}

export default Footer;