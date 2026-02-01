export default function StoriesPost() {
  return (
    <div className="max-w-20 w-20 h-32 overflow-hidden rounded-2xl border-2 border-gray-900 relative">
      <img src={"/default.jpg"} className="w-full h-full object-cover" />

      <div className="absolute top-0 right-0 z-10 w-full h-full p-1 bg-gray-950/50 flex flex-col justify-between items-start">
        <div className="size-11 overflow-hidden rounded-full border-1 border-blue-500 ">
          <img src={"/default.jpg"} alt="" className="size-full p-0.5 rounded-full bg-gray-800" />
        </div>

        <div>
          <p className="text-sm">O meu estado</p>
        </div>
      </div>
    </div>
  );
}
