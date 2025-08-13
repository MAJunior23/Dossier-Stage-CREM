export default function SubmitButton({ onClick, label }) {
    function search(formData) {
        const query = formData.get('query');
        alert(`Searching for: ${query}`);
    }
  return (
    <form action={search}>
    <button 
      onClick={onClick}
      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
    >
      Search
    </button>
    </form>
  );
}