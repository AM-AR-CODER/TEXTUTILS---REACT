import React from 'react'

export default function About(props) {

    // const [myStyle, setMyStyle] = useState({
    //     color : 'black',
    //     backgroundColor : 'white'
    // })
    

    let myStyle = {
      color: props.mode === 'dark'?'white':'#020236',
      backgroundColor: props.mode === 'dark'?'#020236':'white'
    }
    

  return (
    <div className= "container my-5" style={myStyle}>
        <h1>About US</h1>
        <div className="accordion my-4" style={myStyle}>
  <details className="accordion-item" name="accordionExample" open>
    <summary className="accordion-header" style={myStyle}>
      <strong>Analyze your Text</strong>

      <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div className="accordion-body" style={myStyle}>
      TextUtils gives you a quick and efficient way to analyze and format your text. It provides instant word count, character count, and estimated reading time, while letting you convert text to uppercase, lowercase, or title case, remove extra spaces, clear the editor, and copy your formatted text straight to the clipboard.
    </div>
  </details>
  <details className="accordion-item" name="accordionExample">
    <summary className="accordion-header" style={myStyle}>
      <strong>Free to Use</strong>
      <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div className="accordion-body" style={myStyle}>
      TextUtils is a completely free text analysis tool that delivers instant character and word count statistics with no account, paywall, or installation required. Because all processing happens directly in your browser, it offers a fast and practical way to draft and verify text that has strict word or character limits.
    </div>
  </details>
  <details className="accordion-item" name="accordionExample">
    <summary className="accordion-header" style={myStyle}>
      <strong>Browser Compatibility</strong>
      <svg className="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div className="accordion-body" style={myStyle}>
      TextUtils works smoothly across web browsers such as Chrome, Firefox, Safari, and Opera. It is well suited for checking character and word counts across essays, blog posts, books, Facebook posts, PDF documents, and Excel files.
    </div>
  </details>
</div>

</div>
  )
}
