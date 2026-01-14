import { ListChecks } from 'lucide-react';

export const EmptyList = () => {
    return (
        <>
            <div className='flex flex-col items-center border border-dashed border-gray-300 rounded-lg p-8'>
                <div>
                    <ListChecks size={48} className="mx-auto mb-4 text-slate-400" />
                </div>
                <p>All caught up! Time for a break</p>
            </div>
        </>
    );
}