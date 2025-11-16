import Btn from"./Btn"
let App=()=>{
  let style1={"color":"red","padding":"5px 20px","border":"2px solid yellow"}
 return(<div>
  <Btn label="click"sty={style1}/>
  <Btn label="register"sty={style1}/>
  <Btn label="login"sty={style1}/>

 </div>)
}
export default App