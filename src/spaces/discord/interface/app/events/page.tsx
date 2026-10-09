function Content() {
  return (
    <div className='flex-5 p-4 border rounded-xl'>Content</div>
  )
}

function Details() {
  return (
    <div className='flex-3 p-4 border rounded-xl'>Details</div>
  )
}

export default function Events() {
  return (
    <>
      <Content />
      <Details />
    </>
  );
}
