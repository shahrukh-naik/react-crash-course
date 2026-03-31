import React from 'react'
import JobListing from './JobListing'
import { useState, useEffect } from 'react'
import Spinner from './Spinner'

const JobsLisintgs = ({ isHome = false }) => {
    const [jobs, setjobs] = useState([]);
    const [loading, setLaoding] = useState(true);

    useEffect(() => {
        let apiUrl=isHome?'/api/jobs?_limit=3':'/api/jobs';
        const fetchJobs = async () => {
            try {
                const res = await fetch(apiUrl);
                const data = await res.json();
                setjobs(data)
            } catch (error) {
                console.log(error);
            } finally {
                setLaoding(false);
            }
        }
        fetchJobs();
    }, [])

    const jobListings = isHome ? jobs.slice(0, 3) : jobs;
    return (
        <section className="bg-blue-50 px-4 py-10">
            <div className="container-xl lg:container m-auto">
                <h2 className="text-3xl font-bold text-indigo-500 mb-6 text-center">
                    {isHome ? 'Recent Jobs' : 'Browse Jobs'}
                </h2>
                {
                    loading ? 
                    <Spinner /> :
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {jobs.map((job) => (
                                    <JobListing key={job.id} job={job} />
                                ))}
                            </div>
                }
            </div>
        </section>
    )
}

export default JobsLisintgs