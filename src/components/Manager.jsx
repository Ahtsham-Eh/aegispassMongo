import React, { useEffectEvent } from 'react'
import { useRef, useState, useEffect } from "react";
import { v4 as uuidv4 } from 'uuid';
import { ToastContainer, toast } from 'react-toastify';

function Manager() {
    const ref = useRef();
    const PasswordRef = useRef();
    const [form, setform] = useState({ site: "", username: "", password: "" });
    const [passArray, setpassArray] = useState([]);

    const getpasswords = async () => {
        let req = await fetch("http://localhost:3000/")
        let passwords = await req.json()
        setpassArray(passwords)
    }


    useEffect(() => {
        getpasswords()
    }
        , [])

    const copyText = (text) => {
        navigator.clipboard.writeText(text)
        toast('Copied To clipBoard!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
    }

    const showpass = () => {
        PasswordRef.current.type = 'password'
        if (ref.current.src.includes("icons/close.png")) {
            ref.current.src = "icons/open.png"
            PasswordRef.current.type = 'password'
        }
        else {
            ref.current.src = 'icons/close.png'
            PasswordRef.current.type = 'text'
        }
    }
    const handlechange = (e) => {
        setform({ ...form, [e.target.name]: e.target.value })
    }
    const savepass = async () => {
        toast('Passowrd Saved!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        setpassArray([...passArray, { ...form, id: uuidv4() }])
        // localStorage.setItem('passwords', JSON.stringify([...passArray, { ...form, id: uuidv4() }]))
        // console.log(passArray, form)
        let res = fetch("http://localhost:3000/", { method: "POST", headers: { "Content-Type": "application/json", body: JSON.stringify({ ...form, id: uuidv4()}) } })
        setform({ site: "", username: "", password: "" })
    }
    const editpassword = (id) => {
        toast('Password Edited!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        setform(passArray.filter(item => item.id === id)[0])
        setpassArray(passArray.filter(item => item.id !== id))
        // localStorage.setItem('passwords', JSON.stringify([...passArray, { ...form, id: uuidv4() }]))
    }
    const deletepassword = async  (id) => {
        toast('Password Deleted!', {
            position: "top-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",
        });
        setpassArray(passArray.filter(item => item.id !== id))
        let a = confirm("Do You Want To Delte This Password!")
        if (confirm) {
             let res = fetch("http://localhost:3000/", { method: "DELETE", headers: { "Content-Type": "application/json", body: JSON.stringify({ ...form, id}) } })
            // localStorage.setItem('passwords', JSON.stringify(passArray.filter(item => item.id !== id)))
            console.log(passArray, form)
        }
    }


    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
            <div className="absolute top-0 z-[-2] h-screen w-screen bg-gray-400 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.3),rgba(255,255,255,0))]"></div>
            <div className="w-max-3xl mx-auto p-6">
                <div className='logo  text-cyan-5 text-2xl py-2 font-extrabold p-4 text-center'>
                    <span className="text-red-900">&lt; </span>
                    Aegis
                    <span className='text-yellow'>Pass</span>
                    <span className="text-red-900"> /&gt;</span>
                </div>
                <p className='text-black py-2 text-center'>Your Own Password Manager</p>
                <div className="text-white  border border-white py-2 flex flex-col p-4 gap-7 items-center">
                    <input value={form.site} onChange={handlechange} placeholder='Enter Website URL' className='rounded-full bg-white w-full px-2.5 text-black  border border-amber-900 py-2 outline-0' type="text" name='site' />
                    <div className="flex w-full justify-between gap-3">
                        <input value={form.username} onChange={handlechange} placeholder='Enter Username' className='rounded-full bg-white w-full px-2.7 text-black  border border-amber-900 Fpy-2 outline-0' type="text" name='username' />
                        <div className="relative w-2xs">
                            <input ref={PasswordRef} value={form.password} onChange={handlechange} placeholder='Enter Password' className='rounded-full bg-white border border-amber-900 w-full px-2.5 text-black py-2 outline-0' type="password" name='password' />
                            <span className='absolute right-0 text-black cursor-pointer py-1' onClick={showpass} >
                                <img ref={ref} className='my-1 mx-2' width={23} src="icons/open.png" alt="show" />
                            </span>
                        </div>
                    </div>
                    <button onClick={savepass} className='cursor-pointer flex justify-center items-center text-black  border border-amber-900 bg-white rounded-full w-fit px-2 py-1'>
                        <lord-icon
                            src="https://cdn.lordicon.com/efxgwrkc.json"
                            trigger="hover"
                            colors="primary:#911710">
                        </lord-icon>
                        Save Password</button>
                </div>
                <div className="passlist">
                    <h2 className='text-black font-extrabold text-2xl py-4'>Your Passwords:</h2>
                    {passArray.length === 0 && <div className="text-center text-black">No Passwords Yet</div>}
                    {passArray.length !== 0 && (
                        <table className="table-auto bg-black w-full rounded-md overflow-hidden">
                            <thead className="text-white border border-white py-2">
                                <tr>
                                    <th className="p-2">Website</th>
                                    <th className="p-2">Username</th>
                                    <th className="p-2">Password</th>
                                    <th className="p-2">Action</th>
                                </tr>
                            </thead>
                            <tbody className="bg-gray-500">
                                {passArray.map((item, index) => (
                                    <tr key={index}>
                                        <td className="text-center border border-white py-2 text-white">
                                            <div className="flex items-center justify-center">
                                                {item.site}
                                                <div className='cursor-pointer' onClick={() => { copyText(item.site) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                                                        trigger="hover"
                                                        colors="primary:#fffff"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center border border-white py-2 text-white">
                                            <div className="flex items-center justify-center">
                                                {item.username}
                                                <div className='cursor-pointer' onClick={() => { copyText(item.username) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                                                        trigger="hover"
                                                        colors="primary:#fffff"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center border border-white py-2 text-white">
                                            <div className="flex items-center justify-center">
                                                {item.password}
                                                <div className='cursor-pointer' onClick={() => { copyText(item.password) }}>
                                                    <lord-icon
                                                        src="https://cdn.lordicon.com/cfkiwvcc.json"
                                                        trigger="hover"
                                                        colors="primary:#ffff"
                                                        style={{ "width": "25px", "height": "25px", "paddingTop": "3px", "paddingLeft": "3px" }}>
                                                    </lord-icon>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="text-center border border-white py-2 text-xl cursor-pointer">
                                            <span className='mx-2' onClick={() => { editpassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/exymduqj.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    state="hover-line"
                                                    colors="primary:#ffffff,secondary:#fffff"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                            <span className='mx-2' onClick={() => { deletepassword(item.id) }}>
                                                <lord-icon
                                                    src="https://cdn.lordicon.com/jzinekkv.json"
                                                    trigger="hover"
                                                    stroke="bold"
                                                    state="morph-trash-in"
                                                    colors="primary:#ffffff,secondary:#fffff"
                                                    style={{ "width": "25px", "height": "25px" }}>
                                                </lord-icon>
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div >
        </>
    )
}

export default Manager
