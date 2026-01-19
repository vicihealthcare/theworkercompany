import heroImage from '../assets/home-photo.d.v1588780264.jpg'

export function Hero() {
  return (
    <div
      className="relative h-80 md:h-[33rem] bg-no-repeat bg-cover bg-center"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >

      <div className="absolute inset-0 bg-black/40"></div>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-8">INSURANCE FOR EVERYTHING</h1>
        <div className="flex flex-col sm:flex-row gap-4">
          <button className="bg-red-500 hover:bg-red-600 text-white font-bold py-3 px-8 rounded transition">
            REQUEST QUOTE
          </button>
          <button className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-8 rounded transition">
            LEARN MORE
          </button>
        </div>
      </div>
    </div>
  );
}
