import React from 'react'
import { useState, useEffect, useRef } from 'react'
import { ToastContainer, toast } from 'react-toastify';
import addImage from '../assets/plus.png';
import copyImage from '../assets/copy.png';
import deleteImage from '../assets/trash.png';
import editImage from '../assets/edit.png';
import updateImage from '../assets/updated.png';

const Manager = () => {


    const PostData = async (data) => {
        let response = await fetch('http://localhost:3000/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
    }

    const DeleteData = async (data) => {
        let response = await fetch('http://localhost:3000/', {
            method: 'DELETE',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
    }

    const PutData = async (data) => {
        let response = await fetch('http://localhost:3000/', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
    }


    const [showPass, setShowPass] = useState(false)
    const [form, setform] = useState([])
    const [editIndex, setEditIndex] = useState(-1)
    const siteRef = useRef()
    const userRef = useRef()
    const passRef = useRef()
    const addRef = useRef()
    const updateRef = useRef()

    const fetchData = async () => {
        let res = await fetch('http://localhost:3000/');
        let data = await res.json();
        setform(data)
    }

    useEffect(() => {
        fetchData()
    }, [])


    const handleShow = (e) => {
        e.preventDefault()
        setShowPass(!showPass)
    }

    const handleSubmit = () => {
        let newForm = [...form]
        let flag = false
        for (let e of newForm) {
            if (e.site == siteRef.current.value) {
                flag = true
            }
        }
        if (!flag) {
            let data = {
                site: siteRef.current.value,
                username: userRef.current.value,
                password: passRef.current.value,
            }
            newForm.push(data)
            setform(newForm)
            PostData(data)
        }
    }

    const handleCopy = (text) => {
        navigator.clipboard.writeText(text)
        toast('🦄 Copied to Clipboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
        });
    }

    const handleDelete = (site) => {
        let newForm = [...form]
        let index = newForm.findIndex(e => {
            return e.site == site
        })
        let data = newForm[index]
        newForm.splice(index, 1)
        setform(newForm)
        DeleteData(data)
    }

    const handleUpdate = (e) => {
        e.preventDefault();
        let newForm = [...form];
        let data = []
        data.push(newForm[editIndex])
        const updated = {
            site: siteRef.current.value,
            username: userRef.current.value,
            password: passRef.current.value,
        };
        data.push(updated)
        const oldSite = newForm[editIndex].site;
        let flag = false
        if (oldSite != siteRef.current.value) {
            for (let item of newForm) {
                if (item.site == siteRef.current.value) {
                    flag = true
                }
            }
        }
        if (!flag && siteRef.current.value.length >= 1 && userRef.current.value.length >= 1 && passRef.current.value.length >= 1) {
            newForm[editIndex] = updated
            setform(newForm)
            PutData(data)
            siteRef.current.value = '';
            userRef.current.value = '';
            passRef.current.value = '';
            addRef.current.style.display = 'flex'
            updateRef.current.style.display = 'none'
        }
    }

    const handleEdit = (site, username, password) => {
        let index = form.findIndex((e) => {
            return e.site === site
        }
        );
        setEditIndex(index)
        siteRef.current.value = site;
        userRef.current.value = username;
        passRef.current.value = password;
        addRef.current.style.display = 'none';
        updateRef.current.style.display = 'flex';
    };
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={true}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
            />

            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#f0f0f0_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f0_1px,transparent_1px)] bg-[size:6rem_4rem]"><div className="absolute bottom-0 left-0 right-0 top-0 bg-[radial-gradient(circle_500px_at_50%_200px,#C9EBFF,transparent)]"></div></div>
            <div className="container flex flex-col gap-9 mx-auto mt-6 mb-20 bg-slate-200 w-250 rounded-xl py-5">
                <div className="header flex items-center flex-col gap-3">
                    <div className="heading font-bold text-4xl text-green-500">
                        <h1>Passowrd Manager</h1>
                    </div>
                    <p className='text-green-400 text-lg'>Manager your passwords here</p>
                </div>
                <form className='flex flex-col gap-5' action={handleSubmit}>
                    <div className="site mx-10">
                        <input required ref={siteRef} className='w-full bg-white rounded-2xl text-black p-2 text-xl border-2 border-green-500 outline-0' name='site' type="text" placeholder='Enter Website URL' />
                    </div>
                    <div className='mx-10 flex justify-between'>
                        <div className="username w-1/2">
                            <input required ref={userRef} className='w-full bg-white rounded-2xl text-black p-2 text-xl border-2 border-green-500 outline-0' name='username' type="text" placeholder='Enter Username' />
                        </div>
                        <div className="password w-90 relative">
                            <input required ref={passRef} className='w-full bg-white rounded-2xl text-black p-2 pr-20 text-xl border-2 border-green-500 outline-0' name='password' type={(showPass) ? 'text' : 'password'} placeholder='Enter Password' />
                            <button onClick={handleShow} className='absolute top-0 right-0 cursor-pointer bg-green-400 p-3 rounded-2xl text-white font-bold hover:bg-green-700'>{(showPass) ? 'hide' : 'show'}</button>
                        </div>
                    </div>
                    <button ref={addRef} className='flex gap-1 px-2.5 py-3 bg-green-400 w-40 rounded-full mx-auto text-white hover:bg-green-700 cursor-pointer'>
                        <img className='w-6 h-6' src={addImage} alt="" />
                        <p className='font-bold'>Add Password</p>
                    </button>
                    <button onClick={handleUpdate} ref={updateRef} className='gap-2 px-2.5 py-3 bg-green-400  rounded-full mx-auto text-white hover:bg-green-700 cursor-pointer hidden'>
                        <img className='w-6 h-6' src={updateImage} alt="" />
                        <p className='font-bold'>Update Password</p>
                    </button>
                </form>
                <div className="data flex flex-col gap-4">
                    <div className="heading">
                        <h1 className='mx-10 font-bold text-2xl text-black'>Your Passwords</h1>
                    </div>
                    <div className="table mx-10">
                        <table className='w-full overflow-hidden rounded-xl'>
                            <thead className='bg-green-700 text-white'>
                                <tr>
                                    <th className='py-2'>Website</th>
                                    <th className='py-2'>Username</th>
                                    <th className='py-2'>Password</th>
                                    <th className='py-2'>Actions</th>
                                </tr>
                            </thead>
                            <tbody className='bg-green-300'>
                                {form.map(e => {
                                    return (<tr key={e.site}>
                                        <td className='py-2 flex gap-2 justify-center items-center group'>
                                            <a href={e.site} target='_blank'>{e.site}</a>
                                            <img onClick={() => handleCopy(e.site)} className='w-6 h-6 opacity-0 group-hover:opacity-100 cursor-pointer' src={copyImage} alt="" />
                                        </td>
                                        <td className='py-2'>
                                            <div className='flex gap-2 justify-center items-center group'>
                                                {e.username}
                                                <img onClick={() => handleCopy(e.username)} className='w-6 h-6 opacity-0 group-hover:opacity-100 cursor-pointer' src={copyImage} alt="" />
                                            </div>
                                        </td>
                                        <td className='py-2'>
                                            <div className='flex gap-2 justify-center items-center group'>
                                                {"*".repeat(e.password.length)}
                                                <img onClick={() => handleCopy(e.password)} className='w-6 h-6 opacity-0 group-hover:opacity-100 cursor-pointer' src={copyImage} alt="" />
                                            </div>
                                        </td>
                                        <td>
                                            <div className="actions flex items-center justify-center gap-2">
                                                <img onClick={() => handleDelete(e.site)} className='w-6 h-6 cursor-pointer' src={deleteImage} alt="" />
                                                <img onClick={() => handleEdit(e.site, e.username, e.password)} className='w-6 h-6 cursor-pointer' src={editImage} alt="" />
                                            </div>
                                        </td>
                                    </tr>)
                                })}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Manager
