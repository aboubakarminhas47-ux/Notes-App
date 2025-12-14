import React, { useState } from 'react'

const App = () => {

  const [title, setTitle] = useState('')
 const [detail, setDetail] = useState('')

 const [task, setTask] = useState([])

  const formsubmit = (e)=>{
    e.preventDefault()
     console.log('Form Submitted');

     const copytask = [...task];
     copytask.push({title,detail})
       setTask (copytask) 
       console.log(task);
       

     setTitle('')
     setDetail('')
  }
  const deletenote=(idx)=>{
    const copytask =[...task]
    copytask.splice(idx,1)
    setTask(copytask)
    console.log(copytask);
    
  }

  return (
    <div className='h-screen flex flex-wrap justify-start  w-full bg-black text-white'>
      
      <form  onSubmit={(e)=>{
       formsubmit(e)
      }}
      className='lg:w-1/2 flex flex-col p-4 items-start gap-4'>
        <h1 className='text-[3vw]  font-semibold'>Add Notes</h1>
          <input  value={title}  onChange={(e)=>{
           setTitle(e.target.value);
           
          }}
           className='w-full border-2 outline-none font-medium px-5 rounded py-2'
          type="text"
           placeholder='Enter Notes Heading' 
           />
          <textarea value={detail} onChange={(e)=>{
            setDetail(e.target.value)
          }}
           className='w-full border-2 outline-none font-medium px-5 rounded py-2 h-40'
           type="text"
            placeholder='Write Details...'
            ></textarea>
          <button className='w-full border-2 outline-none font-medium px-5 py-2 rounded bg-white active:scale-95 text-black text-xl'>Add Notes</button>
      </form>
      <div className='lg:w-1/2  lg:border-l/2 border-white p-5  '>
      <h1 className='text-[2.3vw] font-semibold'>Recent Notes</h1>
      <div className='h-90 flex flex-wrap 
           items-start justify-between gap-6 '>
        {task.map((elem,idx)=>{
          return <div key={idx} className='w-44 h-54 rounded-2xl flex bg-[url("data:image/jpeg;base64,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")] object-cover flex-col  items-start relative  bg-white'>
          <h3 className='text-black text-[2vw] text-center pl-7  font-semibold'>{elem.title}</h3>
          <p className=' pl-7 text-[1.3vw] text-gray-600 pt-3'>{elem.detail}</p>
          <button onClick={()=>{
            deletenote(idx)
            
          }}
          className='bg-red-500 ml-6 mt-[6vw] active:scale:95 font-semibold px-[2vw] active:scale-95 text-xl'>Delete</button>
          </div>
        })}
      </div>
      </div>
    </div>
  )
}

export default App