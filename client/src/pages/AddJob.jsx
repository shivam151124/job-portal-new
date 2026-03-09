import React, { useEffect, useRef, useState } from 'react'
import Quill from 'quill';
import { JobCategories, JobLocations } from '../assets/assets';
import axios from 'axios';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';

const AddJob = () => {

    const [title, setTitle] = useState('');
    const [location, setLocation] = useState('Bangalore');
    const [category, setCategory] = useState('Programming');
    const [level, setLevel] = useState('Beginner Level');
    const [salary, setSalary] = useState();

    const editorRef = useRef(null)
    const quillRef = useRef(null)

    const { backendUrl,companyToken } = useContext(AppContext);

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            
            const description = quillRef.current.root.innerHTML;

            const { data } = await axios.post(backendUrl + '/api/company/post-job', 
                {title,description,location,category,level,salary},
                {headers:{token:companyToken}}
            )

            if (data.success) {
                toast.success(data.message)
                setTitle('')
                setSalary(0)
                quillRef.current.root.innerHTML = ''
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }

    }

    useEffect(() => {
        //Initialize Quill only once when the component mounts
        if(quillRef.current && editorRef.current) return;

        quillRef.current = new Quill(editorRef.current, {
            theme: 'snow',
            placeholder: 'Enter job description here...'
        })
    }, [])

  return (
    <form onSubmit={onSubmitHandler} className='container p-4 flex flex-col gap-3 w-full items-start'>

        <div className='w-full'>
            <p className='mb-2'>Job Title</p>
            <input value={title} onChange={e => setTitle(e.target.value)} type='text' placeholder='eg. Frontend Developer' required 
            className='w-full border-2 border-gray-300 rounded px-3 py-2 max-w-lg'
            />
        </div>

        <div className='w-full max-w-lg'>
            <p className='my-2'>Job Description</p>
            <div ref={editorRef}>

            </div>
        </div>

        <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>

            <div>
                <p className='mb-2'>Job Category</p>
                <select className='w-full px-3 py-2 border-2 border-gray-300 rounded' value={category} onChange={e => setCategory(e.target.value)} required>
                    {JobCategories.map((category,index) => (
                        <option key={index} value={category}>{category}</option>
                    ))}
                </select>
            </div>

             <div>
                <p className='mb-2'>Job Location</p>
                <select className='w-full px-3 py-2 border-2 border-gray-300 rounded' value={location} onChange={e => setLocation(e.target.value)} required>
                    {JobLocations.map((location,index) => (
                        <option key={index} value={location}>{location}</option>
                    ))}
                </select>
            </div>

             <div>
                <p className='mb-2'>Job Level</p>
                <select className='w-full px-3 py-2 border-2 border-gray-300 rounded' value={level} onChange={e => setLevel(e.target.value)} required>
                    <option value='Beginner Level'>Beginner Level</option>
                    <option value='Intermediate Level'>Intermediate Level</option>
                    <option value='Senior Level'>Senior Level</option>
                </select>
            </div>
             
        </div>

        <div>
            <p className='mb-2'>Job Salary</p>
            <input min={0} className='w-full px-3 py-2 border-2 border-gray-300 rounded sm:w-[120px]' value={salary} onChange={e => setSalary(e.target.value)} type='Number' placeholder='eg. 50000' required />
        </div>
        
        <button type='submit' className='w-28 py-3 mt-4 bg-black text-white rounded'>ADD</button>

    </form>
  )
}

export default AddJob