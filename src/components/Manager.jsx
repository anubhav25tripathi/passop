import React from 'react';
import { useRef ,useState, useEffect} from 'react';
import {v4 as uuidv4} from 'uuid';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
const Manager = () => {
    const ref= useRef();
    const passwordref = useRef();
    const [form, setForm] = useState({site: "", username: "", password: ""});
    const [passwordarray, setPasswordarray] = useState([]);
    useEffect(()=>{
        let passwords = localStorage.getItem("passwords");
        if(passwords){
            setPasswordarray(JSON.parse(passwords))
        }
    },[])
    const showpassword = () => {
        //   alert("your password added successfully");
         if(ref.current.src.includes("Icons/eye.png")){
            ref.current.src="Icons/eyecross.png"
            passwordref.current.type="text"
         }
         else {
            ref.current.src="Icons/eye.png"
            passwordref.current.type="password"
         }
    }
    const savechange = (e) => {
        const { name, value } = e.target
        setForm((prev) => ({ ...prev, [name]: value }))
    }
    const savepassword=()=>{
        if(form.site && form.username && form.password){
            setPasswordarray([...passwordarray,{...form, id: uuidv4()}])
            localStorage.setItem("passwords", JSON.stringify([...passwordarray, {...form, id: uuidv4()}]))
            setForm({site: "", username: "", password: ""})
            toast('Password saved !',{
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            });
        }
    }
    const deletepassword = (id) => {
        let c=confirm("Are you sure you want to delete this password?");
        if(!c) return;
        const updatedPasswords = passwordarray.filter(item => item.id !== id);
         toast('Password deleted succsesfully!',{
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
            });
        setPasswordarray(updatedPasswords);
        localStorage.setItem("passwords", JSON.stringify(updatedPasswords));
       
    }
    const editpassword = (id) => {
        const passwordToEdit = passwordarray.find(item => item.id === id);
        if (passwordToEdit) {
            setForm({
                site: passwordToEdit.site,
                username: passwordToEdit.username,
                password: passwordToEdit.password
            });
            setPasswordarray(passwordarray.filter(item => item.id !== id));
        }
    }
    const copytext = (text) => {
       toast('copied to clipboard',{
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            });
            navigator.clipboard.writeText(text)
       
    }
    return (
        <>
        <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false}
             newestOnTop={false}
             rtl={false}
             pauseOnFocusLoss
             draggable 
             pauseOnHover
              theme="dark"
             transition= "Bounce"
            />
       
            <ToastContainer/>
        <div>
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),
            linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
        
        </div>
        <div className="px-20 md:mycontainer my-2 min-h-[65vh]">
            <h1 className='text-4xl text font-bold text-center'>
                <span className='text-green-700'> &lt; </span>
                <span>Pass</span><span className='text-green-700'>OP/&gt;</span>

            </h1>
            <p className='text-green-900 text-lg text-center'>Your own Password Manager</p>
            <div className="text-black flex flex-col p-4 gap-8 items-center">
                <input value={form.site} placeholder="Enter website URL"className="rounded-full border border-green-500 w-full p-4 py-1" onChange={savechange} type="text" name="site" id="site" />
                <div className="flex flex-col md:flex-row w-full justify-between gap-8">
                    <input value={form.username} placeholder='enter username' className='rounded-full border border-green-500 w-full p-4 py-1' onChange={savechange} name="username" type="text" id="username" />
                    <div className='relative '>
                        <input ref={passwordref} value={form.password} placeholder='enter password' className='rounded-full border border-green-500 w-full p-4 py-1' onChange={savechange}  name="password" type="password" id="password" />
                        <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showpassword}><img ref={ref} className='p-1' width={26} src="Icons/eye.png" alt="eye" /></span>
                    </div>
                </div>
                 <button className='flex justify-center item-center gap-2 bg-green-400
                  hover:bg-green-300 rounded-full px-8 py-2 w-fit border border-green-900' onClick={savepassword}>
                   <lord-icon
                       src="https://cdn.lordicon.com/efxgwrkc.json"
                       trigger="hover">
                    </lord-icon> 
                    <div>Save</div>
                </button>
                
            </div> 
            <div className='passwords'>
                    <h1 className='font-bold text-2xl py-4 my-4'>your passwords</h1>
                    {passwordarray.length === 0 && <p className='text-center text-red-500'>No passwords saved yet</p>}
                    {passwordarray.length>0 && 
                <table className='text-black w-full' >
                    <thead className='text-center w-full'>
                        <tr className='bg-green-200 w-full '> 
                            <th className='p-4'>Website</th>
                            <th className='p-4'>Username</th>
                            <th className='p-4'>Password</th>
                            <th className='p-4'>Action</th>
                        </tr>
                    </thead>
                    <tbody className='bg-green-100'>
                        {passwordarray.map((item, index) => (
                            <tr key={index}> 
                                <td onClick={()=> {copytext(item.site)}} className='py-2 border border-white text-center w-32 '><a  href={item.site} target='_blank'>{item.site}</a>
                                {/* <img className='w-4 h-4' src="https://uxwing.com/wp-content/themes/uxwing/download/file-and-folder-type/copy-link-icon.svg" alt="Copy Link icon"></img> */}
                                </td>
                                <td className='py-2 border border-white text-center w-32'>{item.username}</td>
                                <td className='py-2 border border-white text-center w-32'>{item.password}</td>
                                <td className='py-2 border border-white text-center w-32'>
                                    <span className='cursor-pointer mx-1' onClick={() => editpassword(item.id)}><lord-icon
                                          src="https://cdn.lordicon.com/exymduqj.json"
                                          trigger="hover"
                                          style={{"width":"25px","height":"25px"}}
                                        >
                                    </lord-icon></span>
                                    <span className='cursor-pointer mx-1' onClick={() => deletepassword(item.id)}>
                                        <lord-icon
                                          src="https://cdn.lordicon.com/jzinekkv.json"
                                          trigger="hover"
                                          style={{"width":"25px","height":"25px"}}>
                                        </lord-icon>
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>}
                </div>
               
        </div>
        </>
    )
}
export default Manager;