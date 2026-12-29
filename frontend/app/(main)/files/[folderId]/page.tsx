import React, { Suspense } from 'react'
type Props = {
    params: Promise<{ folderId: string }>
}
async function FolderContent({ params }: Props) {
    const { folderId } = await params

    return <div>{folderId}</div>
}

async function Folder({ params }: Props) {
    return (
        <Suspense fallback={<div>Loading folder...</div>}>
            <FolderContent params={params} />
        </Suspense>
    )
}

export default Folder