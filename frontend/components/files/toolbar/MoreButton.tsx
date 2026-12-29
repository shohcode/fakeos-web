import { ChevronDown, Ellipsis } from 'lucide-react'
import React from 'react'

function MoreButton() {
    return (
        <div className='flex items-center gap-2 rounded-lg bg-control hover:bg-control-hover px-3 py-2'>
            <Ellipsis />
            <button>More</button>
            <ChevronDown />
        </div>
    )
}

export default MoreButton