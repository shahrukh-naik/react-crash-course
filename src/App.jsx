import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import React from 'react';
import Homepage from './pages/Homepage';
import MainLayout from './layouts/Mainlayout';
import Jobs from './pages/Jobs';
import NotFound from './pages/NotFound';
import Jobpage,{jobLoader} from './pages/Jobpage';
import AddJobPage from './pages/AddJobPage';

const App = () => {
    // console.log(newJob);
    const addJob=async(newJob)=>{
      const res=await fetch('/api/jobs',{
        method:'POST',
        headers:{
          'Content-Type':'application/json'
        },
        body:JSON.stringify(newJob),
      });
      return;
    }

    const deleteJob=async(id)=>{
      const res=await fetch(`/api/jobs/${id}`,{
        method:'DELETE',
      });
      return;
      
    }
  
  const router=createBrowserRouter(
    createRoutesFromElements(
    <Route path="/" element={<MainLayout />}>
      <Route index element={<Homepage />}/>
      <Route path="/jobs" element={<Jobs />}/>
      <Route path="/add-job" element={<AddJobPage addJobSubmit={addJob} />}/>
      <Route path="/job/:id" element={<Jobpage DeleteJob={deleteJob} />} loader={jobLoader}/>
      <Route path="*" element={<NotFound />}/>
    </Route>
  )
  )
  return <RouterProvider router={router} />;  
}

export default App