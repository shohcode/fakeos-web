import { RotateCw } from 'lucide-react'
import React from 'react'

function RefreshButton() {
    return (
        <div className='flex items-center gap-2 rounded-lg bg-control hover:bg-control-hover px-3 py-2'>
            <RotateCw />
            <button>Refresh</button>

        </div>
    )
}

export default RefreshButton