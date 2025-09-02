import React, { useEffect, useRef, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { v4 as uuidv4 } from "uuid";

const Manager = () => {
  const ref = useRef();
  const [form, setForm] = useState({ site: "", username: "", password: "" });
  const [passArr, setpassArr] = useState([]);
  const [showpassword, setShowpassword] = useState(false);

  const getPasswords = async () => {
    let req = await fetch("http://localhost:3000/");
    let passwords = await req.json();
    
    setpassArr((passwords));
  };

  useEffect(() => {
    getPasswords();
  }, []);

  const showPass = () => {
    setShowpassword(!showpassword);
  };

  const handlecopy = (text) => {
    toast("✅ Copied to Clipboard", {
      position: "top-right",
      autoClose: 2000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      theme: "dark",
    });
    navigator.clipboard.writeText(text);
  };

  const savePass =async() => {
    if (!form.site || !form.username || !form.password) {
      toast("Please fill all fields", {});
      return;
    }

    await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id  : form.id }),
    })
    

    const newId = uuidv4();
    const updated = [...passArr, { ...form, id: newId }];
    setpassArr(updated);
    let res=  await fetch("http://localhost:3000/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ ...form, id: newId }),
  })
      
   
    // localStorage.setItem("passwords", JSON.stringify(updated));
    setForm({ site: "", username: "", password: "" });
    toast("✅ Saved successfully", {
      position: "top-right",
      autoClose: 2000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      theme: "dark",
    });
  };

  const deletePass = async(id) => {
    toast("✅ Deleted successfully", {
      position: "top-right",
      autoClose: 2000,
      closeOnClick: true,
      pauseOnHover: false,
      draggable: true,
      theme: "dark",
    });
    let c = confirm("Do you really want to delete this Password ");
    if (c) {
      const updated = passArr.filter((item) => item.id !== id);
      setpassArr(updated);
      // localStorage.setItem("passwords", JSON.stringify(updated));
     await fetch("http://localhost:3000/", {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id:id }),
    })
    
      
      
    }
  };

  const editPass = (id) => {
    setForm({...passArr.filter((i) => i.id === id)[0]});
    setpassArr(passArr.filter((i) => i.id !== id));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={true}
        pauseOnFocusLoss={false}
        draggable
        pauseOnHover={false}
        theme="dark"
      />

      <div className="min-h-screen bg-black text-white overflow-hidden relative">
        <div className="absolute inset-0 z-0">
          <div className="absolute bottom-0 left-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(0,255,0,.1),transparent)]"></div>
          <div className="absolute bottom-0 right-[-20%] top-[-10%] h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_farthest-side,rgba(0,255,0,.1),transparent)]"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4">
          <div className="w-full max-w-md bg-zinc-900 p-8 rounded-lg shadow-lg border border-green-600">
            <h1 className="text-3xl text-green-400 font-bold mb-6 text-center">
              Password Manager
            </h1>

            <div className="space-y-4">
              <input
                placeholder="Enter Website URL"
                type="text"
                className="w-full p-3 rounded bg-zinc-800 text-white border border-green-600 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={form.site}
                onChange={handleChange}
                name="site"
              />
              <input
                placeholder="Enter Username"
                type="text"
                className="w-full p-3 rounded bg-zinc-800 text-white border border-green-600 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                value={form.username}
                onChange={handleChange}
                name="username"
              />
              <div className="relative">
                <input
                  placeholder="Enter Password"
                  type={showpassword ? "text" : "password"}
                  className="w-full p-3 pr-10 rounded bg-zinc-800 text-white border border-green-600 placeholder-green-400 focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={form.password}
                  onChange={handleChange}
                  name="password"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2">
                  <img
                    width={24}
                    height={24}
                    src={showpassword ? "./eye.png" : "./delete.png"}
                    alt="eye"
                    className="cursor-pointer opacity-70 hover:opacity-100 transition"
                    onClick={showPass}
                    ref={ref}
                  />
                </span>
              </div>
            </div>

            <button
              className="group mt-6 w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-500 text-black font-semibold py-2 rounded transition-all cursor-pointer"
              onClick={savePass}
            >
              <lord-icon
                src="https://cdn.lordicon.com/efxgwrkc.json"
                trigger="loop"
                style={{ width: "24px", height: "24px" }}
                className="invisible group-hover:visible"
              ></lord-icon>
              Add Password
            </button>
          </div>

          <div className="w-full max-w-4xl mt-10 px-4">
            <h2 className="text-2xl font-bold text-green-400 mb-4 text-center">
              Your Passwords
            </h2>

            {passArr.length === 0 ? (
              <div className="text-center text-gray-400">
                No passwords to show
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full table-auto border border-green-600 rounded-lg overflow-hidden bg-zinc-800 text-white">
                  <thead className="bg-green-700 text-black">
                    <tr>
                      <th className="px-4 py-2 border border-green-600">
                        Website
                      </th>
                      <th className="px-4 py-2 border border-green-600">
                        Username
                      </th>
                      <th className="px-4 py-2 border border-green-600">
                        Password
                      </th>
                      <th className="px-4 py-2 border border-green-600">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {passArr.map((item, index) => (
                      <tr
                        key={index}
                        className="hover:bg-green-900 transition-colors duration-300 text-center"
                      >
                        <td className="px-4 py-2 border border-green-600">
                          <div className="flex items-center justify-center gap-2">
                            <a
                              href={item.site}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-green-300 hover:underline break-all"
                            >
                              {item.site}
                            </a>
                            <img
                              src="copy.png"
                              alt="copy"
                              className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition-transform hover:scale-110"
                              onClick={() => handlecopy(item.site)}
                              title="Copy Website"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-2 border border-green-600">
                          <div className="flex items-center justify-center gap-2">
                            <span>{item.username}</span>
                            <img
                              src="copy.png"
                              alt="copy"
                              className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition-transform hover:scale-110"
                              onClick={() => handlecopy(item.username)}
                              title="Copy Username"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-2 border border-green-600">
                          <div className="flex items-center justify-center gap-2">
                            <span>{item.password}</span>
                            <img
                              src="copy.png"
                              alt="copy"
                              className="w-5 h-5 cursor-pointer opacity-80 hover:opacity-100 transition-transform hover:scale-110"
                              onClick={() => handlecopy(item.password)}
                              title="Copy Password"
                            />
                          </div>
                        </td>
                        <td className="px-4 py-2 border border-green-600">
                          <div className="flex items-center justify-center gap-4">
                            <img
                              src="edit.png"
                              alt="edit"
                              className="w-6 h-6 cursor-pointer opacity-90 hover:opacity-100 transition-transform hover:scale-110"
                              onClick={() => editPass(item.id)}
                              title="Edit"
                            />
                            <img
                              src="bin.png"
                              alt="delete"
                              className="w-6 h-6 cursor-pointer opacity-90 hover:opacity-100 transition-transform hover:scale-110"
                              onClick={() => deletePass(item.id)}
                              title="Delete"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Manager;
