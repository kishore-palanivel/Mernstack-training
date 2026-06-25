const skills=["html","css","javascript"];
for(let i=0;i<3;i++){
    console.log(skills[i]);
}

skills.map((i,index)=>(console.log("Index: "+index+" Skill: "+i)));

const hiker_oxygen=[98.4,97.2,96.5,95.8,94.1];

hiker_oxygen.map((level)=>{
    console.log(level/2)
})

for(let i=0;i<3;i++){
    console.log(skills[i].toUpperCase());
}

skills.map((word)=>{
    console.log(word.toUpperCase())
})

function map(){
    const skills=["html","css","javascript"];
    const age=31

    return (
        <>
        <h2>Map Component</h2>
        <ul>
            {skills.map((up)=>(
                <li>{up}</li>
            ))
            }
        </ul>
        <h3>{age>=18 ? "Eligible" : "Not Eligible"}</h3>
        </>
    )
}
