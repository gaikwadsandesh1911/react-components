import { useToast } from "../context/toast/useToast";

export default function RegistrationForm() {

  const {showToast} = useToast();

  function handleSubmit(e) {
    e.preventDefault();
    showToast("Register successfullly...");
  };

  return (
    <div className="py-10 px-2">
      <div className="max-w-md w-full mx-auto border border-gray-300 rounded-lg bg-gray-50 p-4">
        <form onSubmit={handleSubmit}>

          <div className="text-center">
            <h1 className="text-2xl">Sign up</h1>
            <p>Join us today and get started.</p>
          </div>

          <div className="my-5">
            <label htmlFor="" className="block">
              FullName
            </label>
            <input
              type="text"
              placeholder="Sandesh Gaikwad"
              className="border rounded-lg outline-none px-4 py-1 w-full "
            />
          </div>

          <div className="mb-5 grid gap-3 sm:grid-cols-1 md:grid-cols-2">
            <div>
              <label htmlFor="" className="block">
                email
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                className="border rounded-lg outline-none px-4 py-1 w-full"
              />
            </div>
            <div>
              <label htmlFor="" className="block">
                password
              </label>
              <input
                type="password"
                className="border rounded-lg outline-none px-4 py-1 w-full"
              />
            </div>
          </div>

          <div className="mb-5">
            <button className="cursor-pointer rounded-lg px-4 py-1.5 w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white text-lg font-semibold">Register</button>
          </div>

        </form>
      </div>
    </div>
  );
}
