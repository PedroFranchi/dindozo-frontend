import { useTopbar } from '../contexts/TopbarContext'

const Topbar = () => {
  const { title, actions } = useTopbar()

  return (
    <div className="h-10 w-full flex items-center justify-between py-11.5 px-8 border-b-[0.5px] border-solid border-[#2a2a2a] shrink-0">
      <span className="text-sm font-medium text-[#f5f5f5]">{title}</span>
      {actions}
    </div>
  )
}

export default Topbar