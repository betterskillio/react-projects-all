import NoProjectImg from '../assets/no_projects.jpg'
import Button from './Button.jsx';

export default function NoProjects({onStartAddProject}) {

    return(
        <div className="mt-24 text-center w-2/3">
            <img src={NoProjectImg} alt='An empty list.' className='w-16 h-16 object-contain mx-auto'/>
            <h2 className='text-xl font-bold text-stone-500 my-4'>No Project is selected.</h2>
            <p className='text-stone-400 mb-4'>Select a project or create a new one.</p>
            <p className='mt-8'>
                <Button onClick={onStartAddProject}>Create New Project</Button>
            </p>
        </div>
    );
}