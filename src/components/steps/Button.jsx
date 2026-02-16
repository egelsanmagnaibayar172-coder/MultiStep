export const StepButtons = ({ handlePrev, handleClick }) => {
  return (
    <div className="mt-6 flex gap-4">
      <button
        onClick={handlePrev}
        className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
      >
        Previous
      </button>
      <button
        onClick={handleClick}
        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
      >
        Continue
      </button>
    </div>
  );
};
