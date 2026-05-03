import React,{useState} from 'react';
const BasicFigure=({image,caption,onRemove})=>{
  return(
    <div>
      <img src={image} alt={caption} />
      <figcaption>{caption}</figcaption>
      <button onClick={onRemove}>remove</button>
    </div>
  )
}
const FigureList=()=>{
  const [fig,setFig]=useState([
    {id:Date.now(),image:"https://www.w3schools.com/w3images/lights.jpg",caption:"lights"},
    {id:Date.now()+1,image:"https://www.w3schools.com/w3images/nature.jpg",caption:"nature"},
  ]);
  const [newi,seti]=useState("");
  const [newc,setc]=useState("");
  const addi=()=>{
    if(newi && newc){
      setFig([...fig,{id:Date.now(),image:newi,caption:newc}]);
      seti("");
      setc("");
    }
  }
  const removei=(id)=>{
    setFig(fig.filter(f=>f.id!==id));
  }
  return(
    <div>
      <div>
      <input type="text"
      value={newi}
      onChange={(e)=>seti(e.target.value)}
      />
      <input type="text"
      value={newc}
      onChange={(e)=>setc(e.target.value)}
      />
      <button onClick={addi}>add</button>
    </div>
    <div className="grid">
      {fig.map(f=>(
        <BasicFigure
        image={f.image}
        caption={f.caption}
        onRemove={()=>removei(f.id)}/>
      ))}
    </div>
    </div>
  )
}
export default FigureList;