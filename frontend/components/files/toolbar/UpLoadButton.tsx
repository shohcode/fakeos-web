import { Upload } from 'lucide-react'
import React from 'react'

function UpLoadButton() {
    return (
        <div className='flex items-center gap-2 bg-control hover:bg-control-hover py-2 px-3 rounded-lg'>
            <Upload />
            <button>Upload</button>
        </div>
    )
}

export default UpLoadButton