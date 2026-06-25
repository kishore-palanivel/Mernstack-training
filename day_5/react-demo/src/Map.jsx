
function Map() {
    const skills =["HTML", "CSS", "JavaScript"];
    const age=19;
  return (
    <>
    <div>
      <h2>Map Component</h2>
      <ul>
        {skills.map((up) => (
            <li>{up}</li>
        ))}
      </ul>
      <h1>{age>=18 ? "Eligible":"Not Eligible"}</h1>

    </div>
    </>
  )
}

export default Map