import React, { useRef, useState } from 'react'
import Card from './Card'

const Foreground = () => {
  const ref = useRef(null)
  const data = [
    {
      desc: "Project proposal document for client onboarding and initial requirements.",
      filesize: "1.2mb",
      close: true,
      tag: { isOpen: true, tagtitle: "Download PDF", tagcolor: "green" },
    },
    {
      desc: "UI design assets exported from Figma for the mobile application.",
      filesize: "4.8mb",
      close: true,
      tag: { isOpen: true, tagtitle: "View Assets", tagcolor: "blue" },
    },
    {
      desc: "Final semester report including research, charts, and references.",
      filesize: "2.3mb",
      close: true,
      tag: { isOpen: false, tagtitle: "Upload Report", tagcolor: "green" },
    },
  ];
  return (
    <>
       <div ref={ref}  className="fixed w-full h-full z-[3] top-0 left-0 flex gap-10 flex-wrap p-5">
        {data.map((item, index)=>(
          <Card data={item} reference={ref}/>
        ))}
       </div>
    </>
  )
}

export default Foreground
