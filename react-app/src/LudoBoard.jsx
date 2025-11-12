import {useState} from "react";
export default function LudoBoard(){
let [moves ,  setMoves]= useState({blue:0,yellow:0,green:0,red:0})

let updateBlue = ()=>{
    // console.log(`moves.blue = ${moves.blue}`);
   setMoves((prevMoves) => {
   return {...prevMoves, blue:prevMoves.blue +1}
   })
} 
let updateyellow= ()=>{
    // console.log(`moves.blue = ${moves.yellow}`);
   setMoves((prevMoves) => {
   return {...prevMoves, yellow:prevMoves.yellow +1}
   })
} 
let updategreen = () =>{
    // console.log(`moves.green= ${moves.green}`);
    setMoves((prevMoves)=>{
    return {...prevMoves, green:prevMoves.green+1}
    })
}
let updateRed =  () =>{
    // console.log(`moves.red = ${moves.red}`);
    setMoves((prevMoves)=>{
    return {...moves, red:prevMoves.red+1}
    })
}
    return(
        <div>
          <p>Game Begains</p>

          <div className="board">
          <p> Blue Moves = {moves.blue}</p>
          <button style = { {backgroundColor:"blue"}} onClick={updateBlue}>+1</button>
          <p> Yellow Moves ={moves.yellow} </p>
          <button style={{backgroundColor:"yellow"}} onClick={updateyellow}>+1</button>
           <p> Green Moves={moves.green}</p>
          <button style={{backgroundColor:"green"}} onClick={updategreen}>+1</button>
           <p> Red Moves = {moves.red}</p>
          <button style={{backgroundColor:"red"}} onLongPress={updateRed}>+1</button>
          </div>
        </div>
    )
}