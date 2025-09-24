import React from 'react'
import Card from '../Card/Card';

const CardList=({Namelist , deleteFunc,editCard})=> { 
  console.log(Namelist);
     
const cards=Namelist.map(({id,...otherParam})=><Card key={id}{...otherParam} id={id} deleteFunc={deleteFunc} editCard={editCard}/>
)
  return (
    <div>
     {cards} 
    </div>
  )
}
export default CardList;