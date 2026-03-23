import React, { useState } from 'react'
import { marked } from 'marked'  // ✅ matches what you installed


function App() {
  const [markdown, setMarkdown] = useState('')  
  return (
    <>
      <h2>markdown preview starter</h2>
        <textarea name="" id="" className='area' onChange={(e) => setMarkdown(e.target.value)} value={markdown}></textarea>

        <div dangerouslySetInnerHTML={{ __html: marked(markdown) }}>
          
           </div>  
    </>

  )
}

export default App
