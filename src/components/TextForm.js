import React from 'react'
import { useState } from 'react'


export default function TextForm(props) {
  
  const [text, setText] = useState("");

  const handleUpperCase = () => {
    let newText = text.toUpperCase();
    setText(newText);
    props.showAlert("Converted to UpperCase" , "success")
  }


  const handleLowerCase = () => {
    let newText = text.toLowerCase();
    setText(newText);
    props.showAlert("Converted to LowerCase" , "success")
  }

  const handleClear = ()=>{
    let newText = ''
    setText(newText)
    props.showAlert("Cleared Text" , "success")
  }

  const handleOnChange = (event) => {
    setText(event.target.value);
  }

  const handleCopy = ()=>{
    var text = document.getElementById("myBox")
    text.select();
    document.getSelection().removeAllRanges();
    navigator.clipboard.writeText(text.value)  
    props.showAlert("Text Copied" , "success")
  }

  const handleExtraSpaces = ()=>{
    let newText = text.split(/[ ]+/)
    setText(newText.join(" "))
    props.showAlert("Extra Spaces Removed" , "success")
  }
  return (
    <>
    
      <div className="container my-6" style={{color : props.mode==='light'?'black':'white'}}>
        <h1 >{props.heading}</h1>
        <div className="form-field">
          <label htmlFor="myBox" className="form-label"></label>
          <textarea className="form-control" value={text} style={{background : props.mode==='dark'?'#030341' : 'white' , color : props.mode==='light'?'black':'white'}} onChange={handleOnChange} id="myBox" rows={8}></textarea>
        </div>
        <button disabled={text.length===0} className="btn bg-info my-4" onClick={handleUpperCase}>Convert to UpperCase</button>
        <button disabled={text.length===0} className="btn bg-info my-4 mx-4" onClick={handleLowerCase} >Convert to LowerCase</button>
        <button disabled={text.length===0} className="btn bg-success" onClick={handleClear} >Clear</button>
        <button disabled={text.length===0} className="btn bg-primary mx-4" onClick={handleCopy} >Copy Text</button>
        <button disabled={text.length===0} className="btn bg-danger mx-4" onClick={handleExtraSpaces} >Remove Extra Spaces</button>
      </div>

    <div className="container" style={{color : props.mode==='light'?'black':'white'}}>
      <h1 className='my-6'>Your Text Summary</h1>
      <p>{text.split(/\s+/).filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
      <p>{0.008 * text.split(" ").filter((element)=>{return element.length!==0}).length} Minutes to Read This Text</p>
      <h2>Preview</h2>
      {text}
    </div>
    
    </>
  )
}
