//internal css practice 




function About(){
    const headingstyles ={
        color:"red",
        fontWeight:"bold",
        fontSize:"80px"
    } 
    const p1styles={
        fontStyle:"italic"
    }

    const imagestyles={
        width: "300px",
        height: "200px",
        borderRadius:"20px"
    }

    return(
        <div>
            <h1 style={headingstyles}>shop vibe offers </h1>
            <p style={p1styles}>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Nostrum repellendus esse quod hic error harum ipsum a voluptatum numquam quisquam aliquam illo quam labore maxime repellat, facere nam ex natus!</p>
            <button>view offers</button>

            <img src="images/cont1.png" alt="" style={imagestyles} />
        </div>

    );








}

export default About;