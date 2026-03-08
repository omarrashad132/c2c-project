import react from "react"
function Test({name,age,id}){
const getColor=()=>{
	if(name==='high'){return'red'}
		if(name==='medium'){return'blue'}
				if(name==='low'){return'green'}

}

	return(
	<div>
		<h1>hello,{name}</h1>
		<p>{age}</p>
		<p style={{get}}> {id}</p>
	</div>
	)
}
export default Test
// npm run dev