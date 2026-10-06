import Image from "next/image";
import Navbar from "./components/Navbar"

function Content() {
  return (
    <div className='flex-4 p-4'>Content</div>
  )
}

function Details() {
  return (
    <div className='flex-3 p-4'>Details</div>
  )
}

export default function Home() {
  return (
    <>
      <Content/>
      <Details/>
    </>
  );
}
