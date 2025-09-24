import React, { useState } from 'react'

const Filter =({filteration})=> {
const [filter,setFilter]=useState("");

const filterNames=(e)=>{
 const name=e.target.value;
setFilter(e.target.value);
  console.log(filter);
  filteration(name);
  
}
  return (
    <div>
      <input style={{padding:"10px",borderRadius:"5px",fontSize:"1rem"}}type="text"  placeholder='filter by name' value={filter} onChange={filterNames} />
    </div>
  )
}


export default Filter;





























// import React, { useState } from 'react'
// import "../Filter/Filter.module.css"
// const Filter =({filteration})=> {
//     const [state,setState]=useState("");
//     const HandleState = (e) => {
//         const name=e.target.value;
//         setState(name);
//         filteration(name)
//     }

//   return (
//     <div>
//     <input type="text" name="" id="" placeholder='input for test' value={state}  onChange={(e)=>HandleState(e)}/>
//     </div>
//   )
// }
// export default  Filter;