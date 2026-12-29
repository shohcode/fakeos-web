import { Search } from 'lucide-react'
type InputProps = {
    placeholder: string,
    className: string

}
function Input({ placeholder, className }: InputProps) {
    return (
        <div className='flex items-center gap-2 text-foreground py-2 px-2 rounded-lg border border-border bg-control'>
            <Search />
            <input type="text" placeholder={placeholder} className={className} />
        </div>
    )
}

export default Input