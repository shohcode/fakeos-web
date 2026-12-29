import { ChevronDown, Plus } from "lucide-react"

function NewButton() {
    return (
        <div className="flex items-center gap-2 bg-blue-500 px-3 py-2 rounded-lg">
            <Plus />
            <button> New</button>
            <ChevronDown />
        </div >
    )
}

export default NewButton