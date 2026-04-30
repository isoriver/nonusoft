export default function Hero({ title, subtitle, buttonText, onButtonClick }) {
  return (
    <div className="bg-blue-600 min-h-screen flex flex-col items-center justify-center text-center px-6">
      <h1 className="text-white text-5xl font-bold mb-4">{title}</h1>
      <p className="text-blue-100 text-xl mb-8">{subtitle}</p>
      <button
        onClick={onButtonClick}
        className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold text-lg hover:bg-blue-50"
      >
        {buttonText}
      </button>
    </div>
  )
}